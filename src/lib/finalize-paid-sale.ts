import type { Prisma } from "@/generated/prisma/client";

export async function finalizePaidSale(
  tx: Prisma.TransactionClient,
  paymentId: string,
  requestId: string,
  packageId: string,
  gatewayResponse: Prisma.InputJsonValue,
) {
  const finalized = await tx.payment.updateMany({
    where: { id: paymentId, status: "PENDING" },
    data: { status: "PAID", paidAt: new Date(), gatewayResponse },
  });

  if (!finalized.count) return false;

  await tx.coachingRequest.updateMany({
    where: { id: requestId, status: "NEW" },
    data: { status: "PAID" },
  });
  await tx.coachingPackage.update({
    where: { id: packageId },
    data: { salesCount: { increment: 1 } },
  });

  return true;
}
