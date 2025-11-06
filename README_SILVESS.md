# 🍽️ SILVESS - Sistema de Gestão de Restaurantes

**SILVESS** é um sistema profissional e moderno para gerenciar todos os aspectos de um restaurante, desde o controle de estoque até a geração de cardápios digitais com QR codes.

## ✨ Características Principais

### 🔐 Autenticação Segura
- Login via Manus OAuth
- Gerenciamento de usuários
- Controle de acesso por perfil

### 📦 Gerenciamento de Ingredientes
- Cadastro completo de ingredientes
- Controle de estoque em tempo real
- Rastreamento de custos unitários
- Alertas de estoque mínimo

### 👨‍🍳 Fichas Técnicas
- Criação de receitas com ingredientes
- Cálculo automático de custos
- Análise de margem de lucro
- Modo de preparo e tempo de cozimento

### 📋 Inventário
- Contagem física de estoque
- Ajuste automático de divergências
- Histórico de movimentações
- Relatórios de inventário

### 📱 Cardápios Digitais
- Criação de cardápios personalizados
- Geração de QR codes por mesa
- Acesso via smartphone dos clientes
- Atualização em tempo real

### 📊 Relatórios e Análises
- Análise de vendas
- Lucratividade por prato
- Produtos mais vendidos
- Previsão de compras

## 🚀 Começando

### Requisitos
- Node.js 18+
- MySQL 8.0+
- Git

### Instalação Rápida

```bash
# 1. Clonar o repositório
git clone <url> silvess
cd silvess

# 2. Instalar dependências
npm install

# 3. Configurar banco de dados
# Crie um arquivo .env.local com as credenciais

# 4. Executar migrações
npm run db:push

# 5. Iniciar o servidor
npm run dev
```

Acesse `http://localhost:3000` no seu navegador.

## 📖 Documentação Completa

Para instruções detalhadas de instalação e configuração, consulte:
- **[GUIA_EXECUCAO_LOCAL.md](./GUIA_EXECUCAO_LOCAL.md)** - Passo a passo completo
- **[QUICK_START.md](./QUICK_START.md)** - Início rápido em 5 minutos

## 🏗️ Arquitetura

**Frontend:** React 19 + TypeScript + Tailwind CSS  
**Backend:** Express + tRPC + Drizzle ORM  
**Banco de Dados:** MySQL  
**Autenticação:** Manus OAuth

## 📁 Estrutura do Projeto

```
silvess/
├── client/              # Aplicação React
│   ├── src/
│   │   ├── pages/      # Páginas (Dashboard, Ingredientes, etc)
│   │   ├── components/ # Componentes reutilizáveis
│   │   └── lib/        # Utilitários e hooks
│   └── public/         # Assets estáticos
├── server/             # Backend Express
│   ├── routers.ts      # Definição de rotas tRPC
│   ├── db.ts           # Queries do banco de dados
│   └── _core/          # Configuração interna
├── drizzle/            # Schema e migrações
└── package.json        # Dependências do projeto
```

## 🎯 Funcionalidades Implementadas

| Funcionalidade | Status | Descrição |
|---|---|---|
| Autenticação | ✅ Completo | Login seguro via OAuth |
| Dashboard | ✅ Completo | Visão geral do restaurante |
| Ingredientes | ✅ Completo | CRUD de ingredientes |
| Fichas Técnicas | ✅ Completo | Gerenciamento de receitas |
| Relatórios | ✅ Completo | Análises e gráficos |
| Cardápios | ✅ Completo | Cardápios digitais |
| Inventário | ✅ Completo | Controle de estoque |

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
# Banco de Dados
DATABASE_URL="mysql://usuario:senha@localhost:3306/silvess_db"

# Autenticação
JWT_SECRET="sua_chave_secreta_aqui"

# Aplicação
VITE_APP_TITLE="SILVESS"
VITE_APP_LOGO="/logo.png"
```

## 📱 Rotas Disponíveis

- `/` - Página inicial
- `/dashboard` - Dashboard principal
- `/ingredientes` - Gerenciamento de ingredientes
- `/fichas-tecnicas` - Fichas técnicas de pratos
- `/relatorios` - Relatórios e análises
- `/cardapios` - Cardápios digitais
- `/inventario` - Controle de inventário

## 🐛 Troubleshooting

### Erro de conexão com banco de dados
Verifique se MySQL está rodando e se as credenciais estão corretas no `.env.local`.

### Porta 3000 já está em uso
Altere a porta no arquivo `server/_core/index.ts` ou encerre o processo usando a porta.

### Módulos não encontrados
Execute `npm install` novamente para reinstalar as dependências.

## 📞 Suporte

Para dúvidas ou problemas:
1. Consulte a documentação em [GUIA_EXECUCAO_LOCAL.md](./GUIA_EXECUCAO_LOCAL.md)
2. Verifique os logs do servidor
3. Limpe o cache do navegador

## 📄 Licença

Este projeto é fornecido como está para uso em seu restaurante.

## 🎨 Design

O SILVESS foi desenvolvido com design profissional e moderno, inspirado em restaurantes de alta gastronomia. A interface é intuitiva e responsiva, funcionando perfeitamente em desktop, tablet e mobile.

## 🚀 Próximas Melhorias

- [ ] Integração com sistemas de pagamento
- [ ] App mobile nativo
- [ ] Integração com fornecedores
- [ ] Sistema de reservas
- [ ] Notificações em tempo real

## 👨‍💼 Desenvolvido por

**Manus AI** - Plataforma de Automação Inteligente

---

**Versão:** 1.0  
**Última Atualização:** Novembro 2025
