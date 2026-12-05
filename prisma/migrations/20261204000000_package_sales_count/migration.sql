ALTER TABLE "CoachingPackage"
ADD COLUMN "salesCount" INTEGER NOT NULL DEFAULT 0;

UPDATE "CoachingPackage" AS package
SET "salesCount" = (
  SELECT COUNT(*)::INTEGER
  FROM "CoachingRequest" AS request
  INNER JOIN "Payment" AS payment ON payment."requestId" = request."id"
  WHERE request."packageId" = package."id"
    AND payment."status" IN ('PAID', 'REFUNDED')
);
