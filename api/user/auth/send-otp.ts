import { doc, setDoc } from "firebase/firestore/lite";
import { getServerlessDb } from "../../_lib/firebase.js";
import * as smsServiceModule from "../../_lib/smsService.js";
import { parseBody } from "../../_lib/parseBody.js";

function normalizeIndianPhone(phone: unknown) {
  const digits = String(phone ?? "").replace(/\D/g, "");
  const tenDigit = digits.length === 12 && digits.startsWith("91")
    ? digits.slice(2)
    : digits.length === 11 && digits.startsWith("0")
      ? digits.slice(1)
      : digits;

  return { tenDigit };
}

export default async function handler(req: any, res: any) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ success: false, error: "Method not allowed" });
  }

  try {
    const { phone, name, email } = parseBody(req);
    if (!phone) {
      return res.status(400).json({ success: false, error: "Mobile Phone Number is required to send OTP." });
    }

    const normalizedPhone = normalizeIndianPhone(phone);
    const cleanPhone = normalizedPhone.tenDigit;
    if (cleanPhone.length < 10) {
      return res.status(400).json({ success: false, error: "Please provide a valid 10-digit mobile number." });
    }

    const code = String(Math.floor(100000 + Math.random() * 900000));
    const expiresAt = Date.now() + 10 * 60 * 1000;

    const db = getServerlessDb();
    if (db) {
      try {
        await setDoc(doc(db, "otps", cleanPhone), {
          phone: cleanPhone,
          code,
          name: name || "Pilgrim",
          createdAt: new Date().toISOString(),
          expiresAt,
          verified: false,
        }, { merge: true });
      } catch (dbErr) {
        console.warn("[Vercel Firestore OTP] Write warning:", dbErr);
      }
    }

    const smsText = `Your Gotrek travels Yatri Registration verification code is ${code}. Valid for 10 minutes. Om Namah Shivaya!`;
    const smsLink = `sms:${cleanPhone}?body=${encodeURIComponent(smsText)}`;
    const whatsappLink = `https://wa.me/91${cleanPhone}?text=${encodeURIComponent(smsText)}`;

    const smsDelivery = await sendAutomatedSmsOtp({
      phone: cleanPhone,
      code,
      messageText: smsText,
      name: name || "Pilgrim",
      email: email ? String(email).trim().toLowerCase() : undefined,
      purpose: "yatri_signup",
    });

    const otpSentLive = Boolean(smsDelivery.delivered || smsDelivery.emailSent);

    return res.status(200).json({
      success: true,
      requiresOtp: otpSentLive,
      message: otpSentLive
        ? smsDelivery.delivered
          ? `Verification code sent to +91 ${cleanPhone} via ${smsDelivery.providerLabel}.`
          : `Verification code sent to your email address.`
        : `No automated SMS gateway active — you can continue registration directly.`,
      phone: cleanPhone,
      smsBody: smsText,
      smsLink,
      whatsappLink,
      smsDelivery,
      expiresInSeconds: 600,
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err?.message || "Failed to send OTP" });
  }
}

type SmsOtpPayload = {
  phone: string;
  code: string;
  messageText: string;
  name: any;
  email: string | undefined;
  purpose: string;
};

async function sendAutomatedSmsOtp(arg: SmsOtpPayload) {
  const smsService = smsServiceModule as typeof smsServiceModule & {
    sendSmsOtp?: (arg: SmsOtpPayload) => Promise<any>;
    sendOtpSms?: (arg: SmsOtpPayload) => Promise<any>;
  };
  const sender = smsService.sendSmsOtp || smsService.sendOtpSms;

  if (!sender) {
    return {
      delivered: false,
      emailSent: false,
      providerLabel: "none",
    };
  }

  try {
    const delivery = await sender(arg);
    return {
      delivered: Boolean(delivery?.delivered),
      emailSent: Boolean(delivery?.emailSent),
      providerLabel: delivery?.providerLabel || "SMS gateway",
      ...delivery,
    };
  } catch (err) {
    console.warn("[Vercel SMS OTP] Delivery warning:", err);
    return {
      delivered: false,
      emailSent: false,
      providerLabel: "SMS gateway",
    };
  }
}

