import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore/lite";

const FIREBASE_CONFIG = {
  projectId: "gotrek-travels",
  appId: "1:42157767715:web:8383d5f8a3374d9b434596",
  apiKey: "AIzaSyCuCFgHEMNPO3YUdCHUaZ1K32_Fx1Owxm8",
  authDomain: "gotrek-travels.firebaseapp.com",
  firestoreDatabaseId: "default",
  storageBucket: "gotrek-travels.firebasestorage.app",
  messagingSenderId: "42157767715",
  measurementId: "G-KFHH5B8EKH",
};

const COLLECTION_NAME = "site_settings";
const DOC_ID = "global";

function getLiteDb() {
  try {
    const app = !getApps().length ? initializeApp(FIREBASE_CONFIG) : getApp();
    return getFirestore(app, FIREBASE_CONFIG.firestoreDatabaseId);
  } catch (err) {
    console.warn("[Vercel /api/site-settings] Firestore Lite init warning:", err);
    return null;
  }
}

function parseBody(req: any): Record<string, any> {
  if (!req || req.body == null) return {};
  if (typeof req.body === "string") {
    try {
      const parsed = JSON.parse(req.body);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }
  if (Buffer.isBuffer(req.body)) {
    try {
      const parsed = JSON.parse(req.body.toString("utf-8"));
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }
  return typeof req.body === "object" ? req.body : {};
}

function sanitizeSettings(raw: Record<string, any> | null | undefined) {
  const yatraYear =
    typeof raw?.yatraYear === "string" && raw.yatraYear.trim()
      ? raw.yatraYear.trim().slice(0, 24)
      : "2027";
  const destinationOverrides: Record<string, Record<string, any>> = {};

  if (raw?.destinationOverrides && typeof raw.destinationOverrides === "object") {
    for (const [slug, val] of Object.entries(raw.destinationOverrides)) {
      if (!slug || !val || typeof val !== "object") continue;
      const v = val as Record<string, any>;
      const clean: Record<string, any> = {};
      if (typeof v.priceStandard === "number" && Number.isFinite(v.priceStandard) && v.priceStandard >= 0) {
        clean.priceStandard = Math.round(v.priceStandard);
      }
      if (typeof v.pricePremium === "number" && Number.isFinite(v.pricePremium) && v.pricePremium >= 0) {
        clean.pricePremium = Math.round(v.pricePremium);
      }
      if (typeof v.bookingToken === "number" && Number.isFinite(v.bookingToken) && v.bookingToken >= 0) {
        clean.bookingToken = Math.round(v.bookingToken);
      }
      if (typeof v.displayPrice === "string" && v.displayPrice.trim()) {
        clean.displayPrice = v.displayPrice.trim().slice(0, 60);
      }
      if (typeof v.originalPrice === "string" && v.originalPrice.trim()) {
        clean.originalPrice = v.originalPrice.trim().slice(0, 60);
      }
      if (typeof v.priceNote === "string" && v.priceNote.trim()) {
        clean.priceNote = v.priceNote.trim().slice(0, 120);
      }
      if (typeof v.year === "string" && v.year.trim()) {
        clean.year = v.year.trim().slice(0, 24);
      }
      if (typeof v.badge === "string" && v.badge.trim()) {
        clean.badge = v.badge.trim().slice(0, 60);
      }
      if (typeof v.updatedAt === "string") {
        clean.updatedAt = v.updatedAt;
      }
      if (Object.keys(clean).length > 0) {
        destinationOverrides[slug] = clean;
      }
    }
  }

  return {
    yatraYear,
    destinationOverrides,
    updatedAt: typeof raw?.updatedAt === "string" ? raw.updatedAt : new Date().toISOString(),
    ...(typeof raw?.updatedBy === "string" && raw.updatedBy.trim()
      ? { updatedBy: raw.updatedBy.trim().slice(0, 80) }
      : {}),
  };
}

export default async function handler(req: any, res: any) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, x-handler-id");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const db = getLiteDb();

  if (req.method === "GET") {
    try {
      if (!db) {
        return res.status(503).json({
          success: false,
          source: "unavailable",
          error: "Firestore Lite unavailable",
          settings: null,
        });
      }
      const snap = await getDoc(doc(db, COLLECTION_NAME, DOC_ID));
      if (!snap.exists()) {
        return res.status(200).json({
          success: true,
          source: "firestore",
          settings: { yatraYear: "2027", destinationOverrides: {} },
        });
      }
      const settings = sanitizeSettings(snap.data() as Record<string, any>);
      return res.status(200).json({ success: true, source: "firestore", settings });
    } catch (err: any) {
      console.warn("Vercel site-settings fetch warning:", err);
      return res.status(500).json({
        success: false,
        source: "error",
        error: err?.message || "Failed to fetch site settings",
        settings: null,
      });
    }
  }

  if (req.method === "POST" || req.method === "PUT") {
    try {
      if (!db) {
        return res.status(503).json({
          success: false,
          error: "Firestore Lite unavailable",
        });
      }
      const body = parseBody(req);
      const settings = sanitizeSettings({
        ...body,
        updatedAt: new Date().toISOString(),
      });
      await setDoc(doc(db, COLLECTION_NAME, DOC_ID), settings, { merge: false });
      return res.status(200).json({ success: true, firestoreSaved: true, settings });
    } catch (err: any) {
      console.warn("Vercel site-settings save warning:", err);
      return res.status(500).json({
        success: false,
        firestoreSaved: false,
        error: err?.message || "Failed to save site settings",
      });
    }
  }

  return res.status(405).json({ success: false, error: "Method not allowed" });
}
