import { Router } from "express";
import { testimonials, type Testimonial } from "../../lib/testimonials";

export type TestimonialSource = () => Promise<Testimonial[]>;

export function createTestimonialsRouter(source: TestimonialSource = async () => testimonials) {
  const router = Router();

  router.get("/", async (_req, res, next) => {
    try {
      res.setHeader("Cache-Control", "public, max-age=60, stale-while-revalidate=300");
      res.json({ testimonials: await source() });
    } catch (error) {
      next(error);
    }
  });

  return router;
}

export default createTestimonialsRouter();
