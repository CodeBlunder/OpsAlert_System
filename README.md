# DevOps Alert Automation with n8n

A simple mini project that receives cloud alerts through a webhook, analyzes them using Gemini AI, stores the alert data, and sends critical alerts by email.

## Features
- Receives alert data from a webhook
- Uses Gemini AI to suggest likely cause and first action
- Stores alerts in the database
- Sends email for critical alerts
- Built using n8n and Docker

## Tech Stack
- n8n
- Docker
- Gemini AI
- Gmail
- PostgreSQL / Supabase

## Workflow
1. Webhook receives an alert
2. n8n formats the alert data
3. Gemini AI analyzes the alert
4. Critical alerts are sent by email
5. All alerts are stored in the database

## Run Locally
```bash
git clone <your-repo-url>
cd devops-alert-system
cp .env.example .env
# add your credentials in .env

docker compose up -d
```

Open n8n at:

`http://localhost:5678`

## Environment Variables
Add these values in your `.env` file:
- Gemini API key
- Gmail credentials
- Database connection URL
- n8n basic auth username and password
- n8n encryption key

## Project Structure
```text
devops-alert-system/
├─ docker-compose.yml
├─ .env.example
├─ .gitignore
├─ README.md
├─ sample-data/
└─ docs/
```

## Security
- Do not push `.env` to GitHub
- Do not upload API keys or credentials
- Only commit `.env.example`
- Recreate credentials locally in n8n

## Test Data
Use sample alert JSON to test the webhook and email flow.

## Use Case
This project helps simulate a small on-call alerting system for DevOps or cloud monitoring scenarios.
