import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/validation";
import { authenticateUser, createSessionToken, setSessionCookie } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { logActivity } from "@/server/audit";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`login:${ip}`, 10, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many login attempts. Please wait a minute." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid email or password format." }, { status: 400 });
    }

    const sessionUser = await authenticateUser(parsed.data.email, parsed.data.password);
    if (!sessionUser) {
      await logActivity({
        action: "ADMIN_LOGIN_FAILED",
        entityType: "User",
        details: { email: parsed.data.email },
        ipAddress: ip,
      });
      return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    }

    const token = await createSessionToken(sessionUser);
    await setSessionCookie(token);

    await logActivity({
      actorId: sessionUser.userId,
      action: "ADMIN_LOGIN_SUCCESS",
      entityType: "User",
      entityId: sessionUser.userId,
      ipAddress: ip,
    });

    return NextResponse.json({
      user: {
        name: sessionUser.name,
        email: sessionUser.email,
        role: sessionUser.role,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Authentication service unavailable." }, { status: 500 });
  }
}
