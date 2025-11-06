import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Ingredientes
export const ingredientes = mysqlTable("ingredientes", {
  id: int("id").autoincrement().primaryKey(),
  nome: varchar("nome", { length: 255 }).notNull(),
  unidadeMedida: varchar("unidadeMedida", { length: 50 }).notNull(),
  custoUnitario: decimal("custoUnitario", { precision: 10, scale: 2 }).notNull(),
  estoqueAtual: decimal("estoqueAtual", { precision: 10, scale: 2 }).notNull(),
  estoqueMinimo: decimal("estoqueMinimo", { precision: 10, scale: 2 }).notNull(),
  fornecedor: varchar("fornecedor", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Ingrediente = typeof ingredientes.$inferSelect;
export type InsertIngrediente = typeof ingredientes.$inferInsert;

// Fichas Técnicas
export const fichasTecnicas = mysqlTable("fichas_tecnicas", {
  id: int("id").autoincrement().primaryKey(),
  nomePrato: varchar("nomePrato", { length: 255 }).notNull(),
  categoria: varchar("categoria", { length: 100 }).notNull(),
  descricao: text("descricao"),
  porcoes: int("porcoes").notNull(),
  tempoPrep: int("tempoPrep"),
  modoPrep: text("modoPrep"),
  precoVenda: decimal("precoVenda", { precision: 10, scale: 2 }).notNull(),
  custoTotal: decimal("custoTotal", { precision: 10, scale: 2 }),
  margem: decimal("margem", { precision: 5, scale: 2 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FichaTecnica = typeof fichasTecnicas.$inferSelect;
export type InsertFichaTecnica = typeof fichasTecnicas.$inferInsert;

// Ingredientes por Ficha Técnica
export const fichaIngredientes = mysqlTable("ficha_ingredientes", {
  id: int("id").autoincrement().primaryKey(),
  fichaId: int("fichaId").notNull(),
  ingredienteId: int("ingredienteId").notNull(),
  quantidadeGramas: decimal("quantidadeGramas", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type FichaIngrediente = typeof fichaIngredientes.$inferSelect;
export type InsertFichaIngrediente = typeof fichaIngredientes.$inferInsert;

// Inventário
export const inventarios = mysqlTable("inventarios", {
  id: int("id").autoincrement().primaryKey(),
  dataInventario: timestamp("dataInventario").notNull(),
  status: mysqlEnum("status", ["aberto", "fechado"]).default("aberto").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Inventario = typeof inventarios.$inferSelect;
export type InsertInventario = typeof inventarios.$inferInsert;

// Itens do Inventário
export const inventarioItens = mysqlTable("inventario_itens", {
  id: int("id").autoincrement().primaryKey(),
  inventarioId: int("inventarioId").notNull(),
  ingredienteId: int("ingredienteId").notNull(),
  quantidadeTeor: decimal("quantidadeTeor", { precision: 10, scale: 2 }).notNull(),
  quantidadeFisica: decimal("quantidadeFisica", { precision: 10, scale: 2 }),
  diferenca: decimal("diferenca", { precision: 10, scale: 2 }),
  observacoes: text("observacoes"),
  ajustado: boolean("ajustado").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type InventarioItem = typeof inventarioItens.$inferSelect;
export type InsertInventarioItem = typeof inventarioItens.$inferInsert;

// Cardápios
export const cardapios = mysqlTable("cardapios", {
  id: int("id").autoincrement().primaryKey(),
  nome: varchar("nome", { length: 255 }).notNull(),
  data: timestamp("data").notNull(),
  descricao: text("descricao"),
  ativo: boolean("ativo").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Cardapio = typeof cardapios.$inferSelect;
export type InsertCardapio = typeof cardapios.$inferInsert;

// Pratos do Cardápio
export const cardapioPratos = mysqlTable("cardapio_pratos", {
  id: int("id").autoincrement().primaryKey(),
  cardapioId: int("cardapioId").notNull(),
  fichaId: int("fichaId").notNull(),
  disponivel: boolean("disponivel").default(true).notNull(),
  ordem: int("ordem").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type CardapioPrato = typeof cardapioPratos.$inferSelect;
export type InsertCardapioPrato = typeof cardapioPratos.$inferInsert;

// Mesas
export const mesas = mysqlTable("mesas", {
  id: int("id").autoincrement().primaryKey(),
  numero: int("numero").notNull(),
  cardapioId: int("cardapioId"),
  ativo: boolean("ativo").default(true).notNull(),
  qrcode: text("qrcode"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Mesa = typeof mesas.$inferSelect;
export type InsertMesa = typeof mesas.$inferInsert;

// Movimentação de Estoque
export const movimentacoes = mysqlTable("movimentacoes", {
  id: int("id").autoincrement().primaryKey(),
  ingredienteId: int("ingredienteId").notNull(),
  tipo: mysqlEnum("tipo", ["entrada", "saida"]).notNull(),
  quantidade: decimal("quantidade", { precision: 10, scale: 2 }).notNull(),
  observacao: text("observacao"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Movimentacao = typeof movimentacoes.$inferSelect;
export type InsertMovimentacao = typeof movimentacoes.$inferInsert;