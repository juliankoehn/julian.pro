# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primär: Entscheider:innen** – Gründer:innen, Geschäftsführungen, Beiräte und Tech-Leads in KMU, Scale-ups und öffentlichem Umfeld, die verstehen wollen, wer Julian ist und wie er denkt, bevor sie ihn für Ausrichtung, Architektur oder Führung ins Boot holen. Sie kommen meist über LinkedIn, eine Empfehlung oder einen Artikel.
- **Sekundär: Leser:innen** – Engineers und Tech-Leads, die über die Suche auf einen Blogartikel stoßen (Kubernetes, Go, React, Architektur, Teamführung) und bleiben, wenn der Text etwas taugt.

## Product Purpose

Persönliche Website von Julian Köhn. Sie zeigt die Person zuerst: wer er ist, was er baut, wie er denkt und was er schreibt. Freelance- bzw. Mandatsanfragen sind willkommen, aber nicht das Hauptthema; die Seite verkauft nicht laut.

Erfolg: Besucher:innen lesen, verstehen sein Profil (Geschäftsführung + Technik) und folgen ihm (LinkedIn, GitHub, RSS). Kontakt per E-Mail ist jederzeit erreichbar, wird aber nicht aufgedrängt.

_Positionierung „Person zuerst“ wurde aus dem Ziel „Lesen und folgen“ abgeleitet; die Frage selbst blieb offen. Das CTO-Profil hat Julian explizit bestätigt._

## Positioning

CTO-Profil, nicht Dienstleister: Julian ist Geschäftsführer und CTO, verantwortet Management, technische Gesamtausrichtung und Architektur – und baut trotzdem selbst (Go, TypeScript, Kubernetes). Diese Doppelrolle, Strategie im Boardroom und Umsetzung im Code, ist das, was ein reiner Berater oder reiner Engineer nicht wahrheitsgemäß behaupten kann.

Security/GRC (Policy-as-Code, deterministische Compliance, Kopexa) ist ein Schwerpunkt und aktuelles Thema, aber nicht mehr die ganze Identität der Seite.

## Operating Context

- Kopexa: Julian ist Co-Founder & CTO (GRC-Plattform, Policy-as-Code). Externer Link: https://kopexa.com
- Werdegang (About-Seite plus Angaben von Julian, 16.12.2026): seit ca. 2009 Freelancer mit unzähligen Webprojekten; 2014 Co-Founder Classy Vaper (E-Commerce, drei Märkte, Exit 2017); ab 2018 u. a. Sovereign-Cloud-Plattformen bei IONOS für ITZ Bund, KI-gestützte Content-Systeme mit Microsoft, SaaS-Skalierung; um 2019 Open-Source-Contributor (u. a. Kubernetes) und Unterstützung/Beratung zu Google Anthos; heute Co-Founder & CTO bei Kopexa, seit April 2026 Berater bei Dataport, und Co-Founder einer EHS-Plattform gemeinsam mit Vladimir Dorn (bestmed360), von Julian von Grund auf konzipiert und gebaut, laufend.
- Das eingestellte Werke-Projekt (Vorläufer der EHS-Plattform) wird auf der Seite bewusst nicht erwähnt.
- Jahrgang 1989, seit über 15 Jahren im Web; Ehemann, Vater von zwei Kindern.
- Sitz: Neumünster (laut Impressum).
- Profile: LinkedIn (linkedin.com/in/julian-koehn), GitHub (juliankoehn), RSS (`/blog-feed.xml`).

## Capabilities and Constraints

- Stack: Astro 5, Tailwind CSS 4, MDX, React-Islands, Deploy über GitHub Actions (statisch, CNAME julian.pro).
- Inhalte als Content Collections: `blog` (25 Artikel, 2023 und Dez. 2025, gemischt de/en, Feld `language`), `cases` (6), `services` (12, Route `/leistungen`), `tooling` (30, Route `/tooling`), `pages` (Impressum, Datenschutz).
- Seitensprache: **Deutsch** (bestätigt). Englische Artikel bleiben englisch und werden als solche markiert.
- Analytics: PostHog und statsy sind eingebunden; Änderungen daran sind nicht Teil des Redesigns.
- Cal.com-Booker existiert als Komponente; primärer Kontaktweg ist E-Mail, nicht der Kalender.
- Offen: ob `/leistungen` und `/tooling` (SEO-Landingpages aus der Agenturzeit) im neuen Profil bleiben, umgebaut oder zurückgestellt werden.

## Brand Commitments

- Name: Julian Köhn (in Metadaten teils „Koehn“). Domain julian.pro.
- Ein eigenes Logo wird im Redesign neu entwickelt; es gibt kein bestehendes Logo, das bewahrt werden muss.
- Ton: direkt, unaufgeregt, ohne Buzzwords. Keine reißerische Verkaufssprache („Ultra krass“, Glitch, Angst-Marketing) mehr.

## Evidence on Hand

- Kunden-/Arbeitgeberlogos: `public/logos/` (IONOS, ITZ Bund, Messe Berlin, Kopexa); Microsoft als Inline-SVG.
- Fallstudien: `src/content/cases/*.md` (Bestmed360, Wizdom, Mode-Centrum Hamburg, KIT Group, Velcure, KNK).
- Blogartikel inkl. Titelbilder: `src/content/blog/`, `src/assets/images/`.
- Kein Portraitfoto im Repo (das Hero-Bild `network.png` ist kein Foto von Julian). Ein echtes Portrait müsste Julian liefern.
- Keine Testimonials, Kennzahlen oder Preise vorhanden; nichts davon darf erfunden werden.

## Product Principles

1. Person vor Pitch: Die Seite stellt einen Menschen mit Haltung vor, keine Dienstleistungsbroschüre.
2. Beweisen statt behaupten: echte Stationen, echte Artikel, echte Projekte; keine erfundenen Zahlen.
3. Lesen ist das Produkt: Artikel müssen sich hervorragend lesen lassen, auf jedem Gerät.
4. Boardroom und Code: Jede Seite soll beide Seiten des Profils spürbar machen, Führung und Handwerk.

## Accessibility & Inclusion

Barrierefreiheit hat hohe Priorität (von Julian ausdrücklich betont). Ziel: WCAG 2.2 AA auf allen Seiten – ausreichende Kontraste, vollständige Tastaturbedienung mit sichtbarem Fokus, semantische Struktur und Landmarks, Skip-Link, aussagekräftige Alt-Texte, `lang`-Auszeichnung für englische Inhalte, `prefers-reduced-motion` respektiert, keine Information nur über Farbe oder Bewegung.
