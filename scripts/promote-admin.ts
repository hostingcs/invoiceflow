import "dotenv/config";
import { prisma } from "../lib/db";

async function main() {
  const raw = process.env.ADMIN_EMAILS;
  if (!raw) {
    console.log("No ADMIN_EMAILS env var set — nothing to do.");
    return;
  }
  const emails = raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  for (const email of emails) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      console.log(`- ${email}: not signed up yet, skipping`);
      continue;
    }
    if (user.role === "admin") {
      console.log(`- ${email}: already admin`);
      continue;
    }
    await prisma.user.update({
      where: { id: user.id },
      data: { role: "admin" },
    });
    console.log(`- ${email}: promoted to admin`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
