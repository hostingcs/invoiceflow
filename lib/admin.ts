import { redirect } from "next/navigation";
import { getCurrentUser } from "./auth";

export function isAdminEmail(email: string) {
  const raw = process.env.ADMIN_EMAILS;
  if (!raw) return false;
  return raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
    .includes(email.toLowerCase());
}

export async function getCurrentAdmin() {
  const user = await getCurrentUser();
  if (!user) return null;
  if (user.role === "admin") return user;
  return null;
}

export async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/dashboard");
  return user;
}
