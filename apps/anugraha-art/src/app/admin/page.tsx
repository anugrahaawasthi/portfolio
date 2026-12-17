import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { AdminUploader } from "./AdminUploader";

export const metadata = { title: "Admin" };

export default async function AdminPage() {
  const session = await auth();
  if (!session) redirect("/");
  return <AdminUploader />;
}
