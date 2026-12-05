import express from "express";
import { afterEach, describe, expect, it } from "vitest";
import { testimonials } from "../../lib/testimonials";
import { createTestimonialsRouter } from "./testimonials";

const servers: ReturnType<ReturnType<typeof express>['listen']>[] = [];

async function getTestimonials(source?: () => Promise<typeof testimonials>) {
  const app = express();
  app.use("/testimonials", createTestimonialsRouter(source));
  const server = app.listen(0);
  servers.push(server);
  await new Promise<void>((resolve) => server.once("listening", resolve));
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Test server did not bind a TCP port.");
  const response = await fetch(`http://127.0.0.1:${address.port}/testimonials`);
  return { response, body: await response.json() as { testimonials: typeof testimonials } };
}

afterEach(async () => {
  await Promise.all(servers.splice(0).map(server => new Promise<void>((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
  })));
});

describe("testimonials API route", () => {
  it("serves the three Persian testimonials from the local data source", async () => {
    const { response, body } = await getTestimonials();
    expect(response.status).toBe(200);
    expect(body.testimonials).toEqual(testimonials);
    expect(body.testimonials).toHaveLength(3);
  });

  it("accepts an alternate async source suitable for a MongoDB repository", async () => {
    const mongoRecords = [{ name: "مریم", quote: "پاسخ‌گویی سریع و دقیق" }];
    const source = async () => mongoRecords;
    const { response, body } = await getTestimonials(source);
    expect(response.status).toBe(200);
    expect(body.testimonials).toEqual(mongoRecords);
  });
});
