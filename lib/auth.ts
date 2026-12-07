import crypto from 'crypto'
import { cookies } from 'next/headers'

const SESSION_COOKIE_NAME = 'admin_session'
const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || 'super-secret-admin-session-key-change-me'

export function signSession(username: string): string {
  const payload = JSON.stringify({ username, expiresAt: Date.now() + 24 * 60 * 60 * 1000 })
  const signature = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('hex')
  return `${Buffer.from(payload).toString('base64')}.${signature}`
}

export function verifySession(token: string | undefined): { username: string } | null {
  if (!token) return null
  try {
    const [payloadBase64, signature] = token.split('.')
    if (!payloadBase64 || !signature) return null

    const payloadStr = Buffer.from(payloadBase64, 'base64').toString('utf8')
    const expectedSignature = crypto.createHmac('sha256', SESSION_SECRET).update(payloadStr).digest('hex')

    if (signature !== expectedSignature) return null

    const payload = JSON.parse(payloadStr)
    if (Date.now() > payload.expiresAt) return null

    return { username: payload.username }
  } catch {
    return null
  }
}

export async function getSession() {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value
  return verifySession(token)
}

export async function setSessionCookie(username: string) {
  const token = signSession(username)
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 24 * 60 * 60, // 1 day
  })
}

export async function removeSessionCookie() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE_NAME)
}
