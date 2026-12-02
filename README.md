# Delivery-api

## Introdução

O Delivery-api é uma API REST em desenvolvimento para gerenciamento e acompanhamento de entregas de encomendas. O projeto é desenvolvido com base no curso Fullstack da Rocketseat e tem como objetivo simular o envio de pedidos de um vendedor para um cliente, com atualização do status durante o processo, como em processamento, em trânsito e entregue.

O sistema prevê dois perfis de usuário, com responsabilidades distintas:

- **Vendedor:** responsável por cadastrar entregas, associá-las aos clientes e registrar as movimentações realizadas durante o processo de entrega.
- **Cliente:** destinatário das encomendas, com acesso às próprias entregas e ao acompanhamento do andamento de cada pedido.

## Instalação

Pré-requisitos: Node.js com npm e Docker com Docker Compose.

Instale as dependências do projeto:

```bash
npm install
```

Crie o arquivo `.env` a partir do exemplo. No PowerShell:

```powershell
Copy-Item .env-example .env
```

O exemplo já contém a URL de conexão com o PostgreSQL configurado pelo Docker Compose.

## Execução

Inicie o banco de dados:

```bash
docker compose up -d
```

Na primeira execução, crie e aplique a migração inicial:

```bash
npx prisma migrate dev --name init
```

Inicie a API em modo de desenvolvimento:

```bash
npm run dev-env
```

A API é iniciada na porta `3333` por padrão.
