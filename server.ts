import express from "express";
import { createServer as createViteServer } from "vite";
import Database from 'better-sqlite3';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize SQLite Database
const db = new Database('seva.db');

// Create Tables if they don't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    dob TEXT,
    age INTEGER,
    mobile TEXT,
    valid_from TEXT,
    valid_until TEXT,
    status TEXT DEFAULT 'active',
    category TEXT DEFAULT 'Standard'
  );

  CREATE TABLE IF NOT EXISTS scan_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id TEXT NOT NULL,
    partner_id TEXT,
    scan_time TEXT,
    result TEXT NOT NULL,
    category TEXT,
    fee REAL DEFAULT 0,
    commission REAL DEFAULT 0,
    revenue REAL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS partners (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    partner_id TEXT UNIQUE,
    name TEXT NOT NULL,
    location TEXT,
    category TEXT DEFAULT 'General',
    benefits TEXT,
    joined_date TEXT
  );

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT NOT NULL, -- 'admin', 'partner'
    partner_id TEXT -- links to partners.partner_id
  );
`);

// Initialize default admin if not exists
const adminExists = db.prepare("SELECT * FROM users WHERE username = 'admin'").get();
if (!adminExists) {
  db.prepare("INSERT INTO users (username, password, role) VALUES (?, ?, ?)").run('admin', 'admin123', 'admin');
}

// Robust Migration for all tables
const tableInfoPartners = db.prepare("PRAGMA table_info(partners)").all() as any[];
if (!tableInfoPartners.some(col => col.name === 'category')) {
  db.exec("ALTER TABLE partners ADD COLUMN category TEXT DEFAULT 'General'");
}
if (!tableInfoPartners.some(col => col.name === 'benefits')) {
  db.exec("ALTER TABLE partners ADD COLUMN benefits TEXT");
}

const tableInfoMembers = db.prepare("PRAGMA table_info(members)").all() as any[];
if (!tableInfoMembers.some(col => col.name === 'dob')) {
  db.exec("ALTER TABLE members ADD COLUMN dob TEXT");
}
if (!tableInfoMembers.some(col => col.name === 'category')) {
  db.exec("ALTER TABLE members ADD COLUMN category TEXT DEFAULT 'Standard'");
}

const tableInfoLogs = db.prepare("PRAGMA table_info(scan_logs)").all() as any[];
if (!tableInfoLogs.some(col => col.name === 'category')) {
  db.exec("ALTER TABLE scan_logs ADD COLUMN category TEXT");
}
if (!tableInfoLogs.some(col => col.name === 'fee')) {
  db.exec("ALTER TABLE scan_logs ADD COLUMN fee REAL DEFAULT 0");
}
if (!tableInfoLogs.some(col => col.name === 'commission')) {
  db.exec("ALTER TABLE scan_logs ADD COLUMN commission REAL DEFAULT 0");
}
if (!tableInfoLogs.some(col => col.name === 'revenue')) {
  db.exec("ALTER TABLE scan_logs ADD COLUMN revenue REAL DEFAULT 0");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Auth Endpoints
  app.post("/api/login", (req, res) => {
    try {
      const { username, password } = req.body;
      const user = db.prepare("SELECT * FROM users WHERE username = ? AND password = ?").get(username, password) as any;
      
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // In a real app, use JWT. Here we just return user info.
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // API Routes
  
  // 1. Member Registration
  app.post("/api/members", (req, res) => {
    try {
      const { name, dob, mobile, category } = req.body;
      
      const birthDate = new Date(dob);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
          age--;
      }

      // Age Verification (Module 1)
      if (age < 18) {
        return res.status(400).json({ error: "Age verification failed: Must be 18 or older." });
      }

      const validFrom = new Date().toISOString();
      const validUntil = new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString();

      // 1. Insert member first to get the auto-increment ID
      const stmt = db.prepare(`
        INSERT INTO members (name, dob, age, mobile, valid_from, valid_until, status, category, member_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      
      const result = stmt.run(name, dob, age, mobile, validFrom, validUntil, 'active', category || 'Standard', `TEMP-${Date.now()}`);
      const id = result.lastInsertRowid;
      
      // 2. Generate and update with the real Member ID (Auto Member ID - Module 1)
      const memberId = `SEVA-${id.toString().padStart(4, '0')}`;
      db.prepare('UPDATE members SET member_id = ? WHERE id = ?').run(memberId, id);

      const member = db.prepare('SELECT * FROM members WHERE id = ?').get(id);
      res.json(member);
    } catch (error: any) {
      console.error('Member Registration Error:', error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/members", (req, res) => {
    try {
      const members = db.prepare('SELECT * FROM members ORDER BY id DESC').all();
      res.json(members);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/members/:id", (req, res) => {
    try {
      const member = db.prepare('SELECT * FROM members WHERE member_id = ?').get(req.params.id);
      if (!member) return res.status(404).json({ error: "Member not found" });
      res.json(member);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // 2. Validation API & Usage Logging (Modules 4, 5, 6)
  app.post("/api/validate", (req, res) => {
    try {
      const { member_id, partner_id } = req.body;

      const member = db.prepare('SELECT * FROM members WHERE member_id = ?').get(member_id) as any;
      const partner = db.prepare('SELECT * FROM partners WHERE partner_id = ?').get(partner_id) as any;

      let result = 'INVALID';
      let reason = 'Member not found';
      
      if (member) {
        const now = new Date();
        const validUntil = new Date(member.valid_until);
        
        if (member.status !== 'active') {
          result = 'INACTIVE';
          reason = 'Member account is inactive';
        } else if (now > validUntil) {
          result = 'EXPIRED';
          reason = 'Membership has expired';
        } else {
          result = 'APPROVED';
          reason = 'Valid membership';
        }
      }

      // Financials simulation (Module 7)
      const fee = result === 'APPROVED' ? 100 : 0;
      const commission = result === 'APPROVED' ? 10 : 0;
      const revenue = fee - commission;

      // Log the usage (Module 6)
      const logStmt = db.prepare(`
        INSERT INTO scan_logs (member_id, partner_id, scan_time, result, category, fee, commission, revenue)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);
      logStmt.run(
        member_id, 
        partner_id || 'SYSTEM', 
        new Date().toISOString(), 
        result, 
        partner?.category || 'General',
        fee,
        commission,
        revenue
      );

      res.json({ result, reason, member, partner });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // 3. Admin Stats & Financials (Module 7)
  app.get("/api/admin/stats", (req, res) => {
    try {
      const members = db.prepare('SELECT status, valid_until, category FROM members').all() as any[];
      const logs = db.prepare('SELECT * FROM scan_logs ORDER BY scan_time DESC LIMIT 100').all() as any[];
      const partners = db.prepare('SELECT * FROM partners').all();

      const total = members.length;
      const active = members.filter(m => m.status === 'active' && new Date(m.valid_until) > new Date()).length;
      const expired = total - active;

      // Financials
      const revenue = logs.reduce((sum, log) => sum + (log.revenue || 0), 0);
      const fees = logs.reduce((sum, log) => sum + (log.fee || 0), 0);
      const commission = logs.reduce((sum, log) => sum + (log.commission || 0), 0);

      // Trends (Module 7)
      const trends = db.prepare(`
        SELECT date(scan_time) as date, count(*) as count 
        FROM scan_logs 
        GROUP BY date(scan_time) 
        ORDER BY date DESC 
        LIMIT 7
      `).all();

      res.json({
        summary: { total, active, expired, revenue, fees, commission },
        recentLogs: logs,
        partners: partners,
        trends: trends.reverse()
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/partner/stats/:partner_id", (req, res) => {
    try {
      const { partner_id } = req.params;
      const partner = db.prepare('SELECT * FROM partners WHERE partner_id = ?').get(partner_id) as any;
      
      if (!partner) return res.status(404).json({ error: "Partner not found" });

      const logs = db.prepare('SELECT * FROM scan_logs WHERE partner_id = ? ORDER BY scan_time DESC LIMIT 100').all(partner_id) as any[];
      
      const totalScans = logs.length;
      const approvedScans = logs.filter(l => l.result === 'APPROVED').length;
      const revenue = logs.reduce((sum, log) => sum + (log.revenue || 0), 0);
      const commission = logs.reduce((sum, log) => sum + (log.commission || 0), 0);

      const trends = db.prepare(`
        SELECT date(scan_time) as date, count(*) as count 
        FROM scan_logs 
        WHERE partner_id = ?
        GROUP BY date(scan_time) 
        ORDER BY date DESC 
        LIMIT 7
      `).all(partner_id);

      res.json({
        summary: { totalScans, approvedScans, revenue, commission },
        recentLogs: logs,
        partner: partner,
        trends: trends.reverse()
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/members", (req, res) => {
    try {
      const { status } = req.query;
      let query = 'SELECT * FROM members';
      const params = [];

      if (status === 'active') {
        query += ' WHERE status = "active" AND valid_until > ?';
        params.push(new Date().toISOString());
      } else if (status === 'expired') {
        query += ' WHERE status = "inactive" OR valid_until <= ?';
        params.push(new Date().toISOString());
      }

      query += ' ORDER BY id DESC';
      const members = db.prepare(query).all(...params);
      res.json(members);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // 4. Notification System (Module 8 - Simulated)
  app.get("/api/admin/notifications", (req, res) => {
    try {
      const members = db.prepare('SELECT * FROM members').all() as any[];
      const now = new Date();
      const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

      const notifications = members
        .filter(m => {
          const expiry = new Date(m.valid_until);
          return expiry > now && expiry <= thirtyDaysFromNow;
        })
        .map(m => ({
          id: `NOTIF-${m.member_id}`,
          member_id: m.member_id,
          name: m.name,
          type: 'EXPIRY_REMINDER',
          message: `Membership for ${m.name} expires on ${new Date(m.valid_until).toLocaleDateString()}.`,
          status: 'PENDING',
          scheduled_for: new Date(new Date(m.valid_until).getTime() - 7 * 24 * 60 * 60 * 1000).toISOString()
        }));

      res.json(notifications);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/partners", (req, res) => {
    try {
      const partners = db.prepare('SELECT * FROM partners ORDER BY id DESC').all();
      res.json(partners);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // 5. Partner Registration
  app.post("/api/partners", (req, res) => {
    console.log('Partner registration request received:', req.body);
    try {
      const { name, location, category, benefits } = req.body;

      if (!name || !location) {
        console.error('Missing name or location in request');
        return res.status(400).json({ error: "Name and location are required" });
      }

      const joinedDate = new Date().toISOString();

      // 1. Insert partner first to get the auto-increment ID
      const stmt = db.prepare(`
        INSERT INTO partners (name, location, joined_date, partner_id, category, benefits)
        VALUES (?, ?, ?, ?, ?, ?)
      `);
      
      const tempId = `TEMP-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      const result = stmt.run(name, location, joinedDate, tempId, category || 'General', benefits || '');
      const id = result.lastInsertRowid;

      // 2. Generate and update with the real Partner ID
      const partnerId = `PARTNER-${id.toString().padStart(4, '0')}`;
      db.prepare('UPDATE partners SET partner_id = ? WHERE id = ?').run(partnerId, id);

      // 3. Create a user account for the partner (Module 4)
      const username = partnerId.toLowerCase();
      const password = Math.random().toString(36).slice(-8); // Random password
      db.prepare("INSERT INTO users (username, password, role, partner_id) VALUES (?, ?, ?, ?)").run(username, password, 'partner', partnerId);

      const partner = db.prepare('SELECT * FROM partners WHERE id = ?').get(id) as any;
      partner.username = username;
      partner.password = password;
      
      console.log('Partner registered successfully:', partner);
      res.json(partner);
    } catch (error: any) {
      console.error('Partner Registration Error:', error);
      res.status(500).json({ error: `Server Error: ${error.message}` });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
