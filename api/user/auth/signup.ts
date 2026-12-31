import { doc, setDoc } from "firebase/firestore/lite";
import * as smsService from "../../_lib/smsService.js";
import {
  getServerlessDb,
  loadHandlersList,
  type ServerlessHandlerAccount,
} from "../../_lib/staffStore.js";
import { parseBody } from "../../_lib/parseBody.js";

const sendAutomatedSmsOtp = (smsService as any).sendAutomatedSmsOtp
  ?? (smsService as any).sendSmsOtp
  ?? (smsService as any).sendOtpSms;

function normalizeIndianPhone(phone: any) {
  const rawDigits = String(phone ?? "").replace(/\D/g, "");
  const digits = rawDigits.startsWith("91") && rawDigits.length === 12
    ? rawDigits.slice(2)
    : rawDigits;

  return {
    digits,
    tenDigit: digits.length === 10 ? digits : "",
  };
}

export default async function handler(req: any, res: any) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ success: false, error: "Method not allowed" });

  try {
    const { name, email, phone, password, role, station } = parseBody(req);
    if (!name || !email || !phone || !password) {
      return res.status(400).json({ success: false, error: "Name, Email, Phone, and Password are required" });
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const normalizedPhone = normalizeIndianPhone(phone);
    const cleanPhone = normalizedPhone.tenDigit || normalizedPhone.digits;
    if (cleanPhone.length < 10) {
      return res.status(400).json({ success: false, error: "Please provide a valid 10-digit mobile number for OTP verification." });
    }

    const db = getServerlessDb();
    const handlers = await loadHandlersList(db);
    if (handlers.some((h: ServerlessHandlerAccount) => h.email.toLowerCase() === cleanEmail)) {
      return res.status(400).json({ success: false, error: "An account with this email already exists. Please log in instead." });
    }

    const newId = `HND-0${handlers.length + 1}`;
    const badgeId = `GT-${role?.includes("Lead") ? "LEAD" : role?.includes("Permit") ? "SDM" : role?.includes("Fleet") ? "FLT" : "ADM"}-0${handlers.length + 1}`;
    const verificationCode = String(Math.floor(100000 + Math.random() * 900000));
    const expiresAt = Date.now() + 10 * 60 * 1000;

    const newHandler: ServerlessHandlerAccount = {
      id: newId,
      name: String(name).trim(),
      email: cleanEmail,
      phone: cleanPhone,
      password: String(password),
      role: role || "Ground Trip Lead",
      badgeId,
      station: station || "Pithoragarh Operations HQ",
      status: "Pending Verification",
      verificationCode,
      createdAt: new Date().toISOString().split("T")[0],
    };

    const otpRecord = {
      phone: cleanPhone,
      code: verificationCode,
      name: newHandler.name,
      createdAt: new Date().toISOString(),
      expiresAt,
      verified: false,
    };

    if (db) {
      try {
        await setDoc(doc(db, "handlers", newId), newHandler, { merge: true });
        await setDoc(doc(db, "otps", cleanPhone), otpRecord, { merge: true });
      } catch (e) {
        console.warn("[Vercel Staff Signup] Firestore write warning:", e);
      }
    }

    const smsText = `Your Gotrek travels Staff CRM Registration OTP code is ${verificationCode}. Valid for 10 minutes.`;
    const smsLink = `sms:${cleanPhone}?body=${encodeURIComponent(smsText)}`;
    const whatsappText = encodeURIComponent(
      `Hello Gotrek travels Admin,\nI have registered as a new staff member for CRM access.\nFull Name: ${newHandler.name}\nRole: ${newHandler.role}\nMobile: ${newHandler.phone}\nEmail: ${newHandler.email}\nStation: ${newHandler.station}\nVerification OTP: ${verificationCode}\nPlease authenticate my staff access.`
    );
    const whatsappLink = `https://wa.me/917248285767?text=${whatsappText}`;

    const smsDelivery = await sendAutomatedSmsOtp({
      phone: cleanPhone,
      code: verificationCode,
      messageText: smsText,
      name: newHandler.name,
      email: cleanEmail,
      purpose: "staff_signup",
    });

    const { password: _, ...handlerProfile } = newHandler;
    const otpSentLive = Boolean(smsDelivery.delivered || smsDelivery.emailSent);

    return res.status(201).json({
      success: true,
      requiresOtp: otpSentLive,
      pendingVerification: true,
      businessPhone: "+91 72482 85767",
      phone: cleanPhone,
      smsLink,
      whatsappLink,
      smsDelivery,
      message: otpSentLive
        ? smsDelivery.delivered
          ? `Staff Registration submitted! Verification code sent to +91 ${cleanPhone} via ${smsDelivery.providerLabel}.`
          : `Staff Registration submitted! Verification code sent to ${cleanEmail}.`
        : `Staff Registration submitted for admin approval. Tap WhatsApp below to notify our admin (+91 72482 85767).`,
      user: handlerProfile,
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err?.message || "Registration failed" });
  }
}
