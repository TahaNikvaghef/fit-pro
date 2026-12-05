import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/lib/config";
import styles from "./about-certificates.module.css";

const certificates = [
  {
    src: "/certificates/corrective-exercise-training.png",
    width: 1498,
    height: 1050,
    alt: "گواهی دوره Essentials of Corrective Exercise Training از Fitness Academy Europe",
    title: "تمرینات اصلاحی",
    description: "دوره Essentials of Corrective Exercise Training",
  },
  {
    src: "/certificates/exercise-science.png",
    width: 1058,
    height: 1487,
    alt: "گواهی Exercise Science از International Universities Strength and Conditioning Association",
    title: "علوم تمرین",
    description: "گواهی Exercise Science از IUSCA",
  },
  {
    src: "/certificates/sports-injury-prevention.png",
    width: 1503,
    height: 1047,
    alt: "گواهی دوره Sports Injury Prevention and Functional Health",
    title: "پیشگیری از آسیب ورزشی",
    description: "دوره Sports Injury Prevention and Functional Health",
  },
];

export const metadata: Metadata = {
  title: "درباره مربی",
  description: "آشنایی با مربی و رویکرد تمرین و تغذیه Hamrah-Tan.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="container page" dir="rtl">
      <span className="eyebrow">درباره Hamrah-Tan</span>
      <h1>محمد مهدی صابر نیک واقف</h1>
      <section className="card" style={{ maxWidth: 820 }}>
        <h2>همراهی متناسب با زندگی واقعی</h2>
        <p className="muted">
          {siteConfig.coachBio || "در Hamrah-Tan، برنامه‌های تمرینی و تغذیه با توجه به هدف‌ها، شرایط بدنی، تجربه و زمان در دسترس هر فرد تنظیم می‌شوند. مسیر با قدم‌های روشن آغاز می‌شود و در طول همراهی، بر اساس بازخورد و روند پیشرفت بازبینی خواهد شد."}
        </p>
        <h2>رویکرد مربی‌گری</h2>
        <p className="muted">
          پیش از پیشنهاد برنامه، اطلاعات و هدف‌های شما بررسی می‌شود تا مسیر انتخاب‌شده قابل‌اجرا و متناسب با نیازتان باشد. توصیه‌های مربی‌گری جای تشخیص یا درمان پزشکی را نمی‌گیرند؛ برای بیماری یا آسیب فعال، نظر پزشک یا متخصص مربوط را دریافت کنید.
        </p>
      </section>
      <section className={styles.certificatesSection} aria-labelledby="coach-certificates-title">
        <div className={styles.sectionHeading}>
          <span className="eyebrow">آموزش و گواهی‌ها</span>
          <h2 id="coach-certificates-title">مدارک مربی</h2>
          <p className="muted">گواهی‌های آموزشی و تخصصی، به‌ترتیب دریافت.</p>
        </div>
        <div className={styles.certificateGrid}>
          {certificates.map((certificate) => (
            <article className={`shop-card ${styles.certificateCard}`} key={certificate.src}>
              <div className={styles.imageFrame}>
                <Image
                  src={certificate.src}
                  width={certificate.width}
                  height={certificate.height}
                  alt={certificate.alt}
                  quality={100}
                  sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                />
              </div>
              <div className={styles.certificateCaption}>
                <h3>{certificate.title}</h3>
                <p className="muted">{certificate.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
