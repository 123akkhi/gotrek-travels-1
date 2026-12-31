import { doc, setDoc } from "firebase/firestore/lite";
import * as smsService from "../../_lib/smsService.js";
import { getServerlessDb, loadHandlersList, findHandlerByIdentifier } from "../../_lib/staffStore.js";
import { parseBody } from "../../_lib/parseBody.js";

const normalizeIndianPhone = (phone: string) => {
  const digits = String(phone || "").replace(/\D/g, "");
  const tenDigit = digits.replace(/^91(?=\d{10}$)/, "").slice(-10);

  return {
    digits,
    tenDigit,
  };
};

const sendAutomatedSmsOtp = async (params: any) => {
  const service = smsService as Record<string, any>;
  const sender = service.sendAutomatedSmsOtp
    || service.sendSmsOtp
    || service.sendOtpSms
    || service.sendStaffOtp;

  if (!sender) {
    throw new Error("SMS OTP delivery service is unavailable");
  }

  return sender(params);
};

export default async function handler(req: any, res: any) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ success: false, error: "Method not allowed" });

  try {
    const { identifier, password } = parseBody(req);
    if (!identifier || !password) {
      return res.status(400).json({ success: false, error: "Email/Phone and password are required" });
    }

    const cleanId = String(identifier).trim().toLowerCase();
    if (cleanId === "akshayra987@gmail.com") {
      return res.status(401).json({ success: false, error: "Invalid login credentials. This account has been removed." });
    }

    const db = getServerlessDb();
    const handlers = await loadHandlersList(db);
    const staff = findHandlerByIdentifier(handlers, identifier);

    if (!staff) {
      return res.status(401).json({ success: false, error: "Invalid login credentials. Please check your email/phone." });
    }
    if (staff.password !== password) {
      return res.status(401).json({ success: false, error: "Invalid password. Please check your credentials." });
    }

    const normalizedPhone = normalizeIndianPhone(staff.phone || "");
    const targetPhone = normalizedPhone.tenDigit || normalizedPhone.digits;
    const otpCode = String(Math.floor(100000 + Math.random() * 900000));
    const expiresAt = Date.now() + 10 * 60 * 1000;

    const otpRecord = {
      phone: targetPhone,
      code: otpCode,
      name: staff.name,
      createdAt: new Date().toISOString(),
      expiresAt,
      verified: false,
    };

    if (db) {
      try {
        await setDoc(doc(db, "otps", targetPhone), otpRecord, { merge: true });
        await setDoc(doc(db, "handlers", staff.id), { ...staff, verificationCode: otpCode }, { merge: true });
      } catch (e) {
        console.warn("[Vercel Staff Login] Firestore write warning:", e);
      }
    }

    const smsText = `Your Gotrek travels CRM Staff Sign-in OTP code is ${otpCode}. Valid for 10 minutes. Keep credentials confidential.`;
    const smsLink = `sms:${targetPhone}?body=${encodeURIComponent(smsText)}`;
    const whatsappLink = `https://wa.me/91${targetPhone}?text=${encodeURIComponent(smsText)}`;

    const smsDelivery = await sendAutomatedSmsOtp({
      phone: targetPhone,
      code: otpCode,
      messageText: smsText,
      name: staff.name,
      email: staff.email,
      purpose: "staff_login",
    });

    const { password: _, ...handlerProfile } = staff;
    const otpSentLive = Boolean(smsDelivery.delivered || smsDelivery.emailSent);

    if (!otpSentLive) {
      return res.status(200).json({
        success: true,
        requiresOtp: false,
        pendingVerification: false,
        message: `Welcome back, ${staff.name}! Unlocking CRM terminal.`,
        phone: targetPhone,
        email: staff.email,
        name: staff.name,
        role: staff.role,
        smsDelivery,
        user: handlerProfile,
        token: `gt_token_${Date.now()}_${staff.id}`,
      });
    }

    return res.status(200).json({
      success: true,
      requiresOtp: true,
      pendingVerification: true,
      message: smsDelivery.delivered
        ? `Credentials verified. OTP sent to +91 ${targetPhone} via ${smsDelivery.providerLabel}.`
        : `Credentials verified. A 6-digit verification code was sent to your staff email (${staff.email}).`,
      phone: targetPhone,
      email: staff.email,
      name: staff.name,
      role: staff.role,
      smsLink,
      whatsappLink,
      smsDelivery,
      businessPhone: "+91 72482 85767",
      user: handlerProfile,
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err?.message || "Login failed" });
  }
}