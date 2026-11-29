UPDATE "CoachingPackage"
SET "priceRials" = CASE "slug"
  WHEN 'nutrition' THEN 6000000
  WHEN 'training' THEN 6000000
  WHEN 'combined' THEN 9990000
  ELSE "priceRials"
END
WHERE "slug" IN ('nutrition', 'training', 'combined');
