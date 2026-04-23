# Prelegal

A platform for drafting common legal agreements.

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

## Templates

Legal agreement templates are sourced from [CommonPaper](https://github.com/CommonPaper) and licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See `templates/LICENSE.txt` for details.
