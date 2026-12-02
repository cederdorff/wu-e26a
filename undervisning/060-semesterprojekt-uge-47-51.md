# ➡️ Semesterprojekt (Uge 47-51)

<link rel="stylesheet" href="https://instructure-uploads-eu.s3.eu-west-1.amazonaws.com/account_109130000000000001/attachments/668126/Loree-2.0-canvas%20%25281%2529.css">

## Semesterprojektet: Byg et læringsspil i grupper

I semestrets sidste måned skal I i grupper på 3-4 bygge et **læringsspil**: en web app, der lærer spilleren noget, I selv har lært i løbet af semestret. Det kan fx være Git branching, SQL, HTTP-statuskoder, async JavaScript eller noget helt femte fra pensum. I vælger selv emnet, og I bestemmer selv, hvordan spillet skal fungere.

I bygger altså til en målgruppe, som er jer selv, jeres medstuderende og næste årgang. (*Psst: Nem adgang til testbrugere!*)

Med “spil” mener vi ikke en 60fps 3D-modelleret verden bygget i Unity, men en fullstack web app med brugere, roller, delt data og en datamodel, der er mere interessant end chatbottens. Brugerne skal kunne se og påvirke hinandens data: konkurrere på et leaderboard, spille på hold, oprette udfordringer til hinanden osv.

Til pitch-dagen den 18/12 får I lov at afprøve hinandens færdige spil, foruden at give en teknisk præsentation for holdet.

---

## Tech stack

- Frontend: React + React Router (framework mode med SPA output med `clientLoader` / `clientAction`)
- Backend: Node.js + Express (REST API)
- Database og auth: PostgreSQL via Supabase
- Styling: Vanilla CSS, Tailwind eller et UI-bibliotek, hvis I foretrækker det
- Tests: Manuelle tests og Playwright e2e tests
- Deployment: Netlify (frontend) og Render (backend) — eller noget lignende
- Valgfrit: Integration af et LLM API, hvis det giver mening i jeres spil, fx til hints eller forklaringer af forkerte svar
- Dev-værktøjer: Git + GitHub (issues, branches, PRs, projects), ESLint/Prettier, browser developer tools

---

## Emnet: frit inden for semestrets pensum

I vælger selv et emne, I synes er interessant, og som I har arbejdet med i løbet af semestret. Emnet skal være noget, man kan *øve sig i* og blive bedre til, ikke bare noget, man kan læse om.

Spillet skal have **mindst én spilmekanik**, som ikke er multiple choice: fx opgaver på tid, rækkefølge (drag-and-drop), fritekst-svar der valideres, levels der låses op, hold mod hold, daglige udfordringer eller spillerskabt indhold.

---

## Tekniske krav

Uanset emne og koncept skal jeres løsning opfylde følgende:

1.  **Brugere og roller**: login via Supabase Auth og mindst **to roller eller adgangsniveauer**, fx spiller og forfatter, medlem og holdleder, eller spiller og admin. Rollerne skal håndhæves i backend (Express og/eller Row Level Security), ikke kun ved at skjule knapper i UI’et.
2.  **Delt data**: mindst én feature, hvor brugerne ser eller påvirker hinandens data.
3.  **Forretningslogik i backend**: point, validering af svar og andre spilleregler afgøres i backend. Hvis klienten selv kan sende sin score til serveren, kan spillerne også snyde.
4.  **Fejlhåndtering**: inputvalidering og fejlhåndtering både i frontend og backend.
5.  **Tests**: End-to-end tests af appens centrale flows.
6.  **Versionsstyring og samarbejde**: user stories som GitHub issues på et kanban board, én branch pr. feature og pull requests med review fra et andet gruppemedlem, før der merges.
7.  **Drift**: løsningen er deployet og kan tilgås af andre, med testbrugere, vi kan logge ind med.

---

## Ejerskab af features

Hvert gruppemedlem har ansvaret for mindst én feature, der går gennem **alle lag** af applikationen: tabel → Express route med validering → loader/action → UI → test → deployet. I hjælper selvfølgelig hinanden, og I reviewer hinandens pull requests, så alle kender hele løsningen. Men hver af jer skal kunne pege på en del af koden og sige: *den har jeg modelleret, bygget og sat i drift*.

