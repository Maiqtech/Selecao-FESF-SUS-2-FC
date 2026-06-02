# Seleção FESF-SUS – 2 F.C

**Docker + docker-compose + OAuth2 (Bearer Token)**

Aplicação fullstack containerizada com Docker. Inclui PostgreSQL como banco de dados e autenticação OAuth2 com Bearer Token via FastAPI + python-jose.

---

## Estrutura

```
.
├── backend/            # FastAPI + SQLAlchemy + OAuth2
│   └── Dockerfile
├── frontend/           # Next.js 14
│   └── Dockerfile
└── docker-compose.yml  # Orquestra backend, frontend e PostgreSQL
```

---

## Rodar com Docker

### Pré-requisito
- Docker Desktop instalado e rodando

### Subir tudo de uma vez

```bash
docker-compose up --build
```

| Serviço | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8000 |
| Swagger (docs) | http://localhost:8000/docs |
| PostgreSQL | localhost:5432 |

### Parar

```bash
docker-compose down
# Para remover volumes (banco de dados):
docker-compose down -v
```

---

## OAuth2 — Fluxo de Autenticação

A API implementa OAuth2 Password Flow com Bearer Token:

1. **Registro:** `POST /auth/register` com `{ username, password }`
2. **Login:** `POST /auth/login` com form-data `username` + `password` → retorna `access_token`
3. **Uso:** Header `Authorization: Bearer <token>` em todas as rotas protegidas

Token JWT expira em 30 minutos. Gerido por `python-jose` e `passlib[bcrypt]`.

---

## Variáveis de Ambiente (docker-compose.yml)

| Variável | Valor |
|----------|-------|
| DATABASE_URL | postgresql://fesf:fesf123@db:5432/fesfdb |
| SECRET_KEY | fesf-sus-secret-change-in-production |
| NEXT_PUBLIC_API_URL | http://localhost:8000 |

---

## Endpoints da API

| Método | Rota | Descrição | Auth |
|--------|------|-----------|------|
| POST | /auth/register | Criar conta | Não |
| POST | /auth/login | Login (retorna JWT) | Não |
| GET | /tasks/ | Listar tasks | Sim |
| POST | /tasks/ | Criar task | Sim |
| PUT | /tasks/{id} | Atualizar task | Sim |
| DELETE | /tasks/{id} | Deletar task | Sim |

---

*Processo Seletivo FESF-SUS — Antonio Maia*
