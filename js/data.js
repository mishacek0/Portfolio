/* =====================================================================
   ВСЁ СОДЕРЖИМОЕ САЙТА — ЗДЕСЬ.
   Меняешь текст/цифру → сохраняешь → обновляешь страницу (Cmd+R).

   Тексты на двух языках пишутся так:   { en: "English", no: "Norsk" }
   Цифры, даты, ссылки — общие для обоих языков, пишутся один раз.
   ===================================================================== */
window.PORTFOLIO = {

  /* ---------- главный экран ---------- */
  name: "Misha",
  rotate: {                                    // кем стану — сменяется в заголовке (цели плана 2026–2027)
    en: ["Backend Developer", "Full-Stack Developer", "Python Developer", "C# / .NET Developer", "Software Engineer", "Middle Developer"],
    no: ["backend-utvikler", "fullstack-utvikler", "Python-utvikler", "C#/.NET-utvikler", "API-utvikler", "middle-utvikler"]
  },
  tagline: {
    en: "I build APIs with Python and FastAPI. I learn every day — the skill progress below grows as I do.",
    no: "Jeg bygger API-er med Python og FastAPI. Jeg lærer hver dag – fremgangen under oppdateres etter hvert som jeg utvikler meg."
  },
  status: { en: "open to internships", no: "åpen for praksisplass" },   // { en: "", no: "" } — плашка пропадёт
  goal: {
    text: { en: "May 2027",     no: "mai 2027" },
    note: { en: "goal: junior", no: "mål: junior" }
  },

  /* ---------- обо мне ---------- */
  photo: "",                                   // например "assets/photo.jpg"; пусто — будет буква
  about: {
    en: [
      "Placeholder: a couple of paragraphs about who you are, why backend and what you enjoy about development.",
      "Second paragraph: what you're working on now, which project you're building and what you want to achieve."
    ],
    no: [
      "Midlertidig tekst: et par avsnitt om hvem du er, hvorfor backend og hva du liker med utvikling.",
      "Andre avsnitt: hva du jobber med nå, hvilket prosjekt du bygger og hva du vil oppnå."
    ]
  },
  facts: {
    en: ["📍 Norway", "🐍 Python", "⚡ FastAPI", "🎯 junior by May 2027"],
    no: ["📍 Norge",  "🐍 Python", "⚡ FastAPI", "🎯 junior innen mai 2027"]
  },

  /* ---------- навыки: теперь в js/skills.js (или двойной клик по update-skills.command) ---------- */

  /* ---------- проекты (github / demo: пусто — кнопки не будет) ---------- */
  projects: [
    { title: "Task API", code: "GET /tasks → 200 OK", stack: ["FastAPI", "Pydantic", "SQLite"], github: "", demo: "",
      desc: { en: "REST API for tasks: create, filter, statuses.", no: "REST API for oppgaver: opprettelse, filtre, statuser." } },
    { title: { en: "Capstone: full-stack app", no: "Hovedprosjekt: fullstack-app" }, code: "React → API → PostgreSQL", stack: ["FastAPI", "PostgreSQL", "React", "Docker"], github: "", demo: "",
      desc: { en: "Planned for May 2027: auth, database, tests, CI/CD and deploy.", no: "Planlagt til mai 2027: innlogging, database, tester, CI/CD og utrulling." } },
    { title: { en: "Portfolio", no: "Portefølje" }, code: "data.js → UI", stack: ["HTML", "CSS", "JS"], github: "", demo: "",
      desc: { en: "This site: the skills update from a single file.", no: "Denne nettsiden: ferdighetene oppdateres fra én fil." } }
  ],

  /* ---------- путь обучения: теперь в js/roadmap.js (ведёт ассистент по bazar) ---------- */

  /* ---------- резюме ---------- */
  resume: {
    pdf: { en: "assets/cv-en.pdf", no: "assets/cv-no.pdf" },   // замени файлы своими резюме
    items: [
      { when: { en: "2026 — now", no: "2026 — nå" },
        title: { en: "Self-taught backend development", no: "Selvstudium i backend-utvikling" },
        where: { en: "Python · FastAPI · SQL · plan 2026–2027 (Python → C#/.NET)", no: "Python · FastAPI · SQL · plan 2026–2027 (Python → C#/.NET)" } },
      { when: "20XX — 20XX",
        title: { en: "Education / work", no: "Utdanning / jobb" },
        where: { en: "Placeholder: school or previous job", no: "Midlertidig: skole eller tidligere jobb" } }
    ],
    languages: {                                               // временно, поправь уровни
      en: ["Russian — native", "English — level?", "Norwegian — level?"],
      no: ["Russisk — morsmål", "Engelsk — nivå?", "Norsk — nivå?"]
    }
  },

  /* ---------- контакты (пусто — кнопки не будет) ---------- */
  contacts: {
    email:    "guseinov.misha0106@gmail.com",
    phone:    "",
    github:   "https://github.com/mishacek0",
    linkedin: "",
    telegram: ""
  }
};
