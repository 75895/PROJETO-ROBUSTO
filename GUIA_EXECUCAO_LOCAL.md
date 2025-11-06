# SILVESS - Guia Completo de Execução Local

## 📋 Visão Geral

Este guia fornece instruções passo a passo para executar o **SILVESS** (Sistema de Gestão de Restaurantes) em seu computador local. O sistema está totalmente funcional e pronto para uso em seu restaurante.

## 🔧 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

| Requisito | Versão Mínima | Download |
|-----------|---------------|----------|
| **Node.js** | 18.0.0 | https://nodejs.org/ |
| **npm ou pnpm** | 8.0.0 | Incluído com Node.js |
| **Git** | 2.0.0 | https://git-scm.com/ |
| **MySQL** | 8.0.0 | https://www.mysql.com/ |

### Verificar Instalações

Abra o terminal/prompt de comando e execute:

```bash
node --version
npm --version
git --version
mysql --version
```

Se algum comando não for reconhecido, instale o software correspondente.

## 📥 Passo 1: Clonar o Repositório

Escolha uma pasta no seu computador e execute:

```bash
git clone <URL_DO_REPOSITORIO> silvess
cd silvess
```

Substitua `<URL_DO_REPOSITORIO>` pela URL do seu repositório GitHub.

## 📦 Passo 2: Instalar Dependências

Execute o comando para instalar todas as dependências do projeto:

```bash
npm install
# ou
pnpm install
```

Este processo pode levar alguns minutos. Aguarde até que todas as dependências sejam instaladas.

## 🗄️ Passo 3: Configurar Banco de Dados MySQL

### 3.1 Criar Banco de Dados

Abra o MySQL (via terminal ou MySQL Workbench) e execute:

```sql
CREATE DATABASE silvess_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'silvess_user'@'localhost' IDENTIFIED BY 'silvess_password_123';
GRANT ALL PRIVILEGES ON silvess_db.* TO 'silvess_user'@'localhost';
FLUSH PRIVILEGES;
```

### 3.2 Configurar Variáveis de Ambiente

Na raiz do projeto, crie um arquivo `.env.local`:

```bash
# Banco de Dados
DATABASE_URL="mysql://silvess_user:silvess_password_123@localhost:3306/silvess_db"

# Autenticação
JWT_SECRET="sua_chave_secreta_aqui_minimo_32_caracteres"

# Aplicação
VITE_APP_TITLE="SILVESS"
VITE_APP_ID="seu_app_id"
VITE_APP_LOGO="/logo.png"

# OAuth (se usar)
OAUTH_SERVER_URL="https://api.manus.im"
VITE_OAUTH_PORTAL_URL="https://manus.im"

# Informações do Proprietário
OWNER_NAME="Seu Nome"
OWNER_OPEN_ID="seu_open_id"
```

**⚠️ Importante:** Nunca compartilhe o arquivo `.env.local` com outras pessoas. Ele contém informações sensíveis.

## 🔄 Passo 4: Executar Migrações do Banco de Dados

Execute o comando para criar as tabelas no banco de dados:

```bash
npm run db:push
# ou
pnpm db:push
```

Este comando sincroniza o schema do banco de dados com as definições do projeto.

## 🚀 Passo 5: Iniciar o Servidor de Desenvolvimento

Execute o comando para iniciar o servidor:

```bash
npm run dev
# ou
pnpm dev
```

Você verá uma saída similar a:

```
[vite] v5.0.0 building for development...
Server running on http://localhost:3000/
```

## 🌐 Passo 6: Acessar o Sistema

Abra seu navegador web e acesse:

```
http://localhost:3000
```

Você será direcionado para a página inicial do SILVESS.

## 🔐 Passo 7: Fazer Login

1. Clique em **"Entrar"** na página inicial
2. Use suas credenciais de autenticação
3. Você será redirecionado para o **Dashboard**

## 📍 Rotas Disponíveis

Após fazer login, você pode acessar as seguintes páginas:

| Rota | Descrição |
|------|-----------|
| `/` | Página inicial |
| `/dashboard` | Dashboard principal |
| `/ingredientes` | Gerenciamento de ingredientes |
| `/fichas-tecnicas` | Fichas técnicas de pratos |
| `/relatorios` | Relatórios e análises |
| `/cardapios` | Cardápios digitais |
| `/inventario` | Controle de inventário |

## ⚙️ Configurações Adicionais

### Alterar Porta do Servidor

Se a porta 3000 já está em uso, você pode alterar editando o arquivo `server/_core/index.ts`:

```typescript
const PORT = process.env.PORT || 3001; // Mude para 3001
```

### Usar Banco de Dados Remoto

Se preferir usar um banco de dados remoto (ex: AWS RDS, DigitalOcean), altere a `DATABASE_URL` no `.env.local`:

```
DATABASE_URL="mysql://usuario:senha@seu-host.com:3306/silvess_db"
```

## 🐛 Troubleshooting

### Erro: "Port 3000 already in use"

**Solução:** Mude a porta conforme descrito acima ou encerre o processo que está usando a porta.

### Erro: "Cannot connect to database"

**Solução:** Verifique se:
1. MySQL está rodando
2. As credenciais no `.env.local` estão corretas
3. O banco de dados foi criado

### Erro: "Module not found"

**Solução:** Execute `npm install` novamente para reinstalar as dependências.

### Página em branco após login

**Solução:** Limpe o cache do navegador (Ctrl+Shift+Delete) e recarregue a página.

## 📱 Acessar de Outro Computador

Para acessar o SILVESS de outro computador na mesma rede:

1. Descubra o IP do seu computador:
   - **Windows:** `ipconfig` (procure por "IPv4 Address")
   - **Mac/Linux:** `ifconfig` (procure por "inet")

2. Acesse via: `http://SEU_IP:3000`

Exemplo: `http://192.168.1.100:3000`

## 🔒 Segurança em Produção

**⚠️ Importante:** As instruções acima são para desenvolvimento local. Para usar em produção:

1. Use HTTPS em vez de HTTP
2. Configure um banco de dados seguro
3. Use senhas fortes
4. Configure firewall adequadamente
5. Mantenha as dependências atualizadas

## 📚 Estrutura do Projeto

```
silvess/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Páginas do aplicativo
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── lib/           # Utilitários
│   │   └── App.tsx        # Componente principal
│   └── public/            # Arquivos estáticos
├── server/                # Backend Express
│   ├── routers.ts         # Rotas da API
│   ├── db.ts              # Queries do banco
│   └── _core/             # Configuração interna
├── drizzle/               # Schema do banco de dados
├── .env.local             # Variáveis de ambiente
└── package.json           # Dependências
```

## 🎯 Próximos Passos

1. **Cadastre seus ingredientes** - Acesse "Ingredientes" e adicione todos os itens
2. **Crie fichas técnicas** - Defina seus pratos com ingredientes e custos
3. **Configure cardápios** - Crie cardápios digitais para suas mesas
4. **Faça inventários** - Realize contagens físicas de estoque

## 📞 Suporte

Se encontrar problemas:

1. Verifique se todas as dependências estão instaladas
2. Confirme que MySQL está rodando
3. Consulte os logs do servidor (na janela do terminal)
4. Limpe o cache do navegador e tente novamente

## 📝 Notas Importantes

- O sistema salva dados em tempo real no banco de dados
- Faça backups regulares do seu banco de dados
- Mantenha o arquivo `.env.local` seguro e nunca o compartilhe
- O sistema está otimizado para uso em restaurantes de pequeno a médio porte

---

**Versão:** 1.0  
**Última Atualização:** Novembro 2025  
**Desenvolvido por:** Manus AI
