import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/config";
import footerStyles from "./site-footer.module.css";

export function SiteHeader() {
  return <div className="site-header" dir="rtl"><header className="container topbar" dir="rtl">
    <Link href="/" className="brand" aria-label="Hamrah-Tan"><Image className="brand-logo" src="/images/hamrah-tan-logo.png" alt="Hamrah-Tan" width={2007} height={411} priority /></Link>
    <nav className="nav" aria-label="ناوبری اصلی">
      <Link href="/">خانه</Link><Link href="/shop">برنامه‌ها</Link><Link href="/about">درباره مربی</Link><Link href="/support">پشتیبانی</Link><Link href="/faq">پرسش ها</Link>
      <details className="features-menu"><summary>امکانات</summary><div className="features-dropdown"><Link href="/bmi-calculator">محاسبه کننده BMI</Link><Link href="/calorie-calculator">محاسبه کننده کالری</Link></div></details>
    </nav>
    <details className="mobile-menu"><summary aria-label="باز کردن منو" title="باز کردن منو" /><div className="mobile-nav">
      <Link href="/">خانه</Link><Link href="/shop">برنامه‌ها</Link><Link href="/about">درباره مربی</Link><Link href="/support">پشتیبانی</Link><Link href="/faq">پرسش ها</Link>
      <div className="mobile-nav-label">امکانات</div><Link href="/bmi-calculator">محاسبه کننده BMI</Link><Link href="/calorie-calculator">محاسبه کننده کالری</Link>
      <Link href="/login" className="mobile-login">ورود</Link>
    </div></details>
    <div className="actions"><Link href="/login" className="login-text">ورود به حساب</Link></div>
  </header></div>;
}

export function SiteFooter() {
  return <footer className="footer" dir="rtl"><div className="container footer-grid">
    <div><Link href="/" className="brand" aria-label="Hamrah-Tan"><Image className="brand-logo" src="/images/hamrah-tan-logo.png" alt="Hamrah-Tan" width={2007} height={411} /></Link><p className="muted" style={{ color: "#EBEDE3", maxWidth: 360 }}>همراه شما برای ساختن عادت‌هایی سازگار با زندگی واقعی؛ قدم‌به‌قدم و با برنامه‌ای شخصی.</p><small>© {new Date().getFullYear()} {siteConfig.brand}. همه حقوق محفوظ است.</small></div>
    <div><b>دسترسی سریع</b><Link href="/shop">فروشگاه</Link><Link href="/cart">سبد خرید</Link><Link href="/support">پشتیبانی</Link><Link href="/pricing">برنامه‌های همراهی</Link></div>
    <div><b>اطلاعات</b><Link href="/faq">پرسش‌های رایج</Link><Link href="/privacy">حریم خصوصی</Link><Link href="/terms">شرایط استفاده</Link></div>
  </div><div className={`container ${footerStyles.creditRow}`}><p className={footerStyles.credit}><span>ساخته‌شده با</span><span className={footerStyles.heart} aria-hidden="true">❤️</span><span>توسط <span className={footerStyles.name}>Taha.Dev</span></span></p></div></footer>;
}
