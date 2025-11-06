# SILVESS - Quick Start Guide

## Início Rápido em 5 Minutos

Se você já tem Node.js instalado, siga estes passos para executar o SILVESS localmente:

### 1. Clonar e Instalar

```bash
git clone https://github.com/seu-usuario/silvess.git
cd silvess
pnpm install
```

### 2. Configurar Banco de Dados

```bash
# Criar arquivo de configuração
cp .env.example .env.local

# Executar migrações
pnpm db:push
```

### 3. Iniciar o Servidor

```bash
pnpm dev
```

O sistema abrirá automaticamente em seu navegador. Se não abrir, acesse:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000/api

### 4. Fazer Login

Clique em **"Entrar com Manus"** e autentique com sua conta.

## Comandos Úteis

| Comando | Descrição |
|---------|-----------|
| `pnpm dev` | Inicia servidor de desenvolvimento |
| `pnpm build` | Compila para produção |
| `pnpm db:push` | Executa migrações do banco |
| `pnpm db:studio` | Abre interface visual do banco |
| `pnpm lint` | Verifica código |
| `pnpm type-check` | Verifica tipos TypeScript |

## Estrutura Básica

- **Frontend**: `client/src/pages/` - Páginas da aplicação
- **Backend**: `server/routers.ts` - APIs tRPC
- **Banco**: `drizzle/schema.ts` - Definição das tabelas

## Próximos Passos

1. Leia `INSTALACAO_LOCAL.md` para instruções detalhadas
2. Explore o dashboard após fazer login
3. Cadastre ingredientes em "Ingredientes"
4. Consulte a documentação de desenvolvimento

## Precisa de Ajuda?

- Verifique `INSTALACAO_LOCAL.md` para troubleshooting
- Abra uma issue no GitHub
- Consulte a documentação do projeto

---

**Pronto para começar? Execute `pnpm dev` agora!** 🚀
