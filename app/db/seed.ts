import mysql from "mysql2/promise";
import { readFileSync } from "fs";
import dotenv from "dotenv";
dotenv.config();

function hash(p: string) {
  return "sha256:" + p.split("").reverse().join("") + ":piasa";
}

const STAFF = [
  { u: "joachim.moobi", p: "director2024", n: "Joachim Moobi", r: "Director", d: "Executive", e: "joachim@piasa.org.za", ph: "+27 11 234 5671", pho: "/team-joachim.jpg", vip: "executive" },
  { u: "thabo.masenya", p: "ceo2024", n: "Thabo Baby Masenya", r: "Chief Executive Officer", d: "Executive", e: "thabo@piasa.org.za", ph: "+27 11 234 5672", pho: "/team-thabo.jpg", vip: "executive" },
  { u: "mokoto.monnye", p: "cfo2024", n: "Mokoto Prince Monnye", r: "Chief Financial Officer", d: "Finance", e: "mokoto@piasa.org.za", ph: "+27 11 234 5673", pho: "/team-mokoto.jpg", vip: "executive" },
  { u: "tumelo.morosi", p: "cio2024", n: "Tumelo Morosi", r: "Chief Information Officer", d: "Technology", e: "tumelo@piasa.org.za", ph: "+27 11 234 5674", pho: "/team-tumelo.jpg", vip: "manager" },
  { u: "linda.kuna", p: "admin2024", n: "Linda Kuna", r: "Head of Administration", d: "Administration", e: "linda@piasa.org.za", ph: "+27 11 234 5675", pho: "/team-linda.jpg", vip: "manager" },
  { u: "samuel.mabitsela", p: "inspector2024", n: "Samuel Mpho Mabitsela", r: "Chief Inspector", d: "Field Operations", e: "samuel@piasa.org.za", ph: "+27 11 234 5676", pho: "/team-samuel.jpg", vip: "staff" },
  { u: "william.mathaba", p: "compliance2024", n: "William Mathaba", r: "Compliance Officer", d: "Compliance", e: "william@piasa.org.za", ph: "+27 11 234 5677", pho: "/team-william.jpg", vip: "staff" },
  { u: "tshepo.maake", p: "marketing2024", n: "Tshepo Maake", r: "Marketing Team", d: "Marketing", e: "tshepo@piasa.org.za", ph: "+27 11 234 5678", pho: "/team-tshepo.jpg", vip: "staff" },
];

const SAMPLE_TICKETS = [
  { ref: "PIASA-A1B2C3D4", product: "Counterfeit Baby Formula 400g", brand: "Nestle", cat: "Food & Beverage", store: "Mama's Spaza", loc: "Mamelodi, Pretoria", desc: "Found fake Nan Optipro formula at local spaza shop. Packaging looks suspicious and expiry date appears altered.", status: "escalated", priority: "critical" as const, vip: "yes" as const, assigned: 1 },
  { ref: "PIASA-E5F6G7H8", product: "Fake Nescafe Classic Coffee 200g", brand: "Nestle", cat: "Food & Beverage", store: "Shop No. 12", loc: "Sunnyside, Pretoria", desc: "Counterfeit coffee with fake barcode detected during routine inspection.", status: "assigned", priority: "high" as const, vip: "no" as const, assigned: 6 },
  { ref: "PIASA-I9J0K1L2", product: "Counterfeit Cigarettes - Marlboro", brand: "Marlboro", cat: "Alcohol / Tobacco", store: "Street Vendor", loc: "Bellville, Cape Town", desc: "Large quantity of fake cigarettes seized during enforcement operation.", status: "in_progress", priority: "high" as const, vip: "no" as const, assigned: 6 },
  { ref: "PIASA-M3N4O5P6", product: "Fake Bafana Bafana Jerseys", brand: "Nike", cat: "Clothing / Textiles", store: "Market Stall", loc: "Marabastad, Pretoria", desc: "Hundreds of counterfeit jerseys confiscated during SARS joint operation.", status: "pending_review", priority: "medium" as const, vip: "no" as const, assigned: 7 },
  { ref: "PIASA-Q7R8S9T0", product: "Counterfeit Alcohol (Whiskey)", brand: "Johnnie Walker", cat: "Alcohol / Tobacco", store: "Underground Factory", loc: "Ogies, Mpumalanga", desc: "Seven foreign nationals arrested for manufacturing counterfeit alcohol.", status: "assigned", priority: "high" as const, vip: "no" as const, assigned: 6 },
  { ref: "PIASA-U1V2W3X4", product: "Fake Coca Cola Bottles", brand: "Coca Cola", cat: "Food & Beverage", store: "Distribution Warehouse", loc: "Johannesburg CBD", desc: "Counterfeit soft drinks with fake branding being distributed to spaza shops.", status: "new", priority: "high" as const, vip: "no" as const, assigned: null },
  { ref: "PIASA-Y5Z6A7B8", product: "Counterfeit Samsung Phone Chargers", brand: "Samsung", cat: "Electronics", store: "Electronics Shop", loc: "Durban, KwaZulu-Natal", desc: "Fake chargers posing fire hazard. No safety certification marks.", status: "triaging", priority: "medium" as const, vip: "no" as const, assigned: null },
  { ref: "PIASA-C9D0E1F2", product: "Fake Dettol Antiseptic Liquid", brand: "Dettol", cat: "Pharmaceuticals / Medicine", store: "Pharmacy", loc: "Polokwane, Limpopo", desc: "Counterfeit antiseptic being sold at local pharmacy. Suspected diluted formula.", status: "escalated", priority: "critical" as const, vip: "yes" as const, assigned: 2 },
  { ref: "PIASA-G3H4I5J6", product: "Counterfeit Adidas Sneakers", brand: "Adidas", cat: "Clothing / Textiles", store: "Online Seller", loc: "Cape Town, Western Cape", desc: "Online marketplace selling fake branded sneakers at 70% discount.", status: "resolved", priority: "low" as const, vip: "no" as const, assigned: 7 },
  { ref: "PIASA-K7L8M9N0", product: "Fake Panado Tablets", brand: "Panado", cat: "Pharmaceuticals / Medicine", store: "Informal Trader", loc: "Soweto, Johannesburg", desc: "Counterfeit pain medication found without proper SAHPRA markings.", status: "new", priority: "high" as const, vip: "no" as const, assigned: null },
];

