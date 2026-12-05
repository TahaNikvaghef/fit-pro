import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";
import { AddToCart, type ShopProduct } from "@/components/shop-cart";
import PackagePrice from "@/components/package-price";

export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = await db.coachingPackage.findFirst({ where: { slug, active: true } });
  return { title: item ? `${item.title} | فروشگاه Hamrah-Tan` : "برنامه پیدا نشد" };
}
export default async function ShopProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await db.coachingPackage.findFirst({ where: { slug, active: true } });
  if (!item) notFound();
  const product: ShopProduct = { id: item.id, slug: item.slug, title: item.title, description: item.description, durationDays: item.durationDays, priceRials: Number(item.priceRials), deliverables: Array.isArray(item.deliverables) ? item.deliverables.map(String) : [] };
  return <main className="container page shop-page" dir="rtl"><Link href="/shop" className="text-link">← بازگشت به فروشگاه</Link><article className="shop-detail"><div className="shop-detail-art"><span className="shop-product-mark">HT</span><span className="eyebrow">همراهی مربی · {item.durationDays.toLocaleString("en-US")} روز</span></div><div className="shop-detail-copy"><span className="eyebrow">برنامه Hamrah-Tan</span><h1>{item.title}</h1><p className="muted">{item.description}</p><h2>این برنامه شامل</h2><ul>{product.deliverables.map((detail, i) => <li key={i}>{detail}</li>)}</ul><PackagePrice priceRials={product.priceRials} slug={item.slug} className="shop-card-price shop-detail-price"/><p className="muted">بعد از ورود، نام و شماره تماس را برای سفارش ثبت می‌کنید و پرداخت انجام می‌شود. پس از تأیید پرداخت، فرم اطلاعات بدنی و تمرینی برای تکمیل برنامه باز می‌شود.</p><div className="shop-card-actions"><AddToCart product={product}/><Link href={`/login?next=${encodeURIComponent(`/dashboard/requests/new?package=${item.id}`)}`} className="btn light">ادامه برای سفارش</Link></div></div></article></main>;
}
