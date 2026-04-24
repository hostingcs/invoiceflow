import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function POST() {
  if (process.env.DEV_ALLOW_SPOOF_BILLING !== "1") {
    return NextResponse.json(
      { error: "Spoof billing disabled." },
      { status: 400 }
    );
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await prisma.user.update({
    where: { id: user.id },
    data: {
      plan: "pro",
      stripeStatus: "dev_spoof",
    },
  });
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  if (process.env.DEV_ALLOW_SPOOF_BILLING !== "1") {
    return NextResponse.json(
      { error: "Spoof billing disabled." },
      { status: 400 }
    );
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await prisma.user.update({
    where: { id: user.id },
    data: {
      plan: "free",
      stripeStatus: "dev_spoof_canceled",
    },
  });
  return NextResponse.json({ ok: true });
}
