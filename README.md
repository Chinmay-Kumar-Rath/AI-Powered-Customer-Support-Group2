<p align="center">
  <a href="https://github.com/Chinmay-Kumar-Rath/AI-Powered-Customer-Support-Group2">
    <img src="https://img.shields.io/badge/%E2%9C%A6%20SupportPilot-6D4AFF?style=for-the-badge&logo=sparkles&logoColor=white" alt="SupportPilot logo">
  </a>
</p>

<h1 align="center">SupportPilot</h1>

<p align="center">
  AI-powered customer support with intelligent classification, multi-agent resolution, human escalation, Jira synchronization, analytics, and customer feedback.
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#features">Features</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#configuration">Configuration</a> ·
  <a href="#testing">Testing</a> ·
  <a href="#deployment">Deployment</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-milestone%204%20integration-6D4AFF?style=flat-square" alt="Project status">
  <img src="https://img.shields.io/badge/backend-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI">
  <img src="https://img.shields.io/badge/frontend-React%20%2B%20Vite-646CFF?style=flat-square&logo=react&logoColor=white" alt="React">
  <img src="https://img.shields.io/badge/database-PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/license-project%20license-8B5CF6?style=flat-square" alt="License">
</p>

---

## Overview

SupportPilot is a complete AI-powered support-ticket platform for employees, support engineers, and administrators.

A ticket can be created from the web interface or email intake, classified automatically, processed through the multi-agent workflow, resolved using the knowledge base, escalated when human review is needed, synchronized with Jira, and completed with customer feedback.

```mermaid
flowchart LR
    A[Customer ticket] --> B[Authentication]
    B --> C[Category and severity classification]
    C --> D[Multi-agent workflow]
    D --> E[Knowledge-base retrieval]
    E --> F[AI resolution]
    F --> G{Human review required?}
    G -- No --> H[Resolved or awaiting user]
    G -- Yes --> I[Engineer escalation]
    I --> J[Jira synchronization]
    H --> K[Customer feedback]
    J --> K
    K --> L[Analytics and reporting]
```

## Features

### Ticket management

- Customer registration and login
- Role-based access control
- Ticket creation and editing
- Ticket search, filtering, and pagination
- Ticket status history and activity timeline
- Engineer and team assignment
- Due dates and escalation reasons
- Customer feedback and satisfaction ratings

### AI classification

- Category classification
- Sub-category classification
- Severity classification
- Priority mapping
- Confidence tracking
- Unknown-classification handling
- Human review for low-confidence results
- Rule-based safeguards for critical incidents

### Multi-agent processing

- Ticket analysis agent
- Diagnosis agent
- Knowledge retrieval agent
- Context enrichment agent
- Resolution-generation agent
- Agent timing and confidence tracking
- Timeout and failure escalation
- Structured workflow traces for staff review

### RAG knowledge base

- Markdown knowledge-base articles
- Category-aware retrieval
- Gemini embeddings
- Pinecone vector search
- Retrieved article display
- Source references in generated answers
- Knowledge-base indexing and evaluation

### Integrations

- Jira ticket creation and synchronization
- SMTP outbound email
- IMAP inbound email intake
- Notification feed
- Webhook intake
- Safe mock and dry-run modes for development

### Staff analytics

- Escalation analytics
- Agent-performance analytics
- Customer-satisfaction analytics
- Recurring-issue analytics
- Jira synchronization metrics
- RAG retrieval metrics
- Ticket-volume and resolution metrics

## Roles and permissions

| Capability            | Customer | Engineer | Administrator |
| --------------------- | :------: | :------: | :-----------: |
| Create tickets        |   Yes   |   Yes   |      Yes      |
| View own tickets      |   Yes   |   Yes   |      Yes      |
| View assigned tickets |    No    |   Yes   |      Yes      |
| View all tickets      |    No    | Limited |      Yes      |
| Add support notes     |    No    |   Yes   |      Yes      |
| Assign engineers      |    No    |    No    |      Yes      |
| Escalate tickets      |    No    |   Yes   |      Yes      |
| Resolve tickets       |    No    |   Yes   |      Yes      |
| View analytics        |    No    | Limited |      Yes      |
| Manage integrations   |    No    |    No    |      Yes      |
| Manage users          |    No    |    No    |      Yes      |
| Manage knowledge base |    No    |    No    |      Yes      |

