"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, Plus, Upload, RefreshCw, ChevronDown, ChevronUp } from "lucide-react";
import exifr from "exifr";
import { GEAR } from "@/config/site";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ExifData {
  camera?:      string;
  lens?:        string;
  focalLength?: string;
  aperture?:    string;
  shutter?:     string;
  iso?:         string;
  datetime?:    string;
}

interface PhotoFile {
  id:         string;
  file:       File;
  previewUrl: string;
  exif:       ExifData;
  isCover:    boolean;
}

interface Group {
  id:          string;
  title:       string;
  description: string;
  location:    string;
  year:        string;
  tags:        string[];
  gearItems:   string[];
  gearOther:   string;
  featured:    boolean;
  hero:        boolean;
  protected:   boolean;
  maxLongEdge: number;
  photos:      PhotoFile[];
}

type UploadStatus = "idle" | "uploading" | "done" | "error";

interface DragState {
  photoId:     string;
  fromGroupId: string;
}

// ─── Accepted image types ─────────────────────────────────────────────────────

const ACCEPTED_MIME_TYPES = new Set([
  "image/jpeg", "image/png", "image/webp", "image/avif",
  "image/gif",  "image/tiff", "image/heic", "image/heif",
]);

const ACCEPTED_EXTENSIONS = new Set([
  ".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif",
  ".tiff", ".tif", ".heic", ".heif",
  ".raw", ".cr2", ".cr3", ".nef", ".arw", ".dng", ".orf", ".rw2", ".raf",
]);

const ACCEPT_ATTR = [
  ...ACCEPTED_MIME_TYPES,
  ...ACCEPTED_EXTENSIONS,
].join(",");

function isAcceptedImage(file: File): boolean {
  if (ACCEPTED_MIME_TYPES.has(file.type)) return true;
  const ext = "." + (file.name.split(".").pop() ?? "").toLowerCase();
  return ACCEPTED_EXTENSIONS.has(ext);
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function slugify(s: string): string {
  return s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").replace(/^-|-$/g, "");
}

function buildGearString(items: string[], other: string): string {
  return [...items, ...(other.trim() ? [other.trim()] : [])].join(" · ");
}

async function extractExif(file: File): Promise<ExifData> {
  try {
    const raw = await exifr.parse(file, {
      pick: ["Make", "Model", "LensModel", "FocalLength", "FNumber", "ExposureTime", "ISO", "DateTimeOriginal"],
    });
    if (!raw) return {};
    const camera      = [raw.Make, raw.Model].filter(Boolean).join(" ") || undefined;
    const lens        = raw.LensModel || undefined;
    const focalLength = raw.FocalLength ? `${Math.round(raw.FocalLength)}mm` : undefined;
    const aperture    = raw.FNumber ? `f/${raw.FNumber}` : undefined;
    const shutter     = raw.ExposureTime
      ? raw.ExposureTime < 1 ? `1/${Math.round(1 / raw.ExposureTime)}s` : `${raw.ExposureTime}s`
      : undefined;
    const iso      = raw.ISO ? `${raw.ISO}` : undefined;
    const datetime = raw.DateTimeOriginal
      ? (raw.DateTimeOriginal as Date).toISOString().slice(0, 10)
      : undefined;
    return { camera, lens, focalLength, aperture, shutter, iso, datetime };
  } catch {
    return {};
  }
}

const UPLOAD_QUALITY = Math.min(
  1,
  Math.max(0.1, Number(process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_QUALITY ?? 0.9))
);

async function compressBlob(blob: Blob, quality: number): Promise<Blob> {
  const bitmap = await createImageBitmap(blob);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0);
  bitmap.close();
  return new Promise((res, rej) =>
    canvas.toBlob((b) => b ? res(b) : rej(new Error("toBlob failed")), "image/jpeg", quality)
  );
}

async function resizeImage(file: File, maxLongEdge: number): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const { width, height } = bitmap;
  const scale = Math.max(width, height) > maxLongEdge ? maxLongEdge / Math.max(width, height) : 1;
  const w = Math.round(width * scale);
  const h = Math.round(height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w; canvas.height = h;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  return new Promise((res, rej) =>
    canvas.toBlob((b) => b ? res(b) : rej(new Error("toBlob failed")), "image/jpeg", 1.0)
  );
}

