import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { currentUser, isOwnerAdmin, isSameOrigin } from "@/lib/auth";
import { db } from "@/lib/db";
import { getProgramFileExtension, isSupportedProgramFile, MAX_PROGRAM_BATCH_BYTES, MAX_PROGRAM_FILE_BYTES, MAX_PROGRAM_FILES } from "@/lib/program-file";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "درخواست معتبر نیست." }, { status: 403 });
  const user = await currentUser();
  if (!isOwnerAdmin(user)) return NextResponse.json({ error: "اجازه دسترسی ندارید." }, { status: 403 });

  const storedPaths: string[] = [];
  try {
    const form = await req.formData();
    const requestId = String(form.get("requestId") ?? "");
    const title = String(form.get("title") ?? "").trim();
    const files = form.getAll("file");
    if (!requestId || title.length < 2 || title.length > 120 || files.length < 1 || files.length > MAX_PROGRAM_FILES || files.some((file) => !(file instanceof File) || file.size === 0)) {
      return NextResponse.json({ error: "عنوان و فایل‌های برنامه را بررسی کنید؛ حداکثر 10 فایل قابل ارسال است." }, { status: 400 });
    }
    const uploadFiles = files as File[];
    if (uploadFiles.some((file) => file.size > MAX_PROGRAM_FILE_BYTES) || uploadFiles.reduce((total, file) => total + file.size, 0) > MAX_PROGRAM_BATCH_BYTES) {
      return NextResponse.json({ error: "حداکثر حجم هر فایل 10 مگابایت و مجموع هر بارگذاری 30 مگابایت است." }, { status: 400 });
    }

    const request = await db.coachingRequest.findUnique({ where: { id: requestId }, include: { payments: true } });
    if (!request || !request.payments.some((payment) => payment.status === "PAID" || payment.status === "DEMO_PAID")) {
      return NextResponse.json({ error: "درخواست پرداخت‌شده‌ای با این شناسه پیدا نشد." }, { status: 404 });
    }

    const uploads = await Promise.all(uploadFiles.map(async (file, index) => {
      const bytes = Buffer.from(await file.arrayBuffer());
      if (!isSupportedProgramFile(file.name, file.type, bytes)) throw new Error("فرمت یا محتوای یکی از فایل‌ها معتبر نیست. PDF، JPG، PNG و WebP پشتیبانی می‌شوند.");
      const mimeType = file.type;
      const extension = getProgramFileExtension(mimeType);
      if (!extension) throw new Error("فرمت فایل پشتیبانی نمی‌شود.");
      const storageKey = `${randomUUID()}.${extension}`;
      const diskPath = path.join(process.cwd(), ".data", "plans", storageKey);
      const fileTitle = uploadFiles.length > 1 ? `${title} — صفحه ${index + 1}` : title;
      return { bytes, storageKey, diskPath, mimeType, fileTitle };
    }));

    const dir = path.join(process.cwd(), ".data", "plans");
    await mkdir(dir, { recursive: true });
    for (const upload of uploads) {
      await writeFile(upload.diskPath, upload.bytes, { flag: "wx", mode: 0o600 });
      storedPaths.push(upload.diskPath);
    }

    await db.$transaction(async (tx) => {
      await tx.deliveredPlan.createMany({
        data: uploads.map(({ storageKey, mimeType, bytes, fileTitle }) => ({
          requestId,
          title: fileTitle,
          storageKey,
          mimeType,
          sizeBytes: bytes.length,
        })),
      });
      await tx.coachingRequest.update({ where: { id: requestId }, data: { status: "DELIVERED" } });
    });
    return NextResponse.json({ ok: true, count: uploads.length });
  } catch (error) {
    await Promise.all(storedPaths.map((filePath) => unlink(filePath).catch(() => undefined)));
    const message = error instanceof Error && error.message.startsWith("فرمت") ? error.message : "بارگذاری برنامه انجام نشد.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