## Ticket lifecycle

```text
Created
  ↓
Classified
  ↓
AI processing
  ↓
Resolved automatically
       or
Escalated for human review
  ↓
Assigned to support team
  ↓
In progress
  ↓
Awaiting user
  ↓
Resolved
  ↓
Customer feedback
```

A ticket is escalated when classification fails, confidence is too low, the AI answer requires review, no suitable article is retrieved, an agent times out, or the issue is high-impact.

## Architecture

```text
SupportPilot/
├── agents/              Multi-agent orchestration
├── backend/
│   ├── app/
│   │   ├── main.py      FastAPI application
│   │   ├── models.py    Database models
│   │   ├── schemas.py   API schemas
│   │   ├── workflow.py  Escalation and lifecycle logic
│   │   ├── analytics.py Analytics calculations
│   │   ├── auth.py      Authentication and permissions
│   │   └── routers/     API route modules
│   └── tests/           Backend tests
├── data/
│   └── kb/              Runtime knowledge-base articles
├── frontend/            React and Vite application
├── integrations/        Jira, email, IMAP, and webhook services
├── ml/                  Classification and severity logic
├── rag/                 Indexing and retrieval pipeline
├── tests/               Integration and workflow tests
├── Dockerfile           Backend container image
├── docker-compose.yml   PostgreSQL and API services
├── requirements.txt     Unified Python dependencies
└── README.md            Project documentation
```

## Technology stack

| Layer          | Technology                                           |
| -------------- | ---------------------------------------------------- |
| Frontend       | React, React Router, Vite, Lucide                    |
| Backend        | FastAPI, Uvicorn, Pydantic                           |
| Database       | SQLAlchemy, PostgreSQL, SQLite for local development |
| Authentication | JWT, Argon2 password hashing                         |
| Classification | Python, scikit-learn, joblib, rule safeguards        |
| AI/RAG         | Gemini, sentence-transformers, Pinecone              |
| Integrations   | Jira REST API, SMTP, IMAP                            |
| Testing        | Pytest, HTTPX                                        |
| Containers     | Docker and Docker Compose                            |

## Requirements

- Python 3.11 or newer
- Node.js 18 or newer
- npm
- Docker Desktop for PostgreSQL, or a local PostgreSQL installation
- Optional Gemini and Pinecone credentials
- Optional Jira credentials
- Optional Gmail SMTP and IMAP credentials

## Quick start

### 1. Clone the project

```powershell
git clone https://github.com/Chinmay-Kumar-Rath/AI-Powered-Customer-Support-Group2.git
Set-Location AI-Powered-Customer-Support-Group2
```

### 2. Create the Python environment

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

### 3. Create the environment file

```powershell
Copy-Item .env.example .env
```

Open `.env` and add your own credentials.

Never commit `.env`.

### 4. Start PostgreSQL

```powershell
docker compose up -d db
```

Check the database:

```powershell
docker compose ps
```

### 5. Start the backend

From the repository root:

```powershell
python -m uvicorn app.main:app --reload --app-dir backend
```

Backend:

```text
http://localhost:8000
```

Swagger API documentation:

```text
http://localhost:8000/docs
```

### 6. Start the frontend

Open a second terminal:

```powershell
Set-Location frontend
npm ci
npm run dev
```

Frontend:

```text
http://localhost:5173
```

## Frontend production build

```powershell
Set-Location frontend
npm ci
npm run build
```

Preview the production build:

```powershell
npm run preview
```

## Configuration

The main configuration file is `.env`.

### Database

SQLite:

```text
DATABASE_URL=sqlite:///./supportpilot.db
```

PostgreSQL:

```text
DATABASE_URL=postgresql+psycopg2://supportpilot:supportpilot@localhost:5432/supportpilot
```

### Authentication

