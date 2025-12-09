# Sistema de Cadastro e Login

Aplicação web completa para cadastro e autenticação de usuários, desenvolvida com Java Quarkus no backend e Angular no frontend.

## Descrição

Este sistema oferece funcionalidades completas de gerenciamento de usuários, incluindo cadastro com validação de dados, autenticação, busca automática de endereço por CEP e interface responsiva moderna.

## Tecnologias Utilizadas

### Backend
- Java 17
- Quarkus 3.30.2
- PostgreSQL 13+
- Hibernate ORM Panache
- Maven 3.8+
- REST API com JAX-RS

### Frontend
- Angular 21
- Angular Material
- TypeScript 5.9
- RxJS 7.8
- API ViaCEP para busca de endereços

## Funcionalidades

### Cadastro de Usuários
- Validação de nome de usuário único
- Validação de email
- Validação de senha com requisitos de segurança
- Campo para informações adicionais via Bottom Sheet
- Busca automática de endereço por CEP
- Navegação por teclado entre campos

### Sistema de Login
- Autenticação com nome de usuário e senha
- Hash de senha com SHA-256
- Feedback visual de sucesso ou erro
- Opção de recuperação de senha

### Requisitos de Senha
- Mínimo de 8 caracteres
- Pelo menos uma letra maiúscula
- Pelo menos uma letra minúscula
- Pelo menos um número
- Pelo menos um caractere especial (!@#$%^&*)

## Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

### Obrigatórios
- Java JDK 17 ou superior
- Node.js 18 ou superior
- npm 10 ou superior
- PostgreSQL 13 ou superior (via Docker ou instalação local)
- Git

### Opcionais
- Docker (recomendado para PostgreSQL)
- Maven 3.8+ (o projeto inclui Maven Wrapper)
- Angular CLI 17+ (instalado globalmente)

## Verificação de Pré-requisitos

Execute os seguintes comandos para verificar se as ferramentas estão instaladas:
```bash
java -version
node -v
npm -v
docker --version
git --version
```

## Instalação

### 1. Clonar o Repositório
```bash
git clone https://github.com/SEU_USUARIO/sistema-cadastro-login.git
cd sistema-cadastro-login
```

### 2. Configurar o Banco de Dados PostgreSQL

#### Opção A: Usando Docker (Recomendado)
```bash
docker run --name postgres-userdb \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=userdb \
  -p 5432:5432 \
  -d postgres
```

Para iniciar o container em execuções futuras:
```bash
docker start postgres-userdb
```

Para parar o container:
```bash
docker stop postgres-userdb
```

#### Opção B: PostgreSQL Local

Se você já tem PostgreSQL instalado localmente, crie o banco de dados:
```sql
CREATE DATABASE userdb;
CREATE USER postgres WITH PASSWORD 'postgres';
GRANT ALL PRIVILEGES ON DATABASE userdb TO postgres;
```

Depois, edite o arquivo `backend/src/main/resources/application.properties` se necessário para ajustar as credenciais.

### 3. Configurar e Executar o Backend
```bash
cd backend
```

#### Dar permissão de execução ao Maven Wrapper (Linux/Mac):
```bash
chmod +x mvnw
```

#### Executar a aplicação:
```bash
./mvnw quarkus:dev
```

Em sistemas Windows:
```bash
mvnw.cmd quarkus:dev
```

O backend estará disponível em: http://localhost:8080

A aplicação criará automaticamente as tabelas necessárias no banco de dados na primeira execução.

### 4. Configurar e Executar o Frontend

Abra um novo terminal e navegue até a pasta do frontend:
```bash
cd frontend
```

#### Instalar dependências:
```bash
npm install
```

#### Executar a aplicação:
```bash
ng serve
```

Ou se não tiver Angular CLI instalado globalmente:
```bash
npx ng serve
```

O frontend estará disponível em: http://localhost:4200

## Estrutura do Projeto
```
sistema-cadastro-login/
├── README.md
├── .gitignore
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/
│   │   │   │   ├── dto/
│   │   │   │   │   ├── LoginDTO.java
│   │   │   │   │   ├── LoginResponseDTO.java
│   │   │   │   │   └── UserRegistrationDTO.java
│   │   │   │   ├── entity/
│   │   │   │   │   └── User.java
│   │   │   │   ├── resource/
│   │   │   │   │   ├── CorsFilter.java
│   │   │   │   │   └── UserResource.java
│   │   │   │   └── service/
│   │   │   │       └── UserService.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   ├── pom.xml
│   ├── mvnw
│   ├── mvnw.cmd
│   └── .gitignore
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── components/
    │   │   │   ├── login/
    │   │   │   │   ├── login.component.ts
    │   │   │   │   ├── login.component.html
    │   │   │   │   └── login.component.css
    │   │   │   └── register/
    │   │   │       ├── register.component.ts
    │   │   │       ├── register.component.html
    │   │   │       └── register.component.css
    │   │   ├── models/
    │   │   │   └── user.model.ts
    │   │   ├── services/
    │   │   │   ├── user.service.ts
    │   │   │   └── cep.service.ts
    │   │   ├── app.component.ts
    │   │   ├── app.config.ts
    │   │   └── app.routes.ts
    │   ├── index.html
    │   ├── main.ts
    │   └── styles.css
    ├── angular.json
    ├── package.json
    ├── tsconfig.json
    └── .gitignore
```

## API Endpoints

### Cadastro de Usuário
```
POST /api/users/register
Content-Type: application/json
```

Payload:
```json
{
  "username": "joao",
  "password": "Senha@123",
  "email": "joao@email.com",
  "additionalInfo": "Informações adicionais",
  "cep": "50740030",
  "street": "Rua Exemplo",
  "neighborhood": "Bairro Exemplo",
  "city": "Recife",
  "state": "PE"
}
```

Resposta de sucesso (201):
```json
{
  "message": "User registered successfully"
}
```

Resposta de erro - Usuário já existe (400):
```json
{
  "error": "Username already exists"
}
```

### Login de Usuário
```
POST /api/users/login
Content-Type: application/json
```

Payload:
```json
{
  "username": "joao",
  "password": "Senha@123"
}
```

Resposta de sucesso (200):
```json
{
  "success": true,
  "message": "Login successful"
}
```

Resposta de erro (401):
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

## Configurações

### Backend

As configurações do backend estão em `backend/src/main/resources/application.properties`:
```properties
quarkus.datasource.db-kind=postgresql
quarkus.datasource.username=postgres
quarkus.datasource.password=postgres
quarkus.datasource.jdbc.url=jdbc:postgresql://localhost:5432/userdb
quarkus.hibernate-orm.database.generation=update
quarkus.http.cors=true
quarkus.http.cors.origins=http://localhost:4200
quarkus.http.cors.methods=GET,POST,PUT,DELETE,OPTIONS
quarkus.http.cors.headers=accept,authorization,content-type,x-requested-with
quarkus.http.port=8080
```

### Frontend

As configurações principais do frontend estão em:
- `frontend/src/app/services/user.service.ts`: URL da API backend
- `frontend/angular.json`: Configurações do Angular

## Testes

### Testar o Backend

Com o backend rodando, você pode testar os endpoints usando curl:
```bash
curl -X POST http://localhost:8080/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "teste",
    "password": "Teste@123",
    "email": "teste@email.com"
  }'
```

### Testar o Frontend

Acesse http://localhost:4200 no navegador e:

1. Crie um novo usuário na página de cadastro
2. Preencha todos os campos obrigatórios
3. Teste a busca de CEP
4. Adicione informações extras usando o Bottom Sheet
5. Faça login com o usuário criado

## Solução de Problemas

### Backend não inicia

Problema: Erro de conexão com o banco de dados

Solução: Verifique se o PostgreSQL está rodando:
```bash
docker ps
```

Se não estiver, inicie:
```bash
docker start postgres-userdb
```

### Frontend com erro de CORS

Problema: Requisições bloqueadas por política CORS

Solução: Certifique-se de que o backend está rodando na porta 8080 e que as configurações de CORS estão corretas no `application.properties`.

### Erro ao buscar CEP

Problema: CEP não encontrado ou timeout

Solução: A API ViaCEP pode estar temporariamente indisponível. Verifique sua conexão com a internet e tente novamente. A API é externa e gratuita, podendo ter instabilidades ocasionais.

### Porta já em uso

Problema: Backend ou frontend não iniciam porque a porta já está em uso

Solução Backend (porta 8080):

Encontre e pare o processo:
```bash
lsof -i :8080
kill -9 PID
```

Solução Frontend (porta 4200):
```bash
lsof -i :4200
kill -9 PID
```

Ou inicie em outra porta:
```bash
ng serve --port 4201
```

### Permissão negada no Docker

Problema: Permission denied ao executar comandos Docker

Solução:
```bash
sudo usermod -aG docker $USER
newgrp docker
```

Ou execute os comandos Docker com sudo:
```bash
sudo docker start postgres-userdb
```

## Build para Produção

### Backend
```bash
cd backend
./mvnw package
```

O arquivo JAR será gerado em `target/quarkus-app/`.

Para executar:
```bash
java -jar target/quarkus-app/quarkus-run.jar
```

### Frontend
```bash
cd frontend
ng build --configuration production
```

Os arquivos de produção serão gerados em `dist/frontend/`.

## Variáveis de Ambiente

### Backend

Para produção, você pode sobrescrever as configurações usando variáveis de ambiente:
```bash
export QUARKUS_DATASOURCE_JDBC_URL=jdbc:postgresql://seu-servidor:5432/userdb
export QUARKUS_DATASOURCE_USERNAME=seu_usuario
export QUARKUS_DATASOURCE_PASSWORD=sua_senha
```

### Frontend

Edite o arquivo `frontend/src/app/services/user.service.ts` e altere a URL da API:
```typescript
private apiUrl = 'http://seu-servidor:8080/api/users';
```

## Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (git checkout -b feature/MinhaFeature)
3. Commit suas mudanças (git commit -m 'Adiciona MinhaFeature')
4. Push para a branch (git push origin feature/MinhaFeature)
5. Abra um Pull Request
