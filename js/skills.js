/* =====================================================================
   НАВЫКИ. Ведёт ассистент по данным обучения (Obsidian, заметка «Portfolio site»),
   после подтверждения Миши. Можно и руками / через update-skills.command.

   ШКАЛА СТРОГАЯ: 100% = уровень junior/middle (самостоятельно делаешь рабочие
   задачи, объясняешь решения, ревьюишь код).
     0–19 Beginner · 20–39 Basic · 40–59 Practical · 60–79 Junior level · 80–100 Junior+/Middle

   Здесь ВСЕ навыки плана 2026–2027. Ещё не начатые стоят на 0% — к ним придём.
   Чтобы обновить навык, добавь в конец его "history" пару ["ГГГГ-ММ-ДД", процент].
   Последняя пара — текущий уровень, прошлые рисуют график и «+N% за 30 дней».
     group  — lang | fw | db | tools | devops
     now    — true, если учишь прямо сейчас
     starts — месяц плана, когда начнём ("ГГГГ-ММ"); показывается, пока навык на 0%
   Формат строгий (JSON): кавычки двойные, после последнего элемента запятой нет.
   ===================================================================== */
window.SKILLS = [
  {
    "name": "Python", "group": "lang", "now": true,
    "can": {"en": "Functions, dicts and lists, writing API handlers with some help", "no": "Funksjoner, dict og lister, skriver API-handlere med litt hjelp"},
    "history": [["2026-11-19", 15], ["2026-11-21", 16], ["2026-12-09", 18]]
  },
  {
    "name": "HTTP & REST API", "group": "tools", "now": true,
    "can": {"en": "Methods, status codes (200/201/404/500), JSON, path & query params", "no": "Metoder, statuskoder (200/201/404/500), JSON, path- og query-parametere"},
    "history": [["2026-11-19", 15]]
  },
  {
    "name": "FastAPI", "group": "fw", "now": true,
    "can": {"en": "GET/POST routes, Pydantic models, in-memory storage, /docs", "no": "GET/POST-ruter, Pydantic-modeller, lagring i minnet, /docs"},
    "history": [["2026-11-19", 10]]
  },
  {
    "name": "OOP (classes & objects)", "group": "lang", "now": true,
    "can": {"en": "Classes and objects, __init__ & self, methods with return values, inheritance and super() (why Task(BaseModel) works)", "no": "Klasser og objekter, __init__ og self, metoder med returverdier, arv og super() (hvorfor Task(BaseModel) fungerer)"},
    "history": [["2026-11-20", 2], ["2026-11-21", 4], ["2026-12-09", 9]]
  },
  {
    "name": "Git & GitHub", "group": "tools", "now": false, "starts": "2026-12",
    "can": {"en": "Commits, branches, pull requests, a clean GitHub profile", "no": "Commits, brancher, pull requests, en ryddig GitHub-profil"},
    "history": [["2026-11-19", 0]]
  },
  {
    "name": "Testing (pytest / xUnit)", "group": "tools", "now": false, "starts": "2026-12",
    "can": {"en": "Unit and API tests, fixtures, tests in CI", "no": "Enhets- og API-tester, fixtures, tester i CI"},
    "history": [["2026-11-19", 0]]
  },
  {
    "name": "SQL / PostgreSQL", "group": "db", "now": false, "starts": "2027-01",
    "can": {"en": "CRUD, JOIN, relations, transactions, migrations", "no": "CRUD, JOIN, relasjoner, transaksjoner, migreringer"},
    "history": [["2026-11-19", 0]]
  },
  {
    "name": "SQLAlchemy & Alembic", "group": "db", "now": false, "starts": "2027-01",
    "can": {"en": "ORM models, sessions, database migrations in Python", "no": "ORM-modeller, sesjoner, databasemigreringer i Python"},
    "history": [["2026-11-19", 0]]
  },
  {
    "name": "Auth & security", "group": "tools", "now": false, "starts": "2027-02",
    "can": {"en": "Password hashing, JWT, 401/403, OWASP basics, secrets", "no": "Passord-hashing, JWT, 401/403, OWASP-grunnlag, hemmeligheter"},
    "history": [["2026-11-19", 0]]
  },
  {
    "name": "Linux & terminal", "group": "devops", "now": false, "starts": "2027-03",
    "can": {"en": "Shell, files and permissions, processes, SSH", "no": "Shell, filer og rettigheter, prosesser, SSH"},
    "history": [["2026-11-19", 0]]
  },
  {
    "name": "Docker", "group": "devops", "now": false, "starts": "2027-03",
    "can": {"en": "Dockerfile, docker compose (API + PostgreSQL)", "no": "Dockerfile, docker compose (API + PostgreSQL)"},
    "history": [["2026-11-19", 0]]
  },
  {
    "name": "CI/CD (GitHub Actions)", "group": "devops", "now": false, "starts": "2027-03",
    "can": {"en": "Automatic tests and deploy on every push", "no": "Automatiske tester og utrulling ved hver push"},
    "history": [["2026-11-19", 0]]
  },
  {
    "name": "JavaScript", "group": "lang", "now": false, "starts": "2027-04",
    "can": {"en": "Language basics, DOM, fetch & async, CORS", "no": "Språkgrunnlag, DOM, fetch og async, CORS"},
    "history": [["2026-11-19", 0]]
  },
  {
    "name": "TypeScript", "group": "lang", "now": false, "starts": "2027-04",
    "can": {"en": "Types, interfaces, typed API calls", "no": "Typer, grensesnitt, typede API-kall"},
    "history": [["2026-11-19", 0]]
  },
  {
    "name": "React", "group": "fw", "now": false, "starts": "2027-05",
    "can": {"en": "Components, state, forms, talking to my own API", "no": "Komponenter, state, skjemaer, kobling mot mitt eget API"},
    "history": [["2026-11-19", 0]]
  },
  {
    "name": "C#", "group": "lang", "now": false, "starts": "2027-06",
    "can": {"en": "Types, classes, collections, LINQ, async/await, .NET CLI", "no": "Typer, klasser, samlinger, LINQ, async/await, .NET CLI"},
    "history": [["2026-11-19", 0]]
  },
  {
    "name": "ASP.NET Core", "group": "fw", "now": false, "starts": "2027-07",
    "can": {"en": "Web API, dependency injection, validation, Identity/JWT", "no": "Web API, dependency injection, validering, Identity/JWT"},
    "history": [["2026-11-19", 0]]
  },
  {
    "name": "Entity Framework Core", "group": "db", "now": false, "starts": "2027-07",
    "can": {"en": "DbContext, migrations, relations, PostgreSQL", "no": "DbContext, migreringer, relasjoner, PostgreSQL"},
    "history": [["2026-11-19", 0]]
  },
  {
    "name": "Architecture & API design", "group": "tools", "now": false, "starts": "2027-09",
    "can": {"en": "Layers, clean architecture, SOLID, pagination, versioning, code review", "no": "Lag, clean architecture, SOLID, paginering, versjonering, kodegjennomgang"},
    "history": [["2026-11-19", 0]]
  },
  {
    "name": "Redis & background jobs", "group": "db", "now": false, "starts": "2027-10",
    "can": {"en": "Caching, queues, background tasks", "no": "Mellomlagring, køer, bakgrunnsjobber"},
    "history": [["2026-11-19", 0]]
  },
  {
    "name": "Cloud (Azure)", "group": "devops", "now": false, "starts": "2027-10",
    "can": {"en": "Deploying and running apps in the cloud, logs and monitoring", "no": "Utrulling og drift i skyen, logger og overvåking"},
    "history": [["2026-11-19", 0]]
  },
  {
    "name": "System design", "group": "tools", "now": false, "starts": "2027-10",
    "can": {"en": "Designing a service: scaling, caching, trade-offs", "no": "Designe en tjeneste: skalering, cache, avveininger"},
    "history": [["2026-11-19", 0]]
  }
];
