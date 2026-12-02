# RACE + MAGL - Vejledning: Database modellering - 02-12-2026

<link rel="stylesheet" href="https://instructure-uploads-eu.s3.eu-west-1.amazonaws.com/account_109130000000000001/attachments/668126/Loree-2.0-canvas%20%25281%2529.css">

## Dagens fokus

Vejledning i semesterprojektet. Vi starter med fem nedslag i jeres repositories: pull requests og reviews, issues og board, ejerskab, merge conflicts og walking skeleton.

Dagens tema er database modellering, og I afleverer jeres **opdaterede ER-diagram** i dag. Hver gruppe viser deres datamodel for RACE ved bordet, cirka fem minutter. Åbn jeres projekt i Supabase under **Database → Schema Visualizer**, eller medbring en tegning. Jeres model er godkendt, når I kan vise:

- primary keys og foreign keys, og jeres relationer: 1:N, og N:M via en join-tabel
- at den samme data ikke står to steder (3NF)
- hvem der ejer en række, og hvor rollen står (`user_id`, rolle og `ON DELETE`)
- hvilke tabeller brugerne deler, så de ser eller påvirker hinandens data
- at hver af jer kan pege på sine egne tabeller: hvilken user story de løser, og hvorfor de ser sådan ud

Det sidste punkt er også punkt 2 i jeres feature-log til eksamen. Det, vi finder, laver I til issues.

Til sidst kort om **Row Level Security (RLS)**, med udgangspunkt i chatbotten fra step 17. RLS er authorization i databasen: databasen tjekker for hver række, om brugeren må se eller ændre den. Reglen hedder en policy. Jeres backend taler direkte med Postgres, men Supabase åbner også et REST-API til alle tabeller i `public`. Det sker af sig selv, og anon key til det ligger i jeres frontend. Er RLS slået fra, kan alle med den key læse og ændre jeres tabeller uden om jeres backend. Slå RLS til på alle tabeller i `public`. Jeres data går gennem Express, så I behøver ingen policies. Login med `supabase.auth` fra frontenden virker som før. Vil I lukke helt, kan I slå Data API (REST-API'et) fra i Supabase. Bagerst i slides er der eksempler på policies på chatbottens tabeller, hvis I en dag lader frontenden hente direkte. Læs mere i Supabases guide til [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security).

---

## Materialer

### Præsentationer

- [Vejledning · Datamodel, RLS og fem nedslag i jeres repositories](https://cederdorff.com/wu-e26a/vejledning-projekt/)

---

<details>
<summary>Canvas-metadata</summary>

```yaml
canvas_course_id: 32059
canvas_module_id: 178097
canvas_module_position: 74
canvas_module_published: true
canvas_module_item_id: 1088513
canvas_module_item_position: 1
canvas_page_id: 212121
canvas_page_slug: "race-+-magl-vejledning-database-modellering-02-12-2026"
canvas_page_title: "RACE + MAGL - Vejledning: Database modellering - 02-12-2026"
canvas_page_published: true
canvas_updated_at: "2026-12-02T07:32:06Z"
canvas_source_url: "https://eaaa.instructure.com/courses/32059/modules/items/1088513"
local_status: mirrored
```

</details>
