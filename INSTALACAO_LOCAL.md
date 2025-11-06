# SILVESS - Guia de Instalação e Execução Local

## Visão Geral

O **SILVESS** é um sistema completo e profissional para gestão de restaurantes, desenvolvido com tecnologias modernas e escaláveis. Este guia fornece instruções detalhadas para executar o projeto em sua máquina local.

## Pré-requisitos

Antes de começar, certifique-se de que você tem instalado em sua máquina:

- **Node.js** versão 18.0 ou superior ([Download aqui](https://nodejs.org/))
- **npm** ou **pnpm** (gerenciador de pacotes)
- **Git** para clonar o repositório
- Um navegador web moderno (Chrome, Firefox, Safari ou Edge)

Para verificar se você tem Node.js instalado, abra o terminal e execute:

```bash
node --version
npm --version
```

## Estrutura do Projeto

O SILVESS é dividido em duas partes principais:

**Frontend**: Interface do usuário construída com React 19, TypeScript e Tailwind CSS. Localizado em `/client`.

**Backend**: API REST construída com Express, tRPC e Drizzle ORM. Localizado em `/server`.

**Banco de Dados**: MySQL/TiDB com migrações automáticas via Drizzle Kit.

## Passo 1: Clonar o Repositório

Abra o terminal e execute o seguinte comando para clonar o repositório:

```bash
git clone https://github.com/seu-usuario/silvess.git
cd silvess
```

Se você recebeu o projeto como um arquivo compactado, extraia-o e navegue até a pasta:

```bash
unzip silvess.zip
cd silvess
```

## Passo 2: Instalar Dependências

Com o terminal aberto na pasta do projeto, instale todas as dependências necessárias:

```bash
pnpm install
```

Se você não tem `pnpm` instalado, pode usar `npm` em seu lugar:

```bash
npm install
```

Este processo pode levar alguns minutos, pois o sistema baixará todas as bibliotecas necessárias.

## Passo 3: Configurar Variáveis de Ambiente

O projeto utiliza variáveis de ambiente para configuração. Crie um arquivo `.env.local` na raiz do projeto:

```bash
cp .env.example .env.local
```

Se o arquivo `.env.example` não existir, crie um novo arquivo `.env.local` com o seguinte conteúdo:

```env
# Banco de Dados
DATABASE_URL=mysql://user:password@localhost:3306/silvess

# Autenticação
JWT_SECRET=sua-chave-secreta-super-segura-aqui
VITE_APP_ID=seu-app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im

# Aplicação
VITE_APP_TITLE=SILVESS
VITE_APP_LOGO=https://seu-logo-url.com/logo.png
DEBUG=true
```

**Importante**: Substitua os valores de exemplo pelos seus valores reais. Para desenvolvimento local, você pode usar valores fictícios.

## Passo 4: Configurar o Banco de Dados

O SILVESS utiliza MySQL como banco de dados. Você tem duas opções:

### Opção A: Usar MySQL Localmente

Se você tem MySQL instalado, crie um banco de dados para o projeto:

```bash
mysql -u root -p
```

Digite sua senha do MySQL e execute:

```sql
CREATE DATABASE silvess;
CREATE USER 'silvess_user'@'localhost' IDENTIFIED BY 'senha_segura';
GRANT ALL PRIVILEGES ON silvess.* TO 'silvess_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

Atualize a variável `DATABASE_URL` no arquivo `.env.local`:

```env
DATABASE_URL=mysql://silvess_user:senha_segura@localhost:3306/silvess
```

### Opção B: Usar Docker

Se você tem Docker instalado, pode executar MySQL em um container:

```bash
docker run --name silvess-mysql -e MYSQL_ROOT_PASSWORD=root -e MYSQL_DATABASE=silvess -p 3306:3306 -d mysql:8.0
```

## Passo 5: Executar Migrações do Banco de Dados

Com o banco de dados configurado, execute as migrações para criar as tabelas:

```bash
pnpm db:push
```

Este comando irá:
1. Gerar os arquivos de migração baseado no schema
2. Executar as migrações no banco de dados
3. Criar todas as tabelas necessárias

## Passo 6: Iniciar o Servidor de Desenvolvimento

Agora você pode iniciar o servidor de desenvolvimento que executará tanto o frontend quanto o backend:

```bash
pnpm dev
```

O sistema iniciará automaticamente:

- **Frontend**: http://localhost:5173 (ou a próxima porta disponível)
- **Backend API**: http://localhost:3000/api

Você verá uma mensagem no terminal indicando que o servidor está rodando. Abra seu navegador e acesse a URL fornecida.

## Passo 7: Fazer Login

Ao acessar a aplicação pela primeira vez, você será redirecionado para a página de login. O SILVESS utiliza autenticação via **Manus OAuth**, que é segura e moderna.

**Para desenvolvimento local**, você pode:

1. Clique em **"Entrar com Manus"** para autenticar com sua conta
2. Após o login bem-sucedido, você será redirecionado para o dashboard

Se você não tem uma conta Manus, crie uma em [https://manus.im](https://manus.im).

## Estrutura de Pastas

Entenda a organização do projeto:

```
silvess/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Páginas da aplicação
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── lib/           # Utilitários e configurações
│   │   └── App.tsx        # Componente raiz
│   └── public/            # Arquivos estáticos
├── server/                 # Backend Express/tRPC
│   ├── routers.ts         # Definição das rotas tRPC
│   ├── db.ts              # Funções de banco de dados
│   └── _core/             # Configurações internas
├── drizzle/               # Schema e migrações do banco
│   ├── schema.ts          # Definição das tabelas
│   └── migrations/        # Arquivos de migração
├── shared/                # Código compartilhado
├── .env.local             # Variáveis de ambiente (não comitar)
├── package.json           # Dependências do projeto
└── README.md              # Documentação principal
```

## Funcionalidades Principais

Após fazer login, você terá acesso às seguintes funcionalidades:

### Dashboard
Visão geral do sistema com estatísticas principais, acesso rápido a todas as funcionalidades e dicas para começar.

### Ingredientes
Gerencie todos os ingredientes utilizados no restaurante. Você pode:
- Adicionar novos ingredientes com custo unitário
- Visualizar estoque atual e mínimo
- Editar informações de ingredientes
- Deletar ingredientes não utilizados

### Fichas Técnicas (Em Desenvolvimento)
Crie e gerencie receitas com cálculo automático de custos:
- Defina ingredientes e quantidades
- O sistema calcula o custo total automaticamente
- Calcule a margem de lucro
- Defina preço de venda

### Inventário (Em Desenvolvimento)
Realize contagens físicas de estoque:
- Gere inventários mensais automaticamente
- Registre quantidades físicas
- O sistema calcula divergências
- Ajuste estoque com um clique

### Cardápio Digital (Em Desenvolvimento)
Crie cardápios digitais com QR codes:
- Crie cardápios personalizados
- Gere QR codes únicos por mesa
- Clientes acessam via smartphone
- Atualize disponibilidade em tempo real

## Troubleshooting

### Erro: "Cannot find module 'mysql2'"

Certifique-se de que todas as dependências foram instaladas:

```bash
pnpm install
```

### Erro: "Database connection failed"

Verifique se:
1. MySQL está rodando
2. A variável `DATABASE_URL` está correta no `.env.local`
3. As credenciais de acesso estão corretas

### Porta já está em uso

Se a porta 3000 ou 5173 já está em uso, você pode especificar uma porta diferente:

```bash
PORT=3001 pnpm dev
```

### Problemas com autenticação

Se você tiver problemas ao fazer login:
1. Limpe o cache do navegador (Ctrl+Shift+Delete)
2. Tente em modo anônimo/incógnito
3. Verifique se as variáveis de OAuth estão corretas

## Desenvolvimento

### Adicionar uma Nova Página

1. Crie um novo arquivo em `client/src/pages/NovaPage.tsx`
2. Adicione a rota em `client/src/App.tsx`
3. Implemente a página usando componentes do shadcn/ui

### Adicionar uma Nova Funcionalidade no Backend

1. Defina as tabelas em `drizzle/schema.ts`
2. Execute `pnpm db:push` para criar as migrações
3. Adicione funções de banco de dados em `server/db.ts`
4. Crie procedimentos tRPC em `server/routers.ts`

### Estilo e Design

O projeto utiliza **Tailwind CSS** para estilização. Todos os componentes de UI vêm do **shadcn/ui**, que oferece componentes acessíveis e customizáveis.

## Implantação em Produção

Para implantar o SILVESS em produção:

1. Configure um banco de dados MySQL em produção
2. Defina as variáveis de ambiente corretas
3. Execute `pnpm build` para compilar o projeto
4. Implante usando serviços como Render, Vercel ou Heroku

## Suporte e Documentação

Para mais informações:

- **Documentação do Projeto**: Consulte o arquivo `README.md`
- **Documentação da API**: Acesse `/api/docs` quando o servidor estiver rodando
- **Problemas e Issues**: Abra uma issue no repositório GitHub

## Próximos Passos

Após instalar e executar o SILVESS localmente:

1. Explore o dashboard e familiarize-se com a interface
2. Cadastre alguns ingredientes para testar
3. Crie fichas técnicas de seus pratos
4. Configure seus cardápios digitais
5. Realize um inventário teste

## Conclusão

Parabéns! Você agora tem o SILVESS rodando localmente em sua máquina. O sistema está pronto para ser utilizado no seu restaurante. Se tiver dúvidas ou encontrar problemas, consulte a documentação ou abra uma issue no repositório.

**Bom uso do SILVESS!** 🍽️
