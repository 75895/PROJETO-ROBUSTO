# SILVESS - Guia Completo de Execução Local

## 🎯 Visão Geral

O **SILVESS** é um sistema profissional de gestão de restaurantes desenvolvido com tecnologia moderna. Este guia fornece instruções passo a passo para executar o projeto localmente em seu computador.

---

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

| Software | Versão Mínima | Download |
|----------|---------------|----------|
| **Node.js** | 18.0.0+ | https://nodejs.org |
| **Git** | 2.0.0+ | https://git-scm.com |
| **MySQL** | 8.0.0+ | https://www.mysql.com |
| **npm ou pnpm** | 8.0.0+ | Incluído com Node.js |

### Verificar Instalação

Abra o terminal e execute:

```bash
node --version
npm --version
git --version
mysql --version
```

---

## 🚀 Passo a Passo de Instalação

### 1️⃣ Clonar o Repositório

```bash
git clone https://github.com/seu-usuario/silvess.git
cd silvess
```

### 2️⃣ Instalar Dependências

```bash
npm install
# ou
pnpm install
```

### 3️⃣ Configurar Banco de Dados MySQL

#### Opção A: MySQL Local

```bash
# Conectar ao MySQL
mysql -u root -p

# Criar banco de dados
CREATE DATABASE silvess_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'silvess_user'@'localhost' IDENTIFIED BY 'sua_senha_segura';
GRANT ALL PRIVILEGES ON silvess_db.* TO 'silvess_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

#### Opção B: Docker (Recomendado)

```bash
docker run --name silvess-mysql \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=silvess_db \
  -e MYSQL_USER=silvess_user \
  -e MYSQL_PASSWORD=sua_senha_segura \
  -p 3306:3306 \
  -d mysql:8.0
```

### 4️⃣ Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
# Banco de Dados
DATABASE_URL="mysql://silvess_user:sua_senha_segura@localhost:3306/silvess_db"

# Autenticação
JWT_SECRET="sua_chave_secreta_muito_segura_aqui"

# Manus OAuth (Obtenha em https://manus.im)
VITE_APP_ID="seu_app_id"
OAUTH_SERVER_URL="https://api.manus.im"
VITE_OAUTH_PORTAL_URL="https://oauth.manus.im"

# Aplicação
VITE_APP_TITLE="SILVESS"
VITE_APP_LOGO="/silvess_logo.png"

# Proprietário
OWNER_NAME="Seu Nome"
OWNER_OPEN_ID="seu_open_id"
```

### 5️⃣ Executar Migrações do Banco de Dados

```bash
pnpm db:push
```

Este comando criará todas as tabelas necessárias no banco de dados.

### 6️⃣ Iniciar o Servidor de Desenvolvimento

```bash
pnpm dev
```

O servidor iniciará em `http://localhost:3000`

### 7️⃣ Acessar a Aplicação

Abra seu navegador e acesse:

```
http://localhost:3000
```

---

## 🔐 Autenticação e Login

### Primeira Vez

1. Clique em **"Começar Agora"** na página inicial
2. Você será redirecionado para o login Manus OAuth
3. Faça login com sua conta Manus
4. Será criado automaticamente um usuário no sistema

### Credenciais de Teste

Se estiver usando a plataforma Manus:
- **Email**: seu_email@example.com
- **Senha**: Fornecida pelo Manus

---

## 📊 Estrutura de Dados

### Códigos de Produtos

| Tipo | Código | Exemplo | Validação |
|------|--------|---------|-----------|
| **Insumos** | 1001+ | 1001 (Sal), 1002 (Óleo) | MAIÚSCULA obrigatória |
| **Produtos** | 2001+ | 2001 (Bife), 2002 (Cerveja) | Sem restrição |

### Tabelas Principais

- **users**: Usuários do sistema
- **insumos**: Ingredientes (1001+)
- **produtos**: Pratos e bebidas (2001+)
- **fichas_tecnicas**: Receitas com gramatura
- **mesas**: Mesas do restaurante
- **comandas**: Pedidos abertos
- **vendas**: Histórico de vendas

