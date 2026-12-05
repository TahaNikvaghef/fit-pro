export type Testimonial = {
  name: string;
  quote: string;
  highlight?: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "سالار ریسمان تاب",
    quote: "خیلی خوب بود؛ بعد از چند ماه به نتیجه‌ای که می‌خواستم رسیدم. ممنون از مربی.",
    highlight: "به نتیجه‌ای که می‌خواستم رسیدم",
  },
  {
    name: "سید امیر حسینی",
    quote: "همه‌چی خوب پیش رفت. برنامه غذایی هم واقعاً به دردم خورد و تأثیرش رو دیدم. 🤍",
    highlight: "برنامه غذایی",
  },
  {
    name: "محمد مهدی قدیم پرست",
    quote: "خیلی راضی بودم؛ برنامه تمرینی خوب بود و پشتیبانی هم واقعاً کمکم کرد.",
    highlight: "پشتیبانی",
  },
];
