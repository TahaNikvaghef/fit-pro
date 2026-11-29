import { formatTomans } from "@/lib/money";

const COMBINED_ORIGINAL_TOMAN = 1_200_000;
const COMBINED_SAVING_TOMAN = 201_000;
const COMBINED_DISCOUNT_PERCENT = Math.round(COMBINED_SAVING_TOMAN / COMBINED_ORIGINAL_TOMAN * 100);

export default function PackagePrice({ priceRials, slug, className = "price price-display" }: { priceRials: number | bigint; slug: string; className?: string }) {
  return <div className={className}>
    {slug === "combined" && <>
      <span className="tag price-discount">{COMBINED_SAVING_TOMAN.toLocaleString("en-US")} تومان تخفیف · {COMBINED_DISCOUNT_PERCENT}%</span>
      <del>{COMBINED_ORIGINAL_TOMAN.toLocaleString("en-US")} تومان</del>
    </>}
    <span className="price-current">{formatTomans(priceRials)} <small>تومان</small></span>
  </div>;
}
