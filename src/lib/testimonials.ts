export type Testimonial = {
  name: string;
  quote: string;
  highlight?: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "سالار ریسمان تاب",
    quote: "برنامه خیلی خوب و تأثیرگذار بود و توی کمتر از ۶ ماه تونستم به نتیجه دلخواهم برسم.",
    highlight: "کمتر از ۶ ماه",
  },
  {
    name: "سید امیر حسینی",
    quote: "برنامه غذایی خوب و مناسب و تأثیرگذار بود.",
    highlight: "مناسب و تأثیرگذار",
  },
  {
    name: "محمد مهدی قدیم پرست",
    quote: "پشتیبانی واقعاً سریع بود و برنامه واقعاً تأثیرگذار بود.",
    highlight: "پشتیبانی واقعاً سریع",
  },
];
