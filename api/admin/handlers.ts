import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, doc, setDoc, getDocs, collection, deleteDoc } from "firebase/firestore/lite";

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

function getLiteDb() {
  try {
    const app = !getApps().length ? initializeApp(FIREBASE_CONFIG) : getApp();
    return getFirestore(app, FIREBASE_CONFIG.firestoreDatabaseId);
  } catch (err) {
    console.warn("[Vercel /api/admin/handlers] Firestore Lite init warning:", err);
    return null;
  }
}

function parseBody(req: any): Record<string, any> {
  if (!req || req.body == null) return {};
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body) || {};
    } catch {
      return {};
    }
  }
  return typeof req.body === "object" ? req.body : {};
}

function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) return value.map((v) => stripUndefined(v)) as unknown as T;
  if (value && typeof value === "object") {
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(value as Record<string, any>)) {
      if (v !== undefined) out[k] = stripUndefined(v);
    }
    return out as T;
  }
  return value;
}

const DEFAULT_HANDLERS = [
  {
    id: "HND-01",
    name: "Gotrek travels Admin",
    email: "mailgotrek@gmail.com",
    phone: "7248285767",
    role: "Admin Operations Manager",
    badgeId: "GT-ADM-01",
    station: "Pithoragarh Operations HQ",
    status: "Active",
    createdAt: "2027-01-01",
  },
  {
    id: "HND-02",
    name: "Vikram Singh Bisht",
    email: "admin@gotrektravels.com",
    phone: "7248285767",
    role: "Admin Operations Manager",
    badgeId: "GT-ADM-02",
    station: "Pithoragarh Operations HQ",
    status: "Active",
    createdAt: "2027-01-10",
  },
  {
    id: "HND-03",
    name: "Vinay Gururani",
    email: "vinay.ops@gotrektravels.com",
    phone: "7248285767",
    role: "Co-Founder & SDM Lead",
    badgeId: "GT-ADM-03",
    station: "SDM Office Dharchula Desk",
    status: "Active",
    createdAt: "2027-01-11",
  },
  {
    id: "HND-05",
    name: "Pawan Singh Bisht",
    email: "pawan.fleet@gotrektravels.com",
    phone: "7248285767",
    role: "Co-Founder & 4x4 Fleet Director",
    badgeId: "GT-FLT-01",
    station: "Pithoragarh 4x4 Garage Base",
    status: "On Duty",
    createdAt: "2027-01-12",
  },
  {
    id: "HND-06",
    name: "Deepak Singh Mehta",
    email: "deepak.guide@gotrektravels.com",
    phone: "9876543210",
    role: "Lead High-Altitude Guide",
    badgeId: "GT-LEAD-01",
    station: "Nabi Village Base Homestay",
    status: "On Duty",
    createdAt: "2027-02-01",
  },
  {
    id: "HND-07",
    name: "Suresh Joshi",
    email: "sdm.liaison@gotrektravels.com",
    phone: "9411155555",
    role: "SDM Permit Liaison Officer",
    badgeId: "GT-SDM-09",
    station: "Dharchula Checkpoint Desk",
    status: "Active",
    createdAt: "2027-02-10",
  },
];

export default async function handler(req: any, res: any) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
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
          count: 0,
          handlers: [],
        });
      }
      const snap = await getDocs(collection(db, "handlers"));
      const list: any[] = [];
      snap.forEach((d) => {
        const data = d.data() || {};
        const docId = data.id || d.id;
        if (docId && String(data.email || "").toLowerCase() !== "akshayra987@gmail.com") {
          const { password, ...safe } = data;
          list.push({ ...safe, id: docId });
        }
      });
      if (list.length === 0) {
        return res.status(200).json({
          success: true,
          source: "fallback",
          count: DEFAULT_HANDLERS.length,
          handlers: DEFAULT_HANDLERS,
        });
      }
      return res.status(200).json({ success: true, source: "firestore", count: list.length, handlers: list });
    } catch (err: any) {
      console.warn("Vercel handlers fetch warning:", err);
      return res.status(500).json({
        success: false,
        source: "error",
        error: err?.message || "Failed to fetch handlers",
        count: 0,
        handlers: [],
      });
    }
  }

  if (req.method === "POST" || req.method === "PATCH") {
    try {
      if (!db) {
        return res.status(503).json({ success: false, firestoreSaved: false, error: "Firestore Lite unavailable" });
      }
      const body = parseBody(req);
      const newId = String(req.query?.id || body.id || `HND-${Math.floor(10 + Math.random() * 90)}`).trim();
      const rawData: Record<string, any> = {
        ...body,
        id: newId,
        status: body.status || "Active",
        createdAt: body.createdAt || new Date().toISOString().split("T")[0],
      };
      if (req.method === "PATCH" && !rawData.password) {
        delete rawData.password;
      }
      const handlerData: Record<string, any> = stripUndefined(rawData);

      await setDoc(doc(db, "handlers", newId), handlerData, { merge: true });

      const { password, ...safe } = handlerData;
      return res.status(req.method === "POST" ? 201 : 200).json({ success: true, firestoreSaved: true, handler: safe });
    } catch (err: any) {
      return res.status(500).json({ success: false, firestoreSaved: false, error: err?.message || "Failed to save handler" });
    }
  }

  if (req.method === "DELETE") {
    try {
      if (!db) {
        return res.status(503).json({ success: false, error: "Firestore Lite unavailable" });
      }
      const body = parseBody(req);
      const id = String(req.query?.id || body?.id || req.url?.split("?")[0]?.split("/").pop() || "").trim();
      if (!id) {
        return res.status(400).json({ success: false, error: "Handler ID is required" });
      }
      await deleteDoc(doc(db, "handlers", id));
      return res.status(200).json({ success: true, message: `Handler ${id} deleted` });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: err?.message || "Failed to delete handler" });
    }
  }

  return res.status(405).json({ success: false, error: "Method not allowed" });
}
