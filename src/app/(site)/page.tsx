import Link from "next/link";
import type {Metadata} from "next";
import {db} from "@/lib/db";
import {AddToCart, type ShopProduct} from "@/components/shop-cart";
import PackagePrice from "@/components/package-price";
import {siteConfig} from "@/lib/config";
import TestimonialSlider from "@/components/testimonial-slider";
import stepsStyles from "./steps-section.module.css";
import {headers} from "next/headers";
import styles from "./homepage-hero.module.css";
export const metadata:Metadata={title:`${siteConfig.brand} | برنامه تمرین و تغذیه`,description:"همراهی شخصی برای ساختن عادت‌های پایدار در تمرین و تغذیه.",alternates:{canonical:"/"},openGraph:{title:`${siteConfig.brand} | مربی‌گری تندرستی`,description:"برنامه تمرین و تغذیه متناسب با زندگی شما.",url:"/"}};
export const dynamic="force-dynamic";

export default async function Home() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const structuredData = JSON.stringify({"@context":"https://schema.org","@type":"HealthAndBeautyBusiness","name":siteConfig.brand,"description":"خدمات مربی‌گری تمرین و تغذیه"}).replace(/</g, "\\u003c");
  let products: ShopProduct[] = [];
  try {
    const packages = await db.coachingPackage.findMany({ where: { active: true, slug: { not: "fit-pro-local-demo" } }, orderBy: { sortOrder: "asc" } });
    products = packages.map(item => ({ id: item.id, slug: item.slug, title: item.title, description: item.description, durationDays: item.durationDays, priceRials: Number(item.priceRials), deliverables: Array.isArray(item.deliverables) ? item.deliverables.map(String) : [] }));
  } catch { /* Keep the homepage available while the database is offline. */ }
  return <main><section className={styles.hero} dir="rtl"><div className={styles.heroContainer}>
    <div className={styles.copy}>
    <span className={styles.eyebrow}>همراهی شخصی در تمرین و تغذیه</span>
    <h1>زندگی سالم‌تر،<br/><span>به شیوهٔ خودت.</span></h1>
    <p className={styles.description}>برنامه‌ای متناسب با هدف‌ها و روزهای واقعی‌ات؛ با همراهی مربی، از اولین قدم تا ادامهٔ مسیر.</p>
    <div className={styles.actions}>
      <Link className={`btn ${styles.primaryAction}`} href="#programs">دیدن برنامه‌ها <span aria-hidden="true">←</span></Link>
      <Link className={styles.secondaryAction} href="/about">آشنایی با مربی</Link>
    </div>
    <div className={styles.benefits} aria-label="ویژگی‌های همراهی"><span>برنامهٔ شخصی</span><i/><span>پیگیری مربی</span><i/><span>گام‌های پایدار</span></div>
    </div>
    <div className={styles.artwork} aria-hidden="true">
      <div className={styles.weightStage}>
        <div className={styles.weightBadge}><span/>قدرت، با برنامه</div>
        <svg className={styles.dumbbell} viewBox="0 0 480 240" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bar-metal" x1="152" y1="108" x2="328" y2="132" gradientUnits="userSpaceOnUse">
              <stop stopColor="#BFC9D1"/><stop offset=".48" stopColor="#E4B028"/><stop offset="1" stopColor="#BFC9D1"/>
            </linearGradient>
          </defs>
          <rect x="132" y="111" width="216" height="18" rx="9" fill="url(#bar-metal)"/>
          <rect x="119" y="82" width="24" height="76" rx="10" fill="#BFC9D1"/>
          <rect x="90" y="64" width="36" height="112" rx="14" fill="#172554"/>
          <rect x="78" y="82" width="18" height="76" rx="8" fill="#E4B028"/>
          <rect x="337" y="82" width="24" height="76" rx="10" fill="#BFC9D1"/>
          <rect x="354" y="64" width="36" height="112" rx="14" fill="#172554"/>
          <rect x="384" y="82" width="18" height="76" rx="8" fill="#E4B028"/>
          <path d="M101 80V160M365 80V160" stroke="white" strokeOpacity=".16" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <div className={styles.weightCaption}><b>تمرین متناسب با تو</b><span>از اولین حرکت تا عادت ماندگار</span></div>
      </div>
    </div>
  </div></section>
    <section className="section" style={{background:"#fff"}}><div className="container"><div className="section-head"><div><span className="eyebrow">همراهی حرفه‌ای، بدون نسخه‌های آماده</span><h2>مسیر سالم‌تر، از همین‌جا</h2></div><p className="muted">به جای فشار و راه‌حل‌های کوتاه‌مدت، روی عادت‌های پایدار تمرکز می‌کنیم.</p></div><div className="grid3"><article className="card"><div className="icon">◎</div><h3>برنامه متناسب با شما</h3><p className="muted">هدف‌ها، شرایط بدنی و زمان در دسترس‌تان، نقطه شروع برنامه هستند.</p></article><article className="card"><div className="icon">↗</div><h3>پیگیری و بازبینی</h3><p className="muted">در طول مسیر، تجربه‌تان را مرور می‌کنیم و برنامه را با نیازهای شما هماهنگ نگه می‌داریم.</p></article><article className="card"><div className="icon">♡</div><h3>نگاه متعادل به سلامت</h3><p className="muted">تغذیه و تمرین را در کنار خواب، انرژی و سبک زندگی می‌بینیم.</p></article></div></div></section>
    <section className={`section ${stepsStyles.section}`}>
      <div className="container">
        <div className={`section-head ${stepsStyles.heading}`}>
          <div><span className="eyebrow">سه قدم تا شروع</span><h2>شروع، ساده و روشن است</h2></div>
          <span className={stepsStyles.path} aria-hidden="true"><i/><i/><i/></span>
        </div>
        <div className={stepsStyles.steps}>
          {[
            { number: "1", title: "هدفتان را انتخاب کنید", description: "از بین همراهی تغذیه، تمرین یا برنامه ترکیبی انتخاب کنید." },
            { number: "2", title: "شرایطتان را با ما در میان بگذارید", description: "فرم کوتاهی کمک می‌کند برنامه با نیازهای شما آغاز شود." },
            { number: "3", title: "برنامه‌تان را دریافت کنید", description: "بعد از بررسی و گفت‌وگو، برنامه اختصاصی در پنل شما قرار می‌گیرد." },
          ].map((step) => <article className={stepsStyles.card} key={step.number}>
            <div className={stepsStyles.cardTop}><span className={stepsStyles.number}>مرحله {step.number}</span></div>
            <h3>{step.title}</h3>
            <p className="muted">{step.description}</p>
            <span className={stepsStyles.corner} aria-hidden="true"/>
          </article>)}
        </div>
      </div>
    </section>
    <section className="section" id="programs" dir="rtl" style={{scrollMarginTop:"120px"}}><div className="container"><div className="section-head"><div><span className="eyebrow">انتخاب همراهی</span><h2>برنامه‌هایی برای مسیر تو</h2></div><p className="muted">جزئیات هر برنامه را ببین و همراهی متناسب با هدفت را انتخاب کن.</p></div>{products.length ? <section className="shop-grid" aria-label="فهرست برنامه‌ها">{products.map((item, index) => <article className={`shop-card ${item.slug === "combined" ? "shop-card-featured" : ""}`} key={item.id}>
      <div className={`shop-product-image shop-image-${index % 3}`} role="img" aria-label={`تصویر نمایشی ${item.title}`}><span>Hamrah-Tan</span><b>✦</b><i>TRAIN · NOURISH · GROW</i></div><div className="shop-rating"><span aria-label="امتیاز نمونه 4.9 از 5">★★★★★</span><small>4.9 · امتیاز نمونه</small></div><div className="shop-card-top"><span className="shop-product-mark">HT</span></div><span className="eyebrow">همراهی مربی · {item.durationDays.toLocaleString("en-US")} روز</span><h2><Link href={`/shop/${item.slug}`}>{item.title}</Link></h2><p className="muted">{item.description}</p><ul>{item.deliverables.map((detail, i) => <li key={i}>{detail}</li>)}</ul><PackagePrice priceRials={item.priceRials} slug={item.slug} className="shop-card-price"/><div className="shop-card-actions"><AddToCart product={item}/><Link className="text-link" href={`/shop/${item.slug}`}>جزئیات و سفارش</Link></div>
    </article>)}</section> : <div className="shop-empty"><h2>برنامه‌ها در حال آماده‌سازی هستند</h2><p className="muted">کمی بعد دوباره سر بزنید.</p></div>}</div></section>
    <section className="section"><div className="container card" style={{background:"#EBEDE3",display:"flex",justifyContent:"space-between",alignItems:"center",gap:20,flexWrap:"wrap"}}><div><span className="eyebrow">شروع آگاهانه</span><h2>هر تغییری با یک قدم کوچک آغاز می‌شود.</h2><p className="muted">برای انتخاب مسیر مناسب، برنامه‌ها را ببینید و فرم درخواست را در سایت تکمیل کنید.</p></div><Link href="/pricing" className="btn">مشاهده برنامه‌ها ←</Link></div></section>
    <section className="section"><div className="container support-callout"><div><span className="eyebrow">ارتباط خصوصی با مربی</span><h2>نیاز به راهنمایی داری؟</h2><p className="muted">درخواستت را از بخش پشتیبانی بفرست و پاسخ را در صندوق خصوصی حساب خودت دریافت کن.</p></div><Link className="btn" href="/support">رفتن به پشتیبانی ←</Link></div></section>
    <TestimonialSlider />
    <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{__html:structuredData}}/>
  </main>;
}
