import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import {
  getAllIngredientes,
  getIngredienteById,
  createIngrediente,
  updateIngrediente,
  getAllFichasTecnicas,
  getFichaTecnicaById,
  createFichaTecnica,
  getAllCardapios,
  getCardapioById,
  getAllMesas,
  getMesaById,
} from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  ingredientes: router({
    list: publicProcedure.query(() => getAllIngredientes()),
    get: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => getIngredienteById(input.id)),
    create: protectedProcedure
      .input(z.object({
        nome: z.string(),
        unidadeMedida: z.string(),
        custoUnitario: z.string(),
        estoqueAtual: z.string(),
        estoqueMinimo: z.string(),
        fornecedor: z.string().optional(),
      }))
      .mutation(({ input }) => createIngrediente(input as any)),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        nome: z.string().optional(),
        unidadeMedida: z.string().optional(),
        custoUnitario: z.string().optional(),
        estoqueAtual: z.string().optional(),
        estoqueMinimo: z.string().optional(),
        fornecedor: z.string().optional(),
      }))
      .mutation(({ input }) => {
        const { id, ...data } = input;
        return updateIngrediente(id, data as any);
      }),
  }),

  fichasTecnicas: router({
    list: publicProcedure.query(() => getAllFichasTecnicas()),
    get: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => getFichaTecnicaById(input.id)),
    create: protectedProcedure
      .input(z.object({
        nomePrato: z.string(),
        categoria: z.string(),
        descricao: z.string().optional(),
        porcoes: z.number(),
        tempoPrep: z.number().optional(),
        modoPrep: z.string().optional(),
        precoVenda: z.string(),
        custoTotal: z.string().optional(),
        margem: z.string().optional(),
      }))
      .mutation(({ input }) => createFichaTecnica(input as any)),
  }),

  cardapios: router({
    list: publicProcedure.query(() => getAllCardapios()),
    get: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => getCardapioById(input.id)),
  }),

  mesas: router({
    list: publicProcedure.query(() => getAllMesas()),
    get: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => getMesaById(input.id)),
  }),
});

export type AppRouter = typeof appRouter;