async function run() {
  const url = new URL(process.env.DATABASE_URL!);
  const conn = await mysql.createConnection({
    host: url.hostname, port: parseInt(url.port) || 4000,
    user: url.username, password: decodeURIComponent(url.password),
    database: url.pathname.slice(1), ssl: { rejectUnauthorized: false },
    connectTimeout: 20000,
  });
  console.log("Connected!");

  // Seed staff
  for (const s of STAFF) {
    await conn.execute(
      `INSERT IGNORE INTO staff_members (username, password_hash, name, role, department, email, phone, photo_url, vip_tier, is_active) VALUES (?,?,?,?,?,?,?,?,?,?)`,
      [s.u, hash(s.p), s.n, s.r, s.d, s.e, s.ph, s.pho, s.vip, "active"]
    );
    console.log("Staff:", s.n, "-", s.vip.toUpperCase());
  }

  // Get staff IDs
  const [staffRows] = await conn.execute<any[]>("SELECT id, username FROM staff_members");
  const staffMap: Record<string, number> = {};
  for (const r of staffRows) staffMap[r.username] = r.id;

  // Seed tickets
  for (const t of SAMPLE_TICKETS) {
    const [existing] = await conn.execute<any[]>("SELECT id FROM tickets WHERE reference = ?", [t.ref]);
    if (existing.length > 0) continue;

    await conn.execute(
      `INSERT INTO tickets (reference, source, product_name, brand, category, store_name, location, description, status, priority, is_vip_escalated, assigned_to, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,NOW(),NOW())`,
      [t.ref, "public_report", t.product, t.brand, t.cat, t.store, t.loc, t.desc, t.status, t.priority, t.vip, t.assigned]
    );
    console.log("Ticket:", t.ref, "-", t.status, "- VIP:", t.vip);
  }

  // Seed products
  const products = [
    { barcode: "6001007001012", name: "Nescafe Classic Coffee 200g", brand: "Nestle", cat: "Food & Beverage", status: "authentic", code: "PIASA-AUTH-2847", notes: "Verified authentic product" },
    { barcode: "6009600001234", name: "Colgate Total Toothpaste 150ml", brand: "Colgate-Palmolive", cat: "Personal Care", status: "authentic", code: "PIASA-AUTH-9153", notes: "Verified authentic" },
    { barcode: "1234567890123", name: "Premium Brand Sunglasses", brand: "Unknown", cat: "Fashion", status: "counterfeit", code: null, notes: "Counterfeit product flagged" },
  ];
  for (const p of products) {
    await conn.execute(
      `INSERT IGNORE INTO products (barcode, name, brand, category, status, verification_code, verification_notes) VALUES (?,?,?,?,?,?,?)`,
      [p.barcode, p.name, p.brand, p.cat, p.status, p.code, p.notes]
    );
  }

  console.log("Seed complete!");
  await conn.end();
}

run().catch(e => { console.error("Error:", e.message); process.exit(1); });