async function getSignature(folder: string, tags: string[], context: string) {
  const res = await fetch("/api/admin/sign-upload", {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify({ folder, tags, context }),
  });
  if (!res.ok) throw new Error("Failed to get upload signature");
  return res.json() as Promise<{ signature: string; timestamp: number; api_key: string; cloud_name: string }>;
}

async function uploadToCloudinary(
  blob: Blob,
  filename: string,
  folder: string,
  context: Record<string, string>,
  isCover: boolean,
  tags: string[]
) {
  const allTags    = isCover ? [...tags, "cover"] : tags;
  const contextStr = Object.entries(context)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${v.replace(/[|=]/g, " ")}`)
    .join("|");

  const sig = await getSignature(folder, allTags, contextStr);

  const form = new FormData();
  form.append("file",      blob, filename);
  form.append("folder",    folder);
  form.append("timestamp", String(sig.timestamp));
  form.append("api_key",   sig.api_key);
  form.append("signature", sig.signature);
  if (contextStr)     form.append("context", contextStr);
  if (allTags.length) form.append("tags",    allTags.join(","));

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${sig.cloud_name}/image/upload`,
    { method: "POST", body: form }
  );
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(`Cloudinary upload failed: ${res.status} — ${(body as { error?: { message?: string } }).error?.message ?? JSON.stringify(body)}`);
  }
  return res.json();
}

// ─── EXIF badge ───────────────────────────────────────────────────────────────

function ExifBadge({ exif }: { exif: ExifData }) {
  const parts = [
    exif.camera,
    exif.focalLength,
    exif.aperture,
    exif.shutter,
    exif.iso && `ISO ${exif.iso}`,
  ].filter(Boolean);
  if (!parts.length) return <span className="text-[8px] font-mono text-muted/25">No EXIF</span>;
  return <span className="text-[8px] font-mono text-muted/35 leading-tight">{parts.join(" · ")}</span>;
}

// ─── Tag chip input ───────────────────────────────────────────────────────────

function TagInput({ tags, onChange }: { tags: string[]; onChange: (tags: string[]) => void }) {
  const [input, setInput] = useState("");

  function commit(raw: string) {
    const tag = raw.trim();
    if (tag && !tags.includes(tag)) onChange([...tags, tag]);
    setInput("");
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === "," || e.key === " ") {
      e.preventDefault();
      commit(input);
    } else if (e.key === "Backspace" && input === "" && tags.length > 0) {
      onChange(tags.slice(0, -1));
    }
  }

  return (
    <div className="flex flex-wrap gap-1.5 items-center min-h-[38px] bg-transparent border border-white/[0.08] rounded-sm px-2 py-1.5 focus-within:border-accent/40 transition-colors">
      {tags.map((tag) => (
        <span key={tag} className="flex items-center gap-1 text-[9px] font-mono uppercase tracking-wider text-accent/70 border border-accent/20 px-1.5 py-0.5 rounded-sm">
          {tag}
          <button type="button" onClick={() => onChange(tags.filter((t) => t !== tag))} className="text-muted/40 hover:text-red-400/70 transition-colors leading-none">×</button>
        </span>
      ))}
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={onKeyDown}
        onBlur={() => commit(input)}
        placeholder={tags.length === 0 ? "Night  Street  Landscape…" : ""}
        className="flex-1 min-w-[80px] bg-transparent text-xs font-mono text-foreground/80 focus:outline-none placeholder:text-muted/20"
      />
    </div>
  );
}

// ─── Gear select (portal dropdown) ───────────────────────────────────────────

