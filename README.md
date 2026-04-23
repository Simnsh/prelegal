# Prelegal

A platform for drafting common legal agreements. Prelegal makes it easy for non-lawyers to create professional, legally-sound documents by filling in a simple form — no legal expertise required.

Currently supports the **Mutual NDA Creator**: enter details about both parties and the agreement terms, see the completed document update live, then download it as a PDF ready for signing.

All agreements are based on [CommonPaper](https://commonpaper.com) open standards, drafted by committees of 40+ attorneys and free to use under CC BY 4.0.

## Project Structure

```
prelegal/
├── frontend/        # Next.js web application
├── templates/       # CommonPaper legal document templates (CC BY 4.0)
└── catalog.json     # Index of all templates with name, description, and filename
```

## Running the App

```bash
cd frontend
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Templates

| Agreement | Description |
|---|---|
| Mutual NDA | Mutual Non-Disclosure Agreement between two parties |
| Cloud Service Agreement | For selling and buying cloud software / SaaS |
| Software License Agreement | For licensing software to customers |
| Professional Services Agreement | For SOW-based consulting engagements |
| Design Partner Agreement | For early-stage product partnerships |
| Pilot Agreement | For short-term trials before a full commercial contract |
| Partnership Agreement | For formalising business partnerships |
| Service Level Agreement | Uptime commitments, used alongside the CSA |
| Data Processing Agreement | GDPR-compliant data processing terms |
| Business Associate Agreement | HIPAA-compliant terms for covered entities |
| AI Addendum | Supplemental terms governing AI features and services |

Templates are sourced from [CommonPaper](https://github.com/CommonPaper) and licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See `templates/LICENSE.txt` for details.