---

## 🎯 Funcionalidades Principais

### 1. PDV (Ponto de Venda)

**Acesso**: Dashboard → PDV - Ponto de Venda

**Fluxo**:
1. Clique em **"Abrir Nova Mesa"**
2. Digite o número da mesa (ex: 1, 2, 3)
3. Informe o número de pessoas
4. Clique em **"Abrir Mesa"**
5. Selecione produtos para adicionar à comanda
6. Ajuste quantidades conforme necessário
7. Aplique desconto se necessário
8. Selecione forma de pagamento
9. Clique em **"Fechar e Gerar NFe"**

### 2. Gestão de Insumos

**Acesso**: Dashboard → Insumos (1001+)

**Regras**:
- Código deve começar com **1001**
- Nome deve estar em **MAIÚSCULA**
- Informar custo unitário
- Unidade de medida (kg, L, unidade, etc.)

### 3. Gestão de Produtos

**Acesso**: Dashboard → Produtos (2001+)

**Informações**:
- Código deve começar com **2001**
- Nome do prato/bebida
- Categoria (Prato Principal, Bebida, Sobremesa, etc.)
- Preço de venda

### 4. Fichas Técnicas

**Acesso**: Dashboard → Fichas Técnicas

**Importante**: 
- Definir **gramatura precisa** de cada prato
- Selecionar insumos utilizados
- Sistema calcula custo automaticamente
- Visualização clara da gramatura para consulta

### 5. Mesas

**Acesso**: Dashboard → Mesas

**Configuração**:
- Número da mesa
- Capacidade (quantidade de pessoas)
- Localização (salão, varanda, etc.)

---

## 🐛 Troubleshooting

### Erro: "Conexão com banco de dados recusada"

```bash
# Verificar se MySQL está rodando
mysql -u root -p

# Se estiver usando Docker
docker ps | grep silvess-mysql
```

### Erro: "PORT 3000 já está em uso"

```bash
# Usar porta diferente
PORT=3001 pnpm dev

# Ou matar processo na porta 3000
lsof -i :3000
kill -9 <PID>
```

### Erro: "Variáveis de ambiente não encontradas"

```bash
# Verificar se .env.local existe
ls -la .env.local

# Se não existir, criar conforme instruções acima
```

### Erro: "Tabelas não criadas"

```bash
# Executar migrações novamente
pnpm db:push

# Verificar banco de dados
mysql -u silvess_user -p silvess_db
SHOW TABLES;
```

---

## 📱 Acessar de Outro Computador

### Na Mesma Rede Local

1. Obtenha o IP do seu computador:
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig
   ```

2. No outro computador, acesse:
   ```
   http://seu_ip:3000
   ```

### Na Internet (Ngrok)

```bash
# Instalar ngrok
npm install -g ngrok

# Expor porta 3000
ngrok http 3000

# Usar URL fornecida pelo ngrok
```

---

## 🔧 Comandos Úteis

```bash
# Iniciar servidor de desenvolvimento
pnpm dev

# Build para produção
pnpm build

# Executar testes
pnpm test

# Verificar tipos TypeScript
pnpm type-check

# Limpar cache
pnpm clean

# Resetar banco de dados
pnpm db:reset

# Visualizar banco de dados
pnpm db:studio
```

---

## 📞 Suporte

Se encontrar problemas:

1. Verifique a seção **Troubleshooting** acima
2. Consulte a documentação do projeto
3. Verifique os logs no terminal
4. Abra uma issue no repositório

---

## 🎓 Próximos Passos

Após a instalação bem-sucedida:

1. **Configure suas mesas** em Mesas
2. **Cadastre insumos** em Insumos (1001+)
3. **Crie produtos** em Produtos (2001+)
4. **Configure fichas técnicas** com gramatura precisa
5. **Use o PDV** para fazer vendas
6. **Acompanhe relatórios** para análise

---

## 📄 Licença

SILVESS © 2025. Todos os direitos reservados.

---

**Versão**: 3.0  
**Última Atualização**: Novembro 2025  
**Desenvolvido por**: Manus AI
