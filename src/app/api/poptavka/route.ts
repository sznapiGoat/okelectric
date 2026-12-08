import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { FORM_TO } from "@/content/site";

/*
 * Poptávka z formuláře na /kontakt. Posílá se e-mailem přes SMTP Seznamu
 * (Email Profi), takže data nejdou přes žádnou další službu.
 *
 * Proměnné prostředí (na Vercelu):
 *   SMTP_USER  schránka, ze které se posílá, např. web@okelectric.cz
 *   SMTP_PASS  heslo k ní
 *
 * Kam poptávky chodí, určuje FORM_TO v site.ts.
 */

export const runtime = "nodejs";

const LIMITS: Record<string, number> = {
  jmeno: 120,
  obec: 120,
  telefon: 40,
  email: 200,
  sluzba: 120,
  zprava: 5000,
};

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  const { SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    return NextResponse.json({ error: "not-configured" }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad-request" }, { status: 400 });
  }

  // Past na roboty. Robotovi se tváříme, že prošel, ať to nezkouší znovu.
  if (body.web) return NextResponse.json({ ok: true });

  const f = Object.fromEntries(
    Object.entries(LIMITS).map(([key, max]) => [key, clean(body[key], max)]),
  ) as Record<keyof typeof LIMITS, string>;

  // Stejná pravidla jako ve formuláři, kdyby někdo posílal mimo něj.
  const emailOk = !f.email || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email);
  if (f.jmeno.length < 2 || (!f.telefon && !f.email) || !emailOk || f.zprava.length < 10) {
    return NextResponse.json({ error: "invalid" }, { status: 422 });
  }

  const lines = [
    `Jméno: ${f.jmeno}`,
    `Telefon: ${f.telefon || "neuvedl"}`,
    `E-mail: ${f.email || "neuvedl"}`,
    `Obec: ${f.obec || "neuvedl"}`,
    `Obor: ${f.sluzba || "neví přesně"}`,
    "",
    f.zprava,
    "",
    "Odesláno z formuláře na okelectric.cz/kontakt.",
  ];

  const transport = nodemailer.createTransport({
    host: "smtp.seznam.cz",
    port: 465,
    secure: true,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transport.sendMail({
      from: { name: "Web OKelectric", address: SMTP_USER },
      to: FORM_TO,
      replyTo: f.email ? { name: f.jmeno, address: f.email } : undefined,
      subject: `Poptávka z webu: ${f.sluzba || "obecná"}, ${f.jmeno}`,
      text: lines.join("\n"),
    });
  } catch (err) {
    console.error("[poptavka] odeslání selhalo", err);
    return NextResponse.json({ error: "send-failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
