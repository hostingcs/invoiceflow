import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { hashPassword, setSessionCookie } from "@/lib/auth";
import { isAdminEmail } from "@/lib/admin";
import { sendEmail, welcomeEmail } from "@/lib/email";

const Schema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Valid email required").max(255),
  password: z.string().min(8, "At least 8 characters"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = Schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 }
      );
    }
    const { name, email, password } = parsed.data;
    const existing = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });
    if (existing) {
      return NextResponse.json(
        { error: "An account with that email already exists." },
        { status: 409 }
      );
    }
    const passwordHash = await hashPassword(password);
    const lower = email.toLowerCase();
    const user = await prisma.user.create({
      data: {
        email: lower,
        passwordHash,
        name,
        businessName: name,
        role: isAdminEmail(lower) ? "admin" : "user",
      },
    });
    await setSessionCookie(user.id);
    const mail = welcomeEmail({ name: user.name });
    sendEmail({
      to: user.email,
      subject: mail.subject,
      html: mail.html,
      type: "welcome",
      userId: user.id,
    }).catch(() => undefined);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Signup error", e);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
