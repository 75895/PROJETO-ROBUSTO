import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, ingredientes, InsertIngrediente, fichasTecnicas, InsertFichaTecnica, cardapios, mesas } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Autenticação
export async function getUserByEmail(email: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Ingredientes
export async function getAllIngredientes() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(ingredientes);
}

export async function getIngredienteById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(ingredientes).where(eq(ingredientes.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createIngrediente(data: InsertIngrediente) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(ingredientes).values(data);
  return result;
}

export async function updateIngrediente(id: number, data: Partial<InsertIngrediente>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(ingredientes).set(data).where(eq(ingredientes.id, id));
}

// Fichas Técnicas
export async function getAllFichasTecnicas() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(fichasTecnicas);
}

export async function getFichaTecnicaById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(fichasTecnicas).where(eq(fichasTecnicas.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createFichaTecnica(data: InsertFichaTecnica) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(fichasTecnicas).values(data);
  return result;
}

// Cardápios
export async function getAllCardapios() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(cardapios);
}

export async function getCardapioById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(cardapios).where(eq(cardapios.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Mesas
export async function getAllMesas() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(mesas);
}

export async function getMesaById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(mesas).where(eq(mesas.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}
