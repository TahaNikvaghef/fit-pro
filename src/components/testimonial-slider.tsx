import { testimonials } from "@/lib/testimonials";
import Image from "next/image";
import styles from "./testimonial-slider.module.css";

function TestimonialCard({ name, quote, highlight, number, image }: { name: string; quote: string; highlight?: string; number: string; image?: string }) {
  const [before, after = ""] = highlight ? quote.split(highlight) : [quote, ""];
  return (
    <article dir="rtl" className={styles.card}>
      <p className={styles.quote}>{before}{highlight && <strong>{highlight}</strong>}{after}</p>
      <div className={styles.profile}>
        {image ? <Image className={styles.avatar} src={image} width={86} height={86} alt={`تصویر ${name}`} /> : <span className={styles.avatar} aria-hidden="true">{name.trim().slice(0, 1)}</span>}
        <span className={styles.identity}><b>{name}</b><small>عضو Hamrah-Tan</small></span>
        <span className={styles.number} aria-label={`دیدگاه ${number}`}>{number}</span>
      </div>
    </article>
  );
}

export default function TestimonialSlider() {
  return (
    <section aria-labelledby="testimonial-heading" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-head">
          <div><span className="eyebrow">تجربه همراهان Hamrah-Tan</span><h2 id="testimonial-heading">نظر مشتریان</h2></div>
          <p className="muted">تغییرهای ماندگار، از قدم‌های کوچک و همراهی درست شروع می‌شوند.</p>
        </div>
      </div>
      <div className={styles.viewport} dir="ltr" aria-label="دیدگاه‌های مشتریان Hamrah-Tan">
        <div className={styles.track}>
          {[0, 1, 2, 3].map((copy) => (
            <div aria-hidden={copy !== 0} className={styles.group} key={copy}>
              {testimonials.map((item, index) => <TestimonialCard key={`${copy}-${item.name}`} {...item} image={index === 0 ? "/images/testimonials/salar.jpg" : index === 2 ? "/images/testimonials/mohammad-mahdi.png" : undefined} number={`0${index + 1}`} />)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
