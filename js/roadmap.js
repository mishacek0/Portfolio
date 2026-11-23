/* =====================================================================
   ДОРОЖНАЯ КАРТА (раздел «Путь» на сайте).
   Этим файлом управляет ассистент по данным из Obsidian (bazar):
   «Backend learning plan 2026-2027» + checkpoint + отчёты.
   Меняется только после подтверждения Миши (конец занятия / конец месяца).

     state    — done | current | paused | next
     progress — 0–100, сколько этапа закрыто (по mastery gate, не по календарю)
     weight   — входит ли этап в общий % плана 2026–2027 (true/false)
   ===================================================================== */
window.ROADMAP = {
  updated: "2026-11-21",
  goal: { en: "Junior+ backend / full-stack developer (Python & C#)", no: "Junior+ backend- / fullstack-utvikler (Python og C#)", date: "2027-12-31" },
  stages: [
    { id: "python-basics", state: "done", progress: 100, weight: false,
      when: { en: "Before Nov 2026", no: "Før nov. 2026" },
      title: { en: "Python basics", no: "Grunnleggende Python" },
      topics: ["variables & types", "if / loops", "functions", "lists & dicts"] },


    { id: "flask", state: "done", progress: 100, weight: false,
      when: { en: "Oct – Nov 2026", no: "Okt. – nov. 2026" },
      title: { en: "Flask: first web app (login & registration) → moved on to FastAPI", no: "Flask: første webapp (innlogging og registrering) → videre til FastAPI" },
      topics: ["routes", "HTML forms", "request.form", "JSON file storage"] },

    { id: "2026-11", state: "current", progress: 70, weight: true,
      when: { en: "November 2026", no: "November 2026" },
      title: { en: "HTTP, API basics, OOP & first FastAPI project", no: "HTTP, API-grunnlag, OOP og første FastAPI-prosjekt" },
      topics: ["HTTP methods", "status codes", "JSON", "path & query params", "classes & OOP", "Pydantic", "404 handling"] },

    { id: "2026-12", state: "next", progress: 0, weight: true,
      when: { en: "December 2026", no: "Desember 2026" },
      title: { en: "Python for backend, Git & first tests", no: "Python for backend, Git og første tester" },
      topics: ["functions & data flow", "modules", "dataclasses & composition", "error handling", "Git & GitHub", "pytest"] },

    { id: "2027-01", state: "next", progress: 0, weight: true,
      when: { en: "January 2027", no: "Januar 2027" },
      title: { en: "SQL, PostgreSQL & persistence", no: "SQL, PostgreSQL og lagring" },
      topics: ["SQL CRUD", "JOIN & relations", "transactions", "PostgreSQL", "SQLAlchemy", "Alembic"] },

    { id: "2027-02", state: "next", progress: 0, weight: true,
      when: { en: "February 2027", no: "Februar 2027" },
      title: { en: "Auth & backend security", no: "Autentisering og sikkerhet" },
      topics: ["password hashing", "sessions & JWT", "401 vs 403", "OWASP basics", "secrets & .env", "API tests"] },

    { id: "2027-03", state: "next", progress: 0, weight: true,
      when: { en: "March 2027", no: "Mars 2027" },
      title: { en: "Docker, Linux, CI/CD & first deploy", no: "Docker, Linux, CI/CD og første deploy" },
      topics: ["Linux & terminal", "Dockerfile", "docker compose", "GitHub Actions", "deploy"] },

    { id: "2027-04", state: "next", progress: 0, weight: true,
      when: { en: "April 2027", no: "April 2027" },
      title: { en: "JavaScript & TypeScript in the browser", no: "JavaScript og TypeScript i nettleseren" },
      topics: ["JS basics", "DOM", "fetch / async", "CORS", "TypeScript"] },

    { id: "2027-05", state: "next", progress: 0, weight: true,
      when: { en: "May 2027 · milestone 1", no: "Mai 2027 · milepæl 1" },
      title: { en: "React + full-stack project #1 · junior-ready", no: "React + fullstack-prosjekt #1 · klar for junior" },
      topics: ["React", "FastAPI + PostgreSQL", "Docker", "deploy", "readiness review"] },

    { id: "2027-06", state: "next", progress: 0, weight: true,
      when: { en: "June 2027", no: "Juni 2027" },
      title: { en: "C# fundamentals", no: "Grunnleggende C#" },
      topics: [".NET CLI", "types & classes", "interfaces", "LINQ", "async / await"] },

    { id: "2027-07", state: "next", progress: 0, weight: true,
      when: { en: "July 2027", no: "Juli 2027" },
      title: { en: "ASP.NET Core Web API & EF Core", no: "ASP.NET Core Web API og EF Core" },
      topics: ["minimal APIs", "dependency injection", "DTOs & validation", "EF Core", "migrations"] },

    { id: "2027-08", state: "next", progress: 0, weight: true,
      when: { en: "August 2027", no: "August 2027" },
      title: { en: ".NET in practice: auth, tests, Docker", no: ".NET i praksis: auth, tester, Docker" },
      topics: ["Identity / JWT", "xUnit", "integration tests", "Docker", "logging"] },

    { id: "2027-09", state: "next", progress: 0, weight: true,
      when: { en: "September 2027", no: "September 2027" },
      title: { en: "Architecture & code quality", no: "Arkitektur og kodekvalitet" },
      topics: ["clean architecture", "SOLID", "patterns", "API design", "indexes", "code review"] },

    { id: "2027-10", state: "next", progress: 0, weight: true,
      when: { en: "October 2027", no: "Oktober 2027" },
      title: { en: "Cloud, production & system design", no: "Sky, produksjon og systemdesign" },
      topics: ["Redis cache", "queues", "observability", "Azure", "system design"] },

    { id: "2027-11", state: "next", progress: 0, weight: true,
      when: { en: "November 2027", no: "November 2027" },
      title: { en: "Full-stack project #2: .NET + React", no: "Fullstack-prosjekt #2: .NET + React" },
      topics: ["ASP.NET Core", "React + TS", "CI/CD", "cloud deploy"] },

    { id: "2027-12", state: "next", progress: 0, weight: true,
      when: { en: "December 2027 · milestone 2", no: "Desember 2027 · milepæl 2" },
      title: { en: "Job readiness · junior+ / toward middle", no: "Jobbklar · junior+ / mot middle" },
      topics: ["algorithms & data structures", "mock interviews", "CV & GitHub", "final review"] }
  ]
};
