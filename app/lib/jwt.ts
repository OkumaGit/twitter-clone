import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

export const AUTH_COOKIE_NAME = "token";

export interface AuthPayload {
  username: string;
  userId: string;
}

function getSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }
  return new TextEncoder().encode(secret);
}

export async function signAuthToken(user: AuthPayload): Promise<string> {
  new SignJWT({ username: user.username })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.userId)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret());
}

export async function verifyAuthToken(
  token: string,
): Promise<AuthPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    if (
      typeof payload.sub !== "string" ||
      typeof payload.username !== "string"
    ) {
      return null;
    }
    return {
      userId: payload.sub,
      username: payload.username,
    };
  } catch {
    return null;
  }
}

export async function getSessionUser(): Promise<AuthPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAuthToken(token);
}

// app/components/Login_Register.tsx и страницы

// Сам компонент Login_Register.tsx написан отлично! Единственное:

// Не забудьте создать страницу app/register/page.tsx по аналогии с app/login/page.tsx, передав <Login_Register mode="register" />.
// Чуть позже, когда добавим AuthContext, сюда нужно будет добавить вызов refreshUser() после успешного ответа сервера, чтобы Sidebar сразу обновлялся без перезагрузки страницы.