Så har I noget oplagt at tage udgangspunkt i til eksamen (se nedenfor).

---

## Design

Bring meget gerne jeres multimediedesigner-værktøjskasse i brug, men fald ikke for dybt i hullet. Grafisk design er ikke et læringsmål på uddannelsen, så brug ikke for meget tid på det. Lav low-fi wireframes af de vigtigste skærme og brug tid på informationsarkitekturen: hvilke sider er der, hvordan navigerer man mellem dem, og hvilke routes og dataflow resulterer det i?

---

## Projektkontrakt

Tirsdag den 17/11 afleverer hver gruppe en projektkontrakt på én side, som vi godkender ved vejledningen samme dag:

- **Emne og koncept**: hvad lærer spilleren, og hvordan?
- **Spilmekanik**: hvordan fungerer spillet?
- **Roller**: hvilke roller er der, og hvad må de hver især?
- **User stories**: minimum 10, MoSCoW-prioriteret som must / should / could
- **Første udkast til datamodel**: en ER-skitse, og hvilke 3+ mønstre I bruger
- **Ejerskab**: hvem ejer hvilken feature?

---

## Tidsplan og afleveringer

| Dato | Hvad | Aflevering |
| --- | --- | --- |
| 13/11 | **Kickoff**: emnevalg og gruppedannelse |  |
| 16/11 | **Vejledning:** projektidé og koncept skærpes. Begynd på at skitse funktionalitet, user stories, wireframes, mockups, osv.  |  |
| 17/11 | **Vejledning**: fra wireframes til GitHub issues | Projektkontrakt + link til kanban board |
| 25/11 | **Vejledning**: systemarkitektur og routes | Arkitekturdiagram + route-struktur |
| 27/11 | “Walking skeleton”: login og én tabel hele vejen fra database til UI, deployet | Link til den deployede løsning |
| 2/12 | **Vejledning**: datamodellering | Opdateret ER-diagram |
| 8/12 | **Vejledning**: branch merging, merge-konflikter, kvalitetssikring | Plan for kvalitetssikring |
| 14/12 | Feature freeze: herefter kun fejlrettelser, tests og præsentation |  |
| 16/12 | **Vejledning**: drift, environment variables og performance |  |
| 17/12 | Aflevering | Slides til præsentationen, URL til deployet løsning, login til testbrugere |
| 18/12 | **Pitch**: vi spiller hinandens spil, derefter tekniske præsentationer |  |

---

## Kobling til eksamen

Eksamen er individuel og mundtlig. I gennemgår en del af jeres kode, som I selv vælger, og viser, hvordan I er kommet **fra krav til drift**. Den feature, I ejer i semesterprojektet, er oplagt til det.

Før derfor løbende en kort **feature-log** for jeres feature, fx i en Markdown-fil i repoet:

1.  **Krav**: hvilken user story løser den? (link til issue)
2.  **Datamodel**: hvilke tabeller og relationer, og hvorfor sådan?
3.  **Backend**: hvilke routes, hvilken validering, hvordan er adgangen sikret?
4.  **Frontend**: hvilke routes, loaders og actions, og hvordan håndteres fejl?
5.  **Kvalitetssikring**: hvilke acceptkriterier, hvilke scenarier testes manuelt og hvilke med Playwright, og hvorfor? Hvilke reviews? (links til PRs)
6.  **Drift**: hvordan kom den i produktion, og hvad lærte I af det?

Så er meget af jeres eksamensforberedelse allerede gjort, når projektet slutter 🥳

---

<details>
<summary>Canvas-metadata</summary>

```yaml
canvas_course_id: 32059
canvas_module_id: 178084
canvas_module_position: 60
canvas_module_published: true
canvas_module_item_id: 1082406
canvas_module_item_position: 1
canvas_page_id: 210309
canvas_page_slug: "projektbeskrivelse-semesterprojekt"
canvas_page_title: "Projektbeskrivelse: Semesterprojekt"
canvas_page_published: true
canvas_updated_at: "2026-11-16T09:05:09Z"
canvas_source_url: "https://eaaa.instructure.com/courses/32059/modules/items/1082406"
local_status: mirrored
```

</details>