function GearSelect({ selected, other, onChange }: {
  selected: string[];
  other:    string;
  onChange: (items: string[], other: string) => void;
}) {
  const [open, setOpen]     = useState(false);
  const [pos, setPos]       = useState({ top: 0, left: 0, width: 0 });
  const buttonRef           = useRef<HTMLButtonElement>(null);
  const dropdownRef         = useRef<HTMLDivElement>(null);
  const display             = buildGearString(selected, other) || "Select gear…";

  function openDropdown() {
    if (!buttonRef.current) return;
    const r = buttonRef.current.getBoundingClientRect();
    setPos({ top: r.bottom + window.scrollY + 4, left: r.left + window.scrollX, width: r.width });
    setOpen(true);
  }

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent | TouchEvent) {
      const target = e.target as Node;
      if (!buttonRef.current?.contains(target) && !dropdownRef.current?.contains(target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [open]);

  function toggle(item: string) {
    const next = selected.includes(item)
      ? selected.filter((i) => i !== item)
      : [...selected, item];
    onChange(next, other);
  }

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={openDropdown}
        className="w-full flex items-center justify-between bg-transparent border border-white/[0.08] rounded-sm px-3 py-2.5 text-xs font-mono text-left focus:outline-none focus:border-accent/40 hover:border-white/15 transition-colors min-h-[38px]"
      >
        <span className={`truncate mr-2 ${selected.length || other ? "text-foreground/80" : "text-muted/20"}`}>
          {display.length > 40 ? display.slice(0, 40) + "…" : display}
        </span>
        <ChevronDown size={11} className={`shrink-0 text-muted/30 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && typeof document !== "undefined" && createPortal(
        <div
          ref={dropdownRef}
          style={{ position: "absolute", top: pos.top, left: pos.left, width: Math.max(pos.width, 280), zIndex: 9999 }}
          className="bg-[#0f0f0f] border border-white/[0.12] rounded-sm shadow-2xl overflow-hidden"
        >
          <div className="max-h-64 overflow-y-auto">
            {GEAR.map((g) => (
              <label
                key={g.item}
                className="flex items-center gap-3 px-4 py-3 hover:bg-white/[0.04] cursor-pointer active:bg-white/[0.07]"
              >
                <input
                  type="checkbox"
                  checked={selected.includes(g.item)}
                  onChange={() => toggle(g.item)}
                  className="accent-[rgb(5,217,232)] w-4 h-4 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs font-mono text-foreground/75 truncate">{g.item}</p>
                  <p className="text-[9px] font-mono text-muted/35">{g.role}</p>
                </div>
              </label>
            ))}
          </div>
          <div className="border-t border-white/[0.08] px-4 py-3">
            <p className="text-[9px] font-mono text-muted/40 uppercase tracking-[0.3em] mb-2">Other</p>
            <input
              type="text"
              value={other}
              onChange={(e) => onChange(selected, e.target.value)}
              placeholder="e.g. Sigma 35mm f/1.4"
              className="w-full bg-transparent border border-white/[0.08] rounded-sm px-3 py-2 text-xs font-mono text-foreground/70 focus:outline-none focus:border-accent/40 placeholder:text-muted/20"
            />
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}

// ─── Group panel ──────────────────────────────────────────────────────────────

function GroupPanel({
  group,
  onChange,
  onRemove,
  onRemovePhoto,
  onSetCover,
  dragState,
  onDragStart,
  onDrop,
  onReorder,
}: {
  group:        Group;
  onChange:     (patch: Partial<Group>) => void;
  onRemove:     () => void;
  onRemovePhoto:(photoId: string) => void;
  onSetCover:   (photoId: string) => void;
  dragState:    DragState | null;
  onDragStart:  (photoId: string, fromGroupId: string) => void;
  onDrop:       (toGroupId: string) => void;
  onReorder:    (groupId: string, fromPhotoId: string, toPhotoId: string) => void;
}) {
  const [expanded, setExpanded]             = useState(true);
  const [panelDragOver, setPanelDragOver]   = useState(false);
  const [dragOverPhotoId, setDragOverPhotoId] = useState<string | null>(null);

  const inputCls = "w-full bg-transparent border border-white/[0.08] rounded-sm px-3 py-2.5 text-xs font-mono text-foreground/80 focus:outline-none focus:border-accent/40 placeholder:text-muted/20 min-h-[38px]";
  const isDropTarget = dragState !== null && dragState.fromGroupId !== group.id;

  return (
    <div
      className={`border rounded-sm transition-colors duration-150 ${
        panelDragOver && isDropTarget ? "border-accent/40 bg-accent/[0.03]" : "border-white/[0.07]"
      }`}
      onDragOver={(e) => { if (isDropTarget) { e.preventDefault(); setPanelDragOver(true); } }}
      onDragLeave={() => setPanelDragOver(false)}
      onDrop={(e) => { e.preventDefault(); setPanelDragOver(false); if (isDropTarget) onDrop(group.id); }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/[0.02]">
        <button
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-2 text-xs font-mono text-foreground/60 hover:text-foreground/90 transition-colors min-h-[44px]"
        >
          {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          <span>{group.title || <em className="text-muted/30">Untitled group</em>}</span>
          <span className="text-muted/30">({group.photos.length} photos)</span>
        </button>
        <button onClick={onRemove} className="p-2 text-muted/30 hover:text-red-400/70 transition-colors" aria-label="Remove group">
          <X size={14} />
        </button>
      </div>

      {expanded && (
        <div className="p-4 space-y-4">
          {/* Metadata fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[9px] font-mono text-muted/40 tracking-[0.3em] uppercase mb-1.5">Title *</label>
              <input className={inputCls} value={group.title} onChange={(e) => onChange({ title: e.target.value })} placeholder="Night City" />
            </div>
            <div>
              <label className="block text-[9px] font-mono text-muted/40 tracking-[0.3em] uppercase mb-1.5">Year</label>
              <input className={inputCls} value={group.year} onChange={(e) => onChange({ year: e.target.value })} placeholder="2025" />
            </div>
            <div>
              <label className="block text-[9px] font-mono text-muted/40 tracking-[0.3em] uppercase mb-1.5">Location</label>
              <input className={inputCls} value={group.location} onChange={(e) => onChange({ location: e.target.value })} placeholder="Philadelphia, PA" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[9px] font-mono text-muted/40 tracking-[0.3em] uppercase mb-1.5">Description</label>
              <textarea className={`${inputCls} resize-none`} rows={2} value={group.description} onChange={(e) => onChange({ description: e.target.value })} placeholder="A night walk through Center City…" />
            </div>
            <div>
              <label className="block text-[9px] font-mono text-muted/40 tracking-[0.3em] uppercase mb-1.5">Tags</label>
              <TagInput tags={group.tags} onChange={(tags) => onChange({ tags })} />
            </div>
            <div>
              <label className="block text-[9px] font-mono text-muted/40 tracking-[0.3em] uppercase mb-1.5">Gear</label>
              <GearSelect
                selected={group.gearItems}
                other={group.gearOther}
                onChange={(items, other) => onChange({ gearItems: items, gearOther: other })}
              />
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap gap-5 pt-1">
            {(["featured", "hero", "protected"] as const).map((key) => (
              <label key={key} className="flex items-center gap-2 cursor-pointer select-none min-h-[44px]">
                <input
                  type="checkbox"
                  checked={group[key]}
                  onChange={(e) => onChange({ [key]: e.target.checked })}
                  className="accent-[rgb(5,217,232)] w-4 h-4"
                />
                <span className="text-xs font-mono text-muted/60 capitalize">{key}</span>
              </label>
            ))}
          </div>

          {group.protected && (
            <div className="flex flex-wrap items-center gap-3 p-3 border border-accent/10 rounded-sm bg-accent/[0.02]">
              <span className="text-[9px] font-mono text-accent/50">Max long edge (px)</span>
              <input
                type="number" min={800} max={8000} step={100}
                value={group.maxLongEdge}
                onChange={(e) => onChange({ maxLongEdge: Number(e.target.value) })}
                className="w-24 bg-transparent border border-white/[0.08] rounded-sm px-2 py-2 text-xs font-mono text-foreground/70 focus:outline-none focus:border-accent/40"
              />
              <span className="text-[9px] font-mono text-muted/30">Master never leaves device</span>
            </div>
          )}

          {/* Photo grid */}
          {group.photos.length > 0 && (
            <div>
              <p className="text-[9px] font-mono text-muted/40 tracking-[0.3em] uppercase mb-2">
                Photos — tap to set cover · drag to reorder or move
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                {group.photos.map((photo) => {
                  const withinGroup  = dragState?.fromGroupId === group.id;
                  const isBeingDragged = dragState?.photoId === photo.id;
                  const isDropHover  = withinGroup && dragOverPhotoId === photo.id && !isBeingDragged;
                  return (
                    <div
                      key={photo.id}
                      className={`relative group/photo transition-opacity duration-100 ${isBeingDragged ? "opacity-30" : ""}`}
                      draggable
                      onDragStart={() => onDragStart(photo.id, group.id)}
                      onDragOver={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (withinGroup) setDragOverPhotoId(photo.id);
                      }}
                      onDragLeave={() => setDragOverPhotoId(null)}
                      onDrop={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (withinGroup && dragState && !isBeingDragged) {
                          onReorder(group.id, dragState.photoId, photo.id);
                        }
                        setDragOverPhotoId(null);
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.previewUrl}
                        alt=""
                        onClick={() => onSetCover(photo.id)}
                        draggable={false}
                        onError={(e) => {
                          // HEIC/HEIF files can't be decoded by Chrome/Firefox —
                          // replace with a plain filename label so the box isn't empty.
                          const t = e.currentTarget;
                          t.style.display = "none";
                          const el = t.nextElementSibling as HTMLElement | null;
                          if (el) el.style.display = "flex";
                        }}
                        className={`w-full aspect-square object-cover rounded-sm cursor-pointer transition-all duration-150 ${
                          photo.isCover   ? "ring-2 ring-accent/70" :
                          isDropHover     ? "ring-2 ring-accent/40 opacity-80" :
                          "opacity-65 hover:opacity-100"
                        }`}
                      />
                      {/* HEIC fallback — hidden unless img onError fires */}
                      <div
                        style={{ display: "none" }}
                        onClick={() => onSetCover(photo.id)}
                        className={`w-full aspect-square rounded-sm cursor-pointer flex flex-col items-center justify-center gap-1 bg-white/[0.04] border border-white/[0.08] transition-all duration-150 ${
                          photo.isCover ? "ring-2 ring-accent/70" : "opacity-65 hover:opacity-100"
                        }`}
                      >
                        <span className="text-[9px] font-mono text-muted/40 uppercase tracking-wider">HEIC</span>
                        <span className="text-[8px] font-mono text-muted/25 truncate max-w-full px-1 text-center">{photo.file.name}</span>
                      </div>
                      {photo.isCover && (
                        <span className="absolute top-1 left-1 text-[7px] font-mono bg-accent/80 text-black px-1 rounded-sm leading-4">COVER</span>
                      )}
                      <button
                        onClick={() => onRemovePhoto(photo.id)}
                        className="absolute top-1 right-1 hidden group-hover/photo:flex items-center justify-center w-5 h-5 bg-black/70 rounded-sm text-white/60 hover:text-white/90"
                        aria-label="Remove"
                      >
                        <X size={10} />
                      </button>
                      <div className="mt-1 px-0.5">
                        <ExifBadge exif={photo.exif} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {panelDragOver && isDropTarget && (
            <div className="py-3 text-center border border-dashed border-accent/30 rounded-sm">
              <p className="text-[9px] font-mono text-accent/50">Drop to move into &ldquo;{group.title || "this group"}&rdquo;</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function AdminUploader() {
  const [groups, setGroups]             = useState<Group[]>([]);
  const [uploadStatus, setUploadStatus] = useState<UploadStatus>("idle");
  const [uploadedCount, setUploadedCount] = useState(0);
  const [progress, setProgress]         = useState("");
  const [syncStatus, setSyncStatus]     = useState<"idle" | "syncing" | "done" | "error">("idle");
  const [syncResult, setSyncResult]     = useState<Record<string, string> | null>(null);
  const [syncCooldown, setSyncCooldown] = useState(0);
  const [dragState, setDragState]       = useState<DragState | null>(null);
  const [maxSizeMb, setMaxSizeMb]       = useState<number>(() => {
    if (typeof window === "undefined") return 20;
    return Number(localStorage.getItem("cld_max_size_mb") ?? 20) || 20;
  });
  const fileInputRef                    = useRef<HTMLInputElement>(null);

  useEffect(() => {
    localStorage.setItem("cld_max_size_mb", String(maxSizeMb));
  }, [maxSizeMb]);

  useEffect(() => {
    if (syncCooldown <= 0) return;
    const t = setTimeout(() => setSyncCooldown((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [syncCooldown]);

  const newGroup = useCallback((): Group => ({
    id:          crypto.randomUUID(),
    title:       "",
    description: "",
    location:    "",
    year:        String(new Date().getFullYear()),
    tags:        [],
    gearItems:   [],
    gearOther:   "",
    featured:    false,
    hero:        false,
    protected:   false,
    maxLongEdge: 3000,
    photos:      [],
  }), []);

  const updateGroup  = useCallback((id: string, patch: Partial<Group>) =>
    setGroups((gs) => gs.map((g) => g.id === id ? { ...g, ...patch } : g)), []);

  const removeGroup  = useCallback((id: string) =>
    setGroups((gs) => gs.filter((g) => g.id !== id)), []);

  const removePhoto  = useCallback((groupId: string, photoId: string) => {
    setGroups((gs) => gs.map((g) => {
      if (g.id !== groupId) return g;
      const photos = g.photos.filter((p) => p.id !== photoId);
      if (photos.length && !photos.some((p) => p.isCover)) photos[0].isCover = true;
      return { ...g, photos };
    }));
  }, []);

  const setCover     = useCallback((groupId: string, photoId: string) =>
    setGroups((gs) => gs.map((g) =>
      g.id !== groupId ? g : { ...g, photos: g.photos.map((p) => ({ ...p, isCover: p.id === photoId })) }
    )), []);

  const reorderPhoto = useCallback((groupId: string, fromPhotoId: string, toPhotoId: string) => {
    setGroups((gs) => gs.map((g) => {
      if (g.id !== groupId) return g;
      const photos  = [...g.photos];
      const fromIdx = photos.findIndex((p) => p.id === fromPhotoId);
      const toIdx   = photos.findIndex((p) => p.id === toPhotoId);
      if (fromIdx === -1 || toIdx === -1) return g;
      const [moved] = photos.splice(fromIdx, 1);
      photos.splice(toIdx, 0, moved);
      return { ...g, photos };
    }));
    setDragState(null);
  }, []);

  const movePhoto = useCallback((toGroupId: string) => {
    if (!dragState) return;
    const { photoId, fromGroupId } = dragState;
    if (fromGroupId === toGroupId) return;
    setGroups((gs) => {
      let moving: PhotoFile | undefined;
      const next = gs.map((g) => {
        if (g.id !== fromGroupId) return g;
        const photos = g.photos.filter((p) => {
          if (p.id === photoId) { moving = p; return false; }
          return true;
        });
        if (photos.length && !photos.some((p) => p.isCover)) photos[0].isCover = true;
        return { ...g, photos };
      });
      if (!moving) return gs;
      return next.map((g) => {
        if (g.id !== toGroupId) return g;
        return { ...g, photos: [...g.photos, { ...moving!, isCover: g.photos.length === 0 }] };
      });
    });
    setDragState(null);
  }, [dragState]);

  const handleFiles = useCallback(async (files: FileList | null) => {
    if (!files?.length) return;
    const imageFiles = Array.from(files).filter(isAcceptedImage);
    if (!imageFiles.length) return;
    const photos: PhotoFile[] = await Promise.all(
      imageFiles.map(async (file, i) => ({
        id:         crypto.randomUUID(),
        file,
        previewUrl: URL.createObjectURL(file),
        exif:       await extractExif(file),
        isCover:    i === 0,
      }))
    );
    setGroups((gs) => {
      if (!gs.length) return [{ ...newGroup(), photos }];
      const last   = gs[gs.length - 1];
      const merged = [
        ...last.photos,
        ...photos.map((p) => ({ ...p, isCover: last.photos.length === 0 && p.isCover })),
      ];
      return [...gs.slice(0, -1), { ...last, photos: merged }];
    });
  }, [newGroup]);

  const handleUpload = useCallback(async () => {
    const validGroups = groups.filter((g) => g.title.trim() && g.photos.length);
    if (!validGroups.length) return;
    setUploadStatus("uploading");
    setSyncStatus("idle");
    setSyncResult(null);
    setUploadedCount(0);
    let count = 0;
    try {
      for (const group of validGroups) {
        const folder    = `${process.env.NEXT_PUBLIC_CLOUDINARY_FOLDER ?? "Portfolio"}/${slugify(group.title)}`;
        const cloudTags = group.tags.filter(Boolean);
        const gearStr   = buildGearString(group.gearItems, group.gearOther);
        for (const [i, photo] of group.photos.entries()) {
          setProgress(`${group.title} — ${i + 1}/${group.photos.length}`);
          let blob: Blob = group.protected
            ? await resizeImage(photo.file, group.maxLongEdge)
            : photo.file;
          const maxBytes = maxSizeMb * 1024 * 1024;
          if (blob.size > maxBytes) {
            blob = await compressBlob(blob, UPLOAD_QUALITY);
          }
          const context: Record<string, string> = {};
          if (photo.exif.camera)      context.exif_camera       = photo.exif.camera;
          if (photo.exif.lens)        context.exif_lens          = photo.exif.lens;
          if (photo.exif.focalLength) context.exif_focal_length  = photo.exif.focalLength;
          if (photo.exif.aperture)    context.exif_aperture      = photo.exif.aperture;
          if (photo.exif.shutter)     context.exif_shutter       = photo.exif.shutter;
          if (photo.exif.iso)         context.exif_iso           = photo.exif.iso;
          if (photo.exif.datetime)    context.exif_datetime      = photo.exif.datetime;
          if (photo.isCover) {
            if (group.title)       context.title       = group.title;
            if (group.description) context.description = group.description;
            if (group.location)    context.location    = group.location;
            if (group.year)        context.year        = group.year;
            // Normalise to pipe-separated so the sync script splits correctly
            if (cloudTags.length)  context.tags        = cloudTags.join(",");
            if (gearStr)           context.gear        = gearStr;
            context.featured  = String(group.featured);
            context.hero      = String(group.hero);
            context.protected = String(group.protected);
          }
          await uploadToCloudinary(blob, photo.file.name, folder, context, photo.isCover, cloudTags);
          count++;
        }
      }
      setUploadedCount(count);
      setUploadStatus("done");
      setProgress("");
    } catch (err) {
      console.error(err);
      setUploadStatus("error");
      setProgress(err instanceof Error ? err.message : "Upload failed");
    }
  }, [groups]);

  const handleSync = useCallback(async () => {
    if (syncCooldown > 0 || syncStatus === "syncing") return;
    setSyncStatus("syncing");
    setSyncCooldown(10);
    try {
      const res  = await fetch("/api/admin/sync", { method: "POST" });
      const data = await res.json() as { rebuilds: Record<string, string> };
      setSyncResult(data.rebuilds);
      setSyncStatus("done");
    } catch {
      setSyncStatus("error");
    }
  }, [syncCooldown, syncStatus]);

  const totalPhotos = groups.reduce((n, g) => n + g.photos.length, 0);

  return (
    <div className="px-4 sm:container-pad py-8 sm:py-20 max-w-4xl mx-auto">
      <div className="mb-8">
        <p className="text-[9px] font-mono text-accent/50 tracking-[0.5em] uppercase mb-3">Admin</p>
        <h1 className="font-display font-bold text-2xl text-foreground/90">Upload Photos</h1>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={ACCEPT_ATTR}
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      {/* Action bar */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] border border-white/[0.12] hover:border-white/25 px-4 py-3 text-foreground/60 hover:text-foreground/90 transition-all duration-200 rounded-sm min-h-[44px]"
        >
          <Plus size={12} /> Add Photos
        </button>
        <button
          onClick={() => setGroups((gs) => [...gs, newGroup()])}
          className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] border border-white/[0.12] hover:border-white/25 px-4 py-3 text-foreground/60 hover:text-foreground/90 transition-all duration-200 rounded-sm min-h-[44px]"
        >
          <Plus size={12} /> New Group
        </button>

        <div className="flex items-center gap-2 ml-auto">
          <label className="text-[9px] font-mono text-muted/40 uppercase tracking-[0.3em] whitespace-nowrap">
            Max size
          </label>
          <select
            value={[10, 20].includes(maxSizeMb) ? maxSizeMb : "custom"}
            onChange={(e) => {
              if (e.target.value !== "custom") setMaxSizeMb(Number(e.target.value));
            }}
            className="bg-transparent border border-white/[0.08] rounded-sm px-2 py-1.5 text-xs font-mono text-foreground/60 focus:outline-none focus:border-accent/40 min-h-[38px]"
          >
            <option value={10}>10 MB</option>
            <option value={20}>20 MB</option>
            <option value="custom">Custom</option>
          </select>
          {![10, 20].includes(maxSizeMb) && (
            <input
              type="number"
              min={1}
              max={100}
              value={maxSizeMb}
              onChange={(e) => setMaxSizeMb(Math.max(1, Number(e.target.value)))}
              className="w-16 bg-transparent border border-white/[0.08] rounded-sm px-2 py-1.5 text-xs font-mono text-foreground/60 focus:outline-none focus:border-accent/40 min-h-[38px]"
            />
          )}
        </div>
      </div>

      {groups.length === 0 ? (
        <div className="py-20 text-center border border-dashed border-white/[0.07] rounded-sm">
          <p className="text-[10px] font-mono text-muted/30 tracking-[0.4em] uppercase mb-2">No photos yet</p>
          <p className="text-xs font-mono text-muted/20">Tap &ldquo;Add Photos&rdquo; to get started</p>
        </div>
      ) : (
        <div className="space-y-4 mb-8" onDragEnd={() => setDragState(null)}>
          {groups.map((group) => (
            <GroupPanel
              key={group.id}
              group={group}
              onChange={(patch) => updateGroup(group.id, patch)}
              onRemove={() => removeGroup(group.id)}
              onRemovePhoto={(photoId) => removePhoto(group.id, photoId)}
              onSetCover={(photoId) => setCover(group.id, photoId)}
              dragState={dragState}
              onDragStart={(photoId, fromGroupId) => setDragState({ photoId, fromGroupId })}
              onDrop={movePhoto}
              onReorder={reorderPhoto}
            />
          ))}
        </div>
      )}

      {/* Upload + sync bar */}
      <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-white/[0.06]">
        {totalPhotos > 0 && (
          <button
            onClick={handleUpload}
            disabled={uploadStatus === "uploading" || uploadStatus === "done"}
            className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] border border-accent/30 hover:border-accent/65 px-5 py-3 text-accent/70 hover:text-accent transition-all duration-200 rounded-sm disabled:opacity-40 disabled:cursor-not-allowed min-h-[44px]"
          >
            <Upload size={12} />
            {uploadStatus === "uploading"
              ? `Uploading… ${progress}`
              : uploadStatus === "done"
              ? `Uploaded ${uploadedCount} photo${uploadedCount !== 1 ? "s" : ""}`
              : `Upload ${totalPhotos} photo${totalPhotos !== 1 ? "s" : ""}`}
          </button>
        )}

        <button
          onClick={handleSync}
          disabled={syncStatus === "syncing" || syncCooldown > 0}
          className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] border border-white/[0.15] hover:border-white/30 px-5 py-3 text-foreground/60 hover:text-foreground/90 transition-all duration-200 rounded-sm disabled:opacity-40 disabled:cursor-not-allowed min-h-[44px]"
        >
          <RefreshCw size={12} className={syncStatus === "syncing" ? "animate-spin" : ""} />
          {syncStatus === "syncing"
            ? "Triggering rebuild…"
            : syncCooldown > 0
            ? `Sync (${syncCooldown}s)`
            : "Run Sync"}
        </button>

        {uploadStatus === "error" && (
          <p className="text-[10px] font-mono text-red-400/70">{progress}</p>
        )}

        {syncResult && (
          <div className="text-[9px] font-mono text-muted/40 space-y-0.5">
            {Object.entries(syncResult).map(([site, status]) => (
              <div key={site}>{site}: {status}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