```text
AUTH_DISABLED=false
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRE_MINUTES=480
```

For deployment, always use:

```text
AUTH_DISABLED=false
```

Change all default passwords before deployment.

### AI and RAG

```text
GEMINI_API_KEY=
PINECONE_API_KEY=
PINECONE_INDEX_NAME=customer-support-kb-rag-vectors
PINECONE_NAMESPACE=customer-support-kb
PINECONE_CLOUD=aws
PINECONE_REGION=us-east-1
```

### Jira

Development mode:

```text
JIRA_MODE=mock
```

Live mode:

```text
JIRA_MODE=live
JIRA_URL=https://your-domain.atlassian.net
JIRA_EMAIL=your-jira-email
JIRA_API_TOKEN=your-jira-api-token
JIRA_PROJECT_KEY=YOUR_PROJECT_KEY
```

### Email

Safe local mode:

```text
EMAIL_MODE=dry_run
IMAP_ENABLED=false
```

SMTP mode:

```text
EMAIL_MODE=smtp
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-project-email@gmail.com
SMTP_PASSWORD=your-gmail-app-password
EMAIL_FROM=your-project-email@gmail.com
```

IMAP mode:

```text
IMAP_ENABLED=true
IMAP_HOST=imap.gmail.com
IMAP_PORT=993
IMAP_USER=your-project-email@gmail.com
IMAP_PASSWORD=your-gmail-app-password
IMAP_FOLDER=INBOX
IMAP_POLL_SECONDS=60
```

For Gmail, use a dedicated project account and an App Password.

## Knowledge base

Knowledge-base articles are stored under:

```text
data/kb/
```

Index the articles:

```powershell
python -m rag.index_kb
```

Run retrieval evaluation:

```powershell
python -m rag.eval_retrieval
```

The Markdown articles under `data/kb/` are application data and must not be deleted.

## Testing

Run the complete test suite:

```powershell
python -m pytest -q
```

The tests cover:

- Classification
- Severity and priority
- Agent orchestration
- RAG retrieval
- Ticket lifecycle
- Escalation decisions
- Recurring issues
- API contracts
- Feedback behavior

Run only workflow tests:

```powershell
python -m pytest tests/test_classification_service.py backend/tests/test_workflow.py -q
```

## Docker

Start PostgreSQL:

```powershell
docker compose up -d db
```

Build and start the API plus database:

```powershell
docker compose up --build
```

Stop services:

```powershell
docker compose down
```

Stop services and remove local database data:

```powershell
docker compose down -v
```

## Security checklist

Before deployment:

- Set `AUTH_DISABLED=false`.
- Replace `JWT_SECRET`.
- Replace administrator and engineer passwords.
- Configure production PostgreSQL.
- Keep `.env` outside Git.
- Use Gmail App Passwords instead of Gmail account passwords.
- Restrict CORS to the deployed frontend.
- Use HTTPS.
- Configure a managed database backup.
- Rotate Jira, Gemini, Pinecone, SMTP, and IMAP tokens regularly.

Never commit:

```text
.env
*.db
*.sqlite
.venv/
frontend/node_modules/
frontend/dist/
__pycache__/
.pytest_cache/
```


## Useful links

- [FastAPI documentation](https://fastapi.tiangolo.com/)
- [React documentation](https://react.dev/)
- [Vite documentation](https://vite.dev/)
- [PostgreSQL documentation](https://www.postgresql.org/docs/)
- [Docker Compose documentation](https://docs.docker.com/compose/)
- [Jira REST API documentation](https://developer.atlassian.com/cloud/jira/platform/rest/v3/)
- [Pinecone documentation](https://docs.pinecone.io/)
- [Google Gemini API documentation](https://ai.google.dev/)

## Git workflow

```powershell
git status
git switch -c milestone4-cleanup
git add -A
git commit -m "Update SupportPilot documentation and cleanup"
git push -u origin milestone4-cleanup
```

Review the pull request before merging into `main`.

## License

See [LICENSE](LICENSE).

<p align="center">
  Built for intelligent, transparent, and human-centered customer support.
</p>
