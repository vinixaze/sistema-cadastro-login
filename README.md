# Sistema de Cadastro e Login

Aplicação completa de cadastro e autenticação com Quarkus e Angular.

## 🚀 Tecnologias

### Backend
- Java 17
- Quarkus 3.30.2
- PostgreSQL
- Hibernate ORM Panache

### Frontend
- Angular 21
- Angular Material
- TypeScript

## 🔧 Executar o Projeto

### 1. Backend
```bash
cd backend

# Iniciar PostgreSQL
docker run --name postgres-userdb \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=userdb \
  -p 5432:5432 \
  -d postgres

# Executar aplicação
./mvnw quarkus:dev
```

Backend: http://localhost:8080

### 2. Frontend
```bash
cd frontend

# Instalar dependências
npm install

# Executar aplicação
ng serve
```

Frontend: http://localhost:4200

## 📁 Estrutura
```
sistema-cadastro-login/
├── backend/          # API REST com Quarkus
└── frontend/         # Interface com Angular
```

## 🔒 Requisitos de Senha

- Mínimo 8 caracteres
- Letra maiúscula
- Letra minúscula
- Número
- Caractere especial (!@#$%^&*)
