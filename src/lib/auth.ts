import { randomBytes, createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { db } from "@/lib/db";
import { Role } from "@/generated/prisma/client";
import {canSendOtp,isOtpUsable,hasRole,isRequestSameOrigin} from "@/lib/policies";
import { encryptHealthData } from "@/lib/health-data";

const pepper = () => {
  const value=process.env.SESSION_SECRET;
  if(!value||value.length<32)throw new Error("SESSION_SECRET باید حداقل ۳۲ نویسه باشد.");
  return value;
};
export const hash = (value: string) => createHmac("sha256", pepper()).update(value).digest("hex");
export function isSameOrigin(req:Request){return isRequestSameOrigin(req.url,req.headers.get("origin"))}
export const normalizePhone = (input: string) => {
  const digits = input.replace(/[\s()-]/g, "").replace(/[۰-۹]/g, d => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[٠-٩]/g, d => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
  const iran = digits.startsWith("+98") ? `0${digits.slice(3)}` : digits.startsWith("0098") ? `0${digits.slice(4)}` : digits;
  if (!/^09\d{9}$/.test(iran)) throw new Error("شماره همراه معتبر نیست.");
  return iran;
};

export async function issueOtp(phone: string) {
  const since = new Date(Date.now() - 60_000);
  const recent = await db.otpCode.count({ where: { phone, createdAt: { gte: since } } });
  const last = await db.otpCode.findFirst({ where: { phone }, orderBy: { createdAt: "desc" } });
  if (!canSendOtp(recent,last?.createdAt)) throw new Error(recent>=3?"درخواست‌های شما زیاد است. کمی بعد دوباره تلاش کنید.":"برای ارسال دوباره کد، کمی صبر کنید.");
  const code = String(randomInt(100000, 1000000));
  const apiKey = process.env.SMSIR_API_KEY;
  const templateId = Number(process.env.SMSIR_OTP_TEMPLATE_ID);
  const parameterName = process.env.SMSIR_OTP_PARAMETER_NAME || "Code";
  if (!apiKey || !Number.isSafeInteger(templateId) || templateId <= 0) {
    throw new Error("سرویس پیامک هنوز پیکربندی نشده است.");
  }
  const response = await fetch("https://api.sms.ir/v1/send/verify", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-API-KEY": apiKey,
    },
    body: JSON.stringify({
      mobile: phone,
      templateId,
      parameters: [{ name: parameterName, value: code }],
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || body?.status !== 1) {
    throw new Error("ارسال کد با مشکل روبه‌رو شد. دوباره تلاش کنید.");
  }
  await db.otpCode.create({ data: { phone, hash: hash(`${phone}:${code}`), expiresAt: new Date(Date.now() + 5 * 60_000) } });
}

export async function verifyOtp(phone: string, code: string) {
  const record = await db.otpCode.findFirst({ where: { phone }, orderBy: { createdAt: "desc" } });
  if (!record || !isOtpUsable(record.expiresAt,record.attempts)) return null;
  const updated = await db.otpCode.updateMany({ where: { id: record.id, attempts: record.attempts }, data: { attempts: { increment: 1 } } });
  const candidate = Buffer.from(hash(`${phone}:${code}`), "hex");
  const expected = Buffer.from(record.hash, "hex");
  if (!updated.count || candidate.length !== expected.length || !timingSafeEqual(candidate, expected)) return null;
  await db.otpCode.deleteMany({ where: { phone } });
  const user = await db.user.upsert({ where: { phone }, create: { phone }, update: {} });
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60_000);
  await db.session.create({ data: { userId: user.id, tokenHash: hash(token), expiresAt } });
  const jar = await cookies();
  jar.set("fit_session", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", expires: expiresAt });
  return user;
}

export async function currentUser() {
  const jar = await cookies();
  const token = jar.get("fit_session")?.value;
  if (!token) return null;
  const session = await db.session.findUnique({ where: { tokenHash: hash(token) }, include: { user: true } });
  if (!session || session.expiresAt < new Date()) return null;
  return session.user;
}

export function isOwnerAdmin(user: { phone: string; role: Role } | null | undefined) {
  const configured = process.env.ADMIN_PHONE;
  if (!user || user.role !== "ADMIN" || !configured) return false;
  try { return normalizePhone(user.phone) === normalizePhone(configured); } catch { return false; }
}

export async function createDevOwnerSession() {
  if (process.env.NODE_ENV !== "development" || !process.env.ADMIN_PHONE) throw new Error("ورود آزمایشی فعال نیست.");
  const user = await db.user.upsert({ where: { phone: normalizePhone(process.env.ADMIN_PHONE) }, create: { phone: normalizePhone(process.env.ADMIN_PHONE), role: "ADMIN" }, update: { role: "ADMIN" } });
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60_000);
  await db.session.create({ data: { userId: user.id, tokenHash: hash(token), expiresAt } });
  const jar = await cookies();
  jar.set("fit_session", token, { httpOnly: true, secure: false, sameSite: "lax", path: "/", expires: expiresAt });
  return user;
}

export async function createDevClientSession() {
  if (process.env.NODE_ENV !== "development") throw new Error("Local preview is available only in development.");
  const phone = "TEST-CLIENT-LOCAL";
  const user = await db.user.upsert({ where: { phone }, create: { phone, name: "کاربر آزمایشی", role: "CLIENT" }, update: { name: "کاربر آزمایشی", role: "CLIENT" } });
  const demoPackage = await db.coachingPackage.upsert({
    where: { slug: "fit-pro-local-demo" },
    create: { slug: "fit-pro-local-demo", title: "برنامهٔ تمرینی آزمایشی", description: "نمونهٔ محلی برای مشاهدهٔ پنل کاربری؛ این سفارش پرداخت واقعی ندارد.", durationDays: 30, priceRials: BigInt(5_000_000), requestType: "TRAINING", deliverables: ["برنامهٔ نمونه"], active: true, sortOrder: 9999 },
    update: {},
  });
  const existingDemo = await db.coachingRequest.findFirst({ where: { userId: user.id, packageId: demoPackage.id, payments: { some: { status: "DEMO_PAID" } } } });
  if (!existingDemo) {
    await db.coachingRequest.create({
      data: {
        userId: user.id, packageId: demoPackage.id, requestType: "TRAINING", status: "IN_PROGRESS", healthConsent: false,
        intake: encryptHealthData({ age: 28, height: 178, weight: 76, goal: "نمونهٔ نمایشی" }),
        payments: { create: { amountRials: demoPackage.priceRials, status: "DEMO_PAID", orderRef: `DEMO-LOCAL-${randomBytes(6).toString("hex")}`, paidAt: new Date() } },
      },
    });
  }
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60_000);
  await db.session.create({ data: { userId: user.id, tokenHash: hash(token), expiresAt } });
  const jar = await cookies();
  jar.set("fit_session", token, { httpOnly: true, secure: false, sameSite: "lax", path: "/", expires: expiresAt });
  return user;
}

export async function requireRole(role?: Role) {
  const user = await currentUser();
  if (!user || (role && !hasRole(user.role,role))) throw new Error("اجازه دسترسی ندارید.");
  return user;
}
