import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function POST() {
  const session = await auth();
  if (!session) return new NextResponse(null, { status: 404 });

  const artHook  = process.env.VERCEL_DEPLOY_HOOK_URL;
  const mainHook = process.env.MAIN_SITE_VERCEL_DEPLOY_HOOK_URL;

  const results: Record<string, string> = {};

  await Promise.all([
    artHook
      ? fetch(artHook, { method: "POST" })
          .then(() => { results["anugraha-art"] = "triggered"; })
          .catch(() => { results["anugraha-art"] = "failed"; })
      : Promise.resolve().then(() => { results["anugraha-art"] = "no hook configured"; }),

    mainHook
      ? fetch(mainHook, { method: "POST" })
          .then(() => { results["main-site"] = "triggered"; })
          .catch(() => { results["main-site"] = "failed"; })
      : Promise.resolve().then(() => { results["main-site"] = "skipped (hook not set)"; }),
  ]);

  return NextResponse.json({ rebuilds: results });
}
