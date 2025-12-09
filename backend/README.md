# Backend - Sistema de Cadastro e Login

Backend desenvolvido com Java Quarkus.

## Executar
```bash
# PostgreSQL
docker run --name postgres-userdb \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=userdb \
  -p 5432:5432 \
  -d postgres

# Aplicação
./mvnw quarkus:dev
```

Disponível em: http://localhost:8080

## Endpoints

- `POST /api/users/register` - Cadastro
- `POST /api/users/login` - Login
