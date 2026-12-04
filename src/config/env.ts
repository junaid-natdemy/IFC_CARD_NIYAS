import { z } from "zod";

const DEFAULT_APP_URL = "https://www.athishulleri.me";

function normalizeAppUrl(value: string | undefined): string {
  const trimmed = value?.trim();
  if (!trimmed) {
    return DEFAULT_APP_URL;
  }

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  const parsed = z.string().url().safeParse(withProtocol);
  if (!parsed.success) {
    return DEFAULT_APP_URL;
  }

  return parsed.data.replace(/\/+$/, "");
}

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .catch("production"),
  NEXT_PUBLIC_APP_URL: z.string().optional().transform(normalizeAppUrl),
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
});
