import { describe, expect, it, vi } from "vitest";
import type { Prisma } from "@/generated/prisma/client";
import { finalizePaidSale } from "@/lib/finalize-paid-sale";
import { shouldShowPackageStatusToggle } from "@/lib/package-sales";

describe("package status toggle visibility", () => {
  it("renders the control only for packages with no sales", () => {
    expect(shouldShowPackageStatusToggle(0)).toBe(true);
    expect(shouldShowPackageStatusToggle(1)).toBe(false);
    expect(shouldShowPackageStatusToggle(12)).toBe(false);
  });
});

function transaction(finalizedCount: number) {
  const requestUpdate = vi.fn(async () => ({ count: 1 }));
  const packageUpdate = vi.fn(async () => ({ id: "package-1" }));
  const tx = {
    payment: { updateMany: vi.fn(async () => ({ count: finalizedCount })) },
    coachingRequest: { updateMany: requestUpdate },
    coachingPackage: { update: packageUpdate },
  } as unknown as Prisma.TransactionClient;
  return { tx, requestUpdate, packageUpdate };
}

describe("finalizePaidSale", () => {
  it("increments package sales once when a pending payment is finalized", async () => {
    const { tx, requestUpdate, packageUpdate } = transaction(1);

    await expect(finalizePaidSale(tx, "payment-1", "request-1", "package-1", { result: 100 })).resolves.toBe(true);

    expect(requestUpdate).toHaveBeenCalledOnce();
    expect(packageUpdate).toHaveBeenCalledWith({
      where: { id: "package-1" },
      data: { salesCount: { increment: 1 } },
    });
  });

  it("does not increment sales again when a payment callback is repeated", async () => {
    const { tx, requestUpdate, packageUpdate } = transaction(0);

    await expect(finalizePaidSale(tx, "payment-1", "request-1", "package-1", { result: 100 })).resolves.toBe(false);

    expect(requestUpdate).not.toHaveBeenCalled();
    expect(packageUpdate).not.toHaveBeenCalled();
  });
});
