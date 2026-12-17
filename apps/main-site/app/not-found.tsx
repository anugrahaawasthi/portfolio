import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-pad flex min-h-[70vh] flex-col items-start justify-center pt-28 pb-16">
      <p className="label">
        <b>404</b> · signal lost
      </p>
      <h1 className="mt-4 leading-[0.95]" style={{ fontSize: "clamp(44px, 10vw, 120px)" }}>
        Page <span className="acc">not found</span>
      </h1>

      <p className="mt-8 max-w-sm text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>

      <div className="mt-8 flex flex-wrap gap-3.5">
        <Link href="/" className="btn btn-acc">
          <span aria-hidden>←</span> back home
        </Link>
        <Link href="/work" className="btn">
          view work
        </Link>
      </div>
    </div>
  );
}
