---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/about.astro","src/pages/blog/index.astro"]
---

# Surface: Startseite julian.pro (und Systemvorlage für alle Seiten)

Scope: `/` als Leitsystem-Seite (Persuade), dazu dieselbe Welt über About, Arbeit, Texte (Read), Artikel (Read), Kontakt, Rechtliches.
Publikum: Entscheider:innen (Gründer, Geschäftsführungen, Tech-Leads) und Leser:innen über Suche. Ziel: verstehen, lesen, folgen. Kontakt per E-Mail jederzeit erreichbar.
Constraints: Deutsch, WCAG 2.2 AA, hell, keine erfundenen Zahlen oder Testimonials.
Memorable moment: die Liniennetz-Strecke „Stationen“ mit der Haltestelle „Sie sind hier: Kopexa“, und das gelbe Namensschild.
Offen: Zukunft von /leistungen und /tooling; echtes Portraitfoto.

## Direction contract

THESIS: Ausrichtung geben ist Julians Arbeit, also ist die Seite ein Wegeleitsystem: Schilder, Pfeile, Ziele, eine Linie. Sie verweigert das Kategorie-Layout „Portrait rechts, Headline links, Kartenraster darunter“ und den dunklen Dev-Portfolio-Look.

OWN-WORLD: Weißer Grund (#FFFFFF), Tinte #111418, Signalgelb #FFC800 nur für das eine aktive Ziel (Namensschild, aktuelle Seite, Hover/Fokus), Schiefergrau #5B6470 für Nebentext, Haarlinien #E7E9EC. Emaillierte Schilderpaneele mit kleinem Radius, inaktive Ziele als 2px-Kontur, aktive gefüllt. Eine Schrift: Atkinson Hyperlegible Next (Gewichte 400/700/800). Selbst gezeichnete Piktogramme und Pfeile auf 45°-Raster mit einheitlicher Strichstärke; Pfeile sind das einzige Ornament.

STORY: Besucher:in sieht ein Schild mit Name und Rolle (Geschäftsführer & CTO, Strategie bis Architektur), liest die Wegweiser, versteht über die Strecke den Werdegang bis Kopexa, liest einen Text, folgt auf LinkedIn/GitHub/RSS oder schreibt eine Mail.

FIRST VIEWPORT: Oben eine schmale Schilderleiste (Logo-Schild links, Ziele als Kontur-Schilder rechts). Darunter füllt ein großes gelbes Paneel ~60% der Höhe: „Julian Köhn“ in 800er-Gewicht bis 6rem, Rolle und ein Satz Haltung, rechts unten ein großer ↗-Pfeil. Unmittelbar darunter, noch im Viewport, die Wegweiser-Tafel: Zeilen mit Piktogramm, Ziel, Erklärung, Gehzeit/Anzahl, Pfeil; erste Zeile = neuester Text mit Lesezeit. Primäre Aktion: „Neuester Text“-Zeile; daneben Folgen-Links.

FORM: Leitsystem nach Otl Aicher (Flughafen/Bahn/Olympia 72), Position 4 von 7 auf meiner Liste; seed:957335b64c9af3fc. Raises: Nur ein Feld leuchtet (von Nixie); Kontur inaktiv, gefüllt aktiv (von Akari); Schriftgröße folgt Bedeutung (von Telop). Signatur-Interaktion: Wegweiser-Zeile füllt sich bei Hover/Fokus gelb, Pfeil rückt vor. Motion: Streckenlinie zeichnet sich einmal beim Laden; sonst nichts; reduced-motion statisch.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
