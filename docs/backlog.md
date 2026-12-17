# Backlog

Vorhaben, die vorgemerkt, aber noch nicht begonnen sind.

## Jahresabschluss (eigene Seite in der Arena)

**Gewünscht am 17.12.2026**, für Ehemann und Single. Nächste Neuerung, sobald
„Arena: Schreiben mit Textstil aus Baruch“ (1.47.0) auf `vorschau` freigegeben
oder verworfen ist; wenn möglich vor dem Altjahrsabend auf der Vorschau.
Entwürfe als Bilder in der Sitzung gezeigt (Arena-Übersicht, Seite Ehemann,
Seite Single, Schritte Stände, Prüfung, Planung).

**Ort:** eigene Seite in der Arena, gebaut wie der Abendbrunnen (Titel,
Schriftworte, Hinweis, Schritte als Zahlen). Kachel „Jahresabschluss“, Zeile
„2026 abschließen, 2027 Gott befehlen“. Festgelegt (Andreas: „Wie du
denkst“): Die Kachel steht das ganze Jahr in der Arena, ganz unten, damit
Vorsätze und Leitwort nachzulesen sind; vom 26.12. bis 6.1. rückt sie nach
oben. Das Jahr des Abschlusses ist das Jahr, das zu Ende geht (bis 6.1. noch
das alte). Kein Rückstand, kein Hinweis auf einen nicht gemachten Abschluss.

**Aufbau** (Regel 2 und 3), ganz (etwa 40 Min.) oder Kurzform (etwa 10 Min.,
vollwertig, Regel 8); jeder Schritt sofort gesichert:

*Teil I · Für dich allein*
1. **Wort:** Psalm 65,12; 1. Samuel 7,12 (beide gegen Luther 1912 geprüft).
2. **Gebet:** Paul Gerhardt, „Nun laßt uns gehn und treten“ (Strophen offen),
   dazu `[TEXT VON ANDREAS: Gebet am Altjahrsabend]`.
3. **Dank:** ohne Wertung, was die App aus dem Jahr weiß (gelesene Kapitel und
   ganz gelesene Bücher, Stille Zeiten, Treffen am Abendbrunnen, Runden der
   Wüstenzeit, gelernte Katechismusstücke, erhörte Gebete der Gebetskammer).
   Ein Feld „Was davon will ich nicht vergessen?“ (Psalm 103,2).
4. **Stände** (Regel 18): „Wofür danke ich? Was ist geschehen?“, ein Feld je
   Stand. Ehemann: Frau (1. Petrus 3,7) und Kinder (Epheser 6,4) mit Namen aus
   Mein Haus. Single: Eltern und Geschwister (2. Mose 20,12), Freunde und mein
   Zuhause (Sprüche 27,17), dazu „Meine Zeit für den Herrn“ mit 1. Korinther
   7,32. Für beide: Gemeinde (1. Thess 5,12–13), Arbeit (Epheser 6,5–8),
   Nächste, Land. Ab dem zweiten Jahr über jedem Stand grau (nicht rot) der
   Vorsatz des Vorjahres: „Was ist daraus geworden?“ Kein Versagen (Regel 3).
5. **Prüfung:** Psalm 90,12, `[TEXT VON ANDREAS: Prüffragen zum Jahr]`, kein
   Feld, „Wird gebetet, nicht notiert.“ (Regel 9).
6. **Zuspruch und Planung:** Klagelieder 3,22–23 (Regel 1), Button „Das Jahr
   Gott zurückgeben“. Dann Sprüche 16,9 und Jakobus 4,15, ein freiwilliges
   Leitwort (Bibelstelle als Text, klein oben unter „Heute“), höchstens ein
   Vorsatz je Stand, ohne Häkchen und Datum; Link zum Leseplan (läuft weiter,
   Regel 6); Psalm 37,5, `[TEXT VON ANDREAS: Gebet zum neuen Jahr]`, Hebräer
   13,8; Button „Jahresabschluss abschließen“.

*Teil II · Zu zweit* (öffnet nach Teil I; welche Form, entscheidet „Ich bin
verheiratet“):
- Ehemann: **Jahrestreffen am Abendbrunnen**, die sechs Schritte mit Blick auf
  das Jahr, Prediger 4,12; die Vorsätze für das Haus legen beide gemeinsam fest.
- Single: **Jahresgespräch mit einem Bruder**, Sprüche 27,17: Wofür ich danke,
  wo ich angefochten war, was ich mir vornehme; füreinander beten. Nur
  notiert, was er selbst festhalten will.

*Frühere Jahre:* abgeschlossene Jahre mit Vorsätzen und Leitwort, Export als
PDF und Markdown (Regel 11). Übers Jahr stehen die Vorsätze eingeklappt im
Wochenrückblick („Fürs Jahr vorgenommen“), ohne Erinnerung oder Zählung.

**Offen bei Andreas:** die beiden Gebete, die Prüffragen, die Strophen von
Gerhardt.

## „28 Tage für Ehemänner“ (Wegplan in der Wüstenwanderung)

**Stand 18.11.2026:** gebaut und auf der Vorschau getestet (1.43.0 und 1.43.1,
PR #26, #27, #28), dann auf Wunsch von Andreas wieder aus `vorschau`
herausgenommen. Der Code ist nicht verloren: Er liegt vollständig im Merge
`5d23e6c` (Stand der Vorschau mit der Neuerung). Zum Wiederaufnehmen den Revert
auf `vorschau` zurücknehmen oder die Dateien aus `5d23e6c` holen, dann Version
neu vergeben.

**Was gebaut war:**
- Texte wörtlich aus der Vorlage vom 16.11.2026 in `src/content/husbandWay.ts`
  (Einführung mit Wochentabelle, 4 Wochen, 28 Tage, 13 Gewohnheiten).
  Lesefassung: https://claude.ai/artifact/1wsSRzJtHVLerunHy2HG1m
- Logik in `src/domain/husbandWay.ts`, Oberfläche in
  `src/features/desert/DesertWay.tsx`. Daten: am Lauf `way`, `wayDone`,
  `wayIntroSeen`; am Tagebucheintrag `wayRun`, `wayDay`.
- Eigener Eingang als Karte neben „Wüstenzeit beginnen“, nur mit Ehefrau unter
  „Mein Haus“: Einführung, Startdatum, „Weg beginnen“ (28 Tage, kein Leseplan).
- Tag: Titel, Thema, Schriftwort, Gedanke, Schritt (abhaken), Frage
  (Tagebucheintrag zum Tag, darunter 1. Joh 1,9), Gebet. Übersicht der vier
  Wochen mit Nachholen, Abschluss „Dein Weg“ mit den eigenen Einträgen.
- Gewohnheitspaket: Kern und wöchentliche vorausgewählt, höchstens zwei zur
  Wahl; während des Wegs nur dieses Paket, mit „Auswahl abschließen“.
- Mit herausgenommen, obwohl allgemein: Die Pakete der Wüstenzeit ließen sich
  zuklappen (offen nur, woraus etwas gewählt ist, „n gewählt“). Lässt sich auch
  allein wieder aufnehmen (Commit `1f5bf1a`).
- In `CLAUDE.md` stand dafür eine Ausnahme zu Regel 9 (Einträge zu den Fragen);
  sie ist mit herausgenommen und muss beim Wiederaufnehmen zurück.

**Offen beim Wiederaufnehmen:** Sollen „Morgensegen gebetet“ und „Abendsegen
mit ihr gebetet“ mit Stiller Zeit und Nachtgebet von selbst abgehakt werden?
Wie fügt sich der Einstieg am besten ein (Andreas fand ihn zuletzt noch nicht
rund)?

## „Bitte und Fürbitte“: dritte Form für Stille Zeit und Vesper

Gewünscht (28.10.2026): eine Alternative zu Stille Zeit und Vesper, „eine freie
Ordnung, wo einfach nur die Anliegen des Tages stehen“. Name entschieden am
29.10.2026: **Bitte und Fürbitte** (nach 1. Tim 2,1; „Frei“ und „Freies Gebet“
scheiden aus, „Freies Gebet“ ist schon ein Schritt der Stillen Zeit).

**Stand 30.10.2026:** Die Reflexion ist freigegeben (PR #18), `vorschau` war
leer. **Portion 1 (1.38.0) liegt auf `vorschau`:** Form „Bitte und Fürbitte“ für
Stille Zeit und Vesper, gewählt unter Mehr → „Art des Gebets“ (Profil
`petition`), ohne Umschalter auf der Andachtsseite. **Umbenannt am 30.10.2026:** Die Form heißt jetzt **„Freies Gebet“** (gegenüber „Gebetsordnung“); „Bitte und Fürbitte“ ist nur noch der Abschnitt der Anliegen. Wählbar auch in der Einrichtung („Wie du betest“). **Umgebaut am 30.10.2026 (Wunsch von Andreas):** Das freie Gebet ist ein einziges Blatt zum
Überblicken, ohne Schritte, Felder, Uhr und „Am Bett“ (`PetitionSheet.tsx`): Im Namen Gottes …, Psalm,
Leseplan, Mein Haus / Ich trage / Wochentag, Dank, Vaterunser · Segen (Texte aufklappbar), Das walte Gott …
Abends danach das Nachtgebet. **Portion 2 fehlt noch:**
Gebetsübersicht zu „Was ich trage“ mit Bereichen und „Wann“, „Bereiche
verwalten“. Bilder der Entwürfe: in der Sitzung vom 29.10.2026, nicht im
Repository.

**Beschlossen**

- **Form:** Neben „Ordnung“ gibt es „Bitte und Fürbitte“. Sie hat **kein
  Zeitlimit**: keine Minutenangabe auf Kachel, Seite oder Ablaufband.
- **Ablauf:** Wort → Bitte und Fürbitte → Segen (Regel 2, Wort steht vorn).
  Abends dasselbe, danach wie bisher Rückschau, Prüfung, Zuspruch (Regeln 1, 3).
  Die Seite zeigt in einem Schritt: Mein Haus (nur lesen), „Was ich trage“,
  „Heute“ (Anliegen des Wochentages). Reihenfolge Haus, Gemeinde, Arbeit, ich
  (Regel 18).
- **Wo gewählt wird:** in den **Einstellungen**, je Tageszeit (Morgen, Abend):
  „Ordnung“ oder „Bitte und Fürbitte“. Auf der Andachtsseite steht bei „Bitte
  und Fürbitte“ **kein Regler**, nur Ablaufband und Listen. Bei „Ordnung“
  bleibt „Ganze Ordnung · Kurzform“ wie heute (gilt je Tag, Regel 8).
  Vorschlag, noch offen: ein kleiner Link am Seitenende „Heute die Ordnung
  beten“, der die Einstellung nur für diesen Tag überschreibt.
- **„Heute“ (Tab) bleibt unberührt:** keine neue Kachel, kein neuer Abschnitt.
- **Pflege unter Mehr → Gebet:** die vorhandene Gebetsübersicht wird zu **„Was
  ich trage“** (gleicher Datenbestand, `src/domain/prayer.ts`). Ruhige Liste mit
  Umschalter Alle · Täglich · Heute; je Anliegen Text, **Bereich** und **Wann**
  (Täglich oder Wochentag, runde Tageskreise wie bei den Gewohnheiten). Ein
  Anliegen von Montag auf Täglich umstellen: antippen, „Täglich“ wählen.
- **Bereiche:** „Persönlich“ fest, weitere frei definierbar (Einstellung
  „Bereiche verwalten“, Ort noch offen).
- **Keine Doppelung:** Frau und Kinder bleiben allein unter „Mein Haus“ (ein
  Mensch, ein Ort). „Was ich trage“ nimmt nur auf, was dort nicht steht; die
  Seite zeigt Haus-Anliegen nur lesend, mit Weg nach „Mein Haus“.
- **Zurückgestellt:** „Weitertragen“ / „Loslassen“ (erst einmal weglassen).
- **Regeln:** keine Sünden notieren, Hinweis „Anliegen, nicht Sünden. Wird
  gebetet, nicht notiert.“ (Regel 9); kein Datum, Alter, Zähler an Anliegen
  (Regeln 4, 6); Liste in Export und Löschen (Regel 11); `BACKUP_FORMAT` und
  Datenbankname bleiben.

**Noch zu klären:** darf ein Anliegen an mehreren Wochentagen stehen? Wo steht
„Bereiche verwalten“? Soll es den Link „Heute die Ordnung beten“ geben?
Eigenes Symbol für den Schritt. Kurzform dieser Form (Wort und ein Anliegen)?

**Technik (Skizze):** neue Form neben `full`/`short` (`OrderForm` in
`src/domain/model.ts`) mit eigenen Schritten in `src/content/orders.ts`; Wahl je
Tageszeit im Profil (`ScheduleSettings.tsx`); `MorningPage.tsx` und
`EveningPage.tsx` zeigen den Formwähler nur bei „Ordnung“; Anliegen als
Erweiterung von `src/domain/prayer.ts` (Bereich) mit Umzug alter Daten;
`PrayerSettings.tsx` wird „Was ich trage“. Zwei Portionen bei der Freigabe: erst
Form und Seite, dann Pflege unter Mehr.

## Einrichtung: alle Lesepläne zur Wahl

Gewünscht (31.10.2026): In der Einrichtung, Seite „Dein Leseplan“, gibt es nur
„Altes und Neues Testament“, „Nur Altes Testament“ und „Nur Neues Testament“
(`PlanStep` in `src/features/onboarding/OnboardingSteps.tsx`). Unter „Wort“
(`src/features/settings/PlanSettings.tsx`) stehen außerdem „Christus finden“,
„Mit Paulus unterwegs“, „Bibel in einem Jahr“ und der eigene Plan. Diese sollen
schon in der Einrichtung wählbar sein, ruhig und übersichtlich wie die Karten
dort. „Bewährung und Nachfolge“ gehört zur Wüstenzeit und bleibt dort.
Eigene Neuerung; wartet, bis „Freies Gebet“ (1.38.0) freigegeben ist.

## Dogmatik (Pieper) durchsehen

**Auf Eis gelegt am 17.10.2026** (Wunsch von Andreas). Aussehen:
`docs/dogmatik/` (Bildschirmfotos). Zum Weitermachen offen: zwei
Entscheidungen von Andreas, nämlich der Maßstab (alles Wort für Wort oder
gezielt Griechisch, Fußnoten, Absatzwechsel, Klammern, Stellenangaben) und das
Hebräische (Platzhalter lassen oder nach dem Scan setzen). Vorgeschlagen war
ein Workflow je Band: ein Agent je Block von etwa fünf Tagen liest gegen den
Scan und liefert Berichtigungen im Format von `reference/pieper/durchsicht/`,
ein zweiter prüft sie gegen; zuerst Band 1, Tag 6–46 als Probe. Muellers
Umarbeitung (1946) liegt nicht digital vor und ist bis 2037 geschützt; die
übrigen Scans auf archive.org haben unbrauchbare Texterkennung. Für Band 2
gibt es eine neuere Fassung der Abschrift (08.08.2023, „minor corrections“).

Gewünscht (16.10.2026): Francis Pieper, Christliche Dogmatik, drei Bände als
Leseplan über drei Jahre (ein Band im Jahr) oder nach Lesezeit, und zum
Nachschlagen. Eingebaut in 1.16.0 (erst als Demo auf `claude/dogmatik-demo`,
am 16.10.2026 online gebracht). **17.10.2026 auf Wunsch wieder ausgeschaltet**
(1.16.1): Sie geht erst online, wenn alle Tage durchgesehen sind. Der Code
bleibt im Zweig, der Schalter ist `__DOGMATIK__` in `vite.config.ts`; die
Vorschau baut `npm run build:demo:dogmatik`.

Stand:

- **Text:** aus der Abschrift von BackToLuther (archive.org), aufbereitet mit
  `node scripts/dogmatik/build.mjs`; Quelle und Vorgehen in
  `reference/pieper/README.md`, jeder Eingriff in `reference/pieper/BERICHT.md`.
- **Durchgesehen** (`"geprueft": true`): Band 1, Tag 1–5 (Claude, 16.10.2026,
  Seite 1–10 gegen den Scan; Berichtigungen in
  `reference/pieper/durchsicht/band-1.json`) und Tag 47–53 mit Bibelwort,
  Kernsatz und Frage von Andreas. Alle anderen Tage tragen in der App den
  Vermerk „Noch nicht durchgesehen“.
- **Befund der ersten zehn Seiten:** Das Deutsche ist sehr sauber (etwa ein
  Fehler auf zwei Seiten: „uwd“, „bezeichnet“ statt „bezeichnete“, Großschreibung).
  Häufiger: Stellenangaben in Fußnoten („1,1289“ statt „I, 1289“, „Ies.“),
  eckige Klammern als runde, verlorene Absatzwechsel (3 auf 10 Seiten). Das
  Griechische ist fast überall zu ersetzen. Wiederkehrendes steht jetzt in
  `ocr.mjs` („Ies.“ → „Jes.“, „in bezug aus“, „scil,“).
- **Aufwand:** etwa zwei Seiten je Tag, rund 2000 Seiten insgesamt. Die ersten
  zehn Seiten brauchten einen guten Teil einer Sitzung; also in Blöcken, Band
  für Band, je Block eine neue Sitzung.
- **Offen beim Durchsehen:** Lesefehler im Deutschen und Lateinischen, das
  Griechische (in der Abschrift oft verlesen), das Hebräische (überall
  „[hebräisch]“), 30 Fußnoten ohne Ziffer im Text (stehen am Absatzende, Liste
  im Bericht). Scans: archive.org `Christliche_Dogmatik_Erster_Band` usw.
- **Ergänzungen:** Bibelwort, Kernsatz, Frage schreibt Andreas; Claude schlägt
  höchstens Bibelstellen vor, die Pieper am Tag selbst anführt (Luther 1912).

## Lutherische Bekenntnisschriften unter Katechismus / Anhang

Gewünscht (26.09.2026): die Bekenntnisschriften im Anhang des Katechismus, mit
Volltextsuche, Filtern und passenden Bibelstellen.

**Stand 06.10.2026:** Großer Katechismus, Augsburgische Konfession, Apologie,
Schmalkaldische Artikel und Traktat sind eingebaut (0.18.0 bis 0.22.0), nach
dem Konkordienbuch St. Louis 1881. Die Konkordienformel ist pausiert. Beim
Traktat fehlt noch der Hinweis, dass die lateinischen Unterschriftenlisten am
Ende weggelassen sind.

Stand vom 26.09.2026, vor dem Einbau:

- **Textquelle fehlt.** Nur gemeinfreie Ausgaben kommen in Frage: das
  Konkordienbuch (1580) oder eine Ausgabe des 19. Jahrhunderts, etwa
  J. T. Müller, „Die symbolischen Bücher der evangelisch-lutherischen Kirche“
  (1860 ff.). Moderne Bearbeitungen (BSLK, „Unser Glaube“, der ökumenische
  Text der altkirchlichen Bekenntnisse) sind geschützt. Die Texte werden nicht
  aus dem Gedächtnis geschrieben.
- **Zugang.** Aus der Cloud-Umgebung sind archive.org und de.wikisource.org
  gesperrt. Möglich: beide Domains unter „Netzwerkzugriff“ freigeben (gilt für
  neue Sitzungen), oder den „FULL TEXT“ einer Ausgabe von archive.org als
  Datei hochladen. Die PDF selbst war zu groß.
- **Regel 12** in CLAUDE.md nennt das Konkordienbuch noch nicht. Vor dem
  Einbau fragen, ob sie erweitert werden darf.
- **Umfang.** Vorschlag: in Etappen, beginnend mit Augsburger Bekenntnis und
  Schmalkaldischen Artikeln; danach Apologie, Großer Katechismus, Traktat,
  Konkordienformel. Jede Seite gegen den Scan prüfen.
- **Bibelstellen.** Die im Bekenntnistext selbst angeführten Stellen, als
  Angabe ohne Link (Regel 13).
- **Suche und Filter.** Volltextsuche über alle Schriften; Filter nach Schrift,
  Thema (z. B. Rechtfertigung, Taufe, Abendmahl, Beichte) und Bibelbuch.

## Widgets für Startbildschirm und Sperrbildschirm

Gewünscht (28.09.2026). Entwurf mit Beispieldaten:
https://claude.ai/artifact/5NL6udynWnCejjAorL6grt

- **Klein:** die nächste Gebetszeit („Vesper 18:30“, darunter die folgende).
- **Mittel:** Datum und Woche im Kirchenjahr, der Tagesbogen mit den drei
  Zeiten, „Heute lesen“ nach dem Leseplan.
- **Groß:** dazu Wochenspruch (Luther 1912), die drei Zeiten mit Stand und die
  drei Dinge (Wort, Haus, Werk).
- **Sperrbildschirm:** rund, rechteckig und einzeilig, nur Zeit und Name.

Regeln: offene Zeiten neutral, keine Zähler, kein Hinweis auf Versäumtes
(Regeln 4, 5, 7). Ohne Nachtgebet nur Stille Zeit und Vesper.

Stand:

- **Braucht eine native App.** Eine Web-App kann auf iPhone und Android keine
  Widgets anbieten. Nötig ist eine native Hülle (z. B. Capacitor) mit einem
  Widget-Teil in Swift/WidgetKit (iPhone, Apple-Entwicklerkonto) und
  Kotlin (Android).
- **Speicher.** Das Widget kann die IndexedDB des Browsers nicht lesen. Die
  Einträge müssten in einen lokalen Speicher, den App und Widget teilen (App
  Group auf dem iPhone, gemeinsamer Speicher auf Android). Weiter nur auf dem
  Gerät (Regel 10).

## Wochenrückblick und kleine Erweiterungen

Gewünscht (06.10.2026). Kein neuer Bereich, kein neuer Tab; jeder Punkt in
Vorhandenes eingehängt und in seinem Bereich einzeln abschaltbar, ohne dass
Daten verloren gehen. Höchstens eine Minute mehr am Tag. Geistliche Texte
schreibt Claude nicht selbst: fehlende Texte stehen als
`[TEXT VON ANDREAS: …]` im Code und in `content/TEXTE-OFFEN.md`. Entwürfe als
Screenshots in der Demo wurden gezeigt.

Bestand:

| Punkt | Vorhanden | Fehlt |
|---|---|---|
| Wochenrückblick nach den Ständen | umgesetzt in 0.37.0 | – |
| Gedenktage in Mein Haus | Name und Anliegen pro Person; Reihe der Fürbitte (Mo Frau, Di–Fr Kinder, Sa Ehe, So Haus) | Daten und Vorrang vor der Reihe |
| Fürbitte über das Haus hinaus | „Fürbitte“ im Morgen mit den Anliegen der Gebetsübersicht nach Wochentag | die sieben Themen der Wochentage |
| Sonntagsruhe | umgesetzt in 0.35.0 | – |

Plan:

1. **Wochenrückblick:** umgesetzt in 0.37.0, nach Entwurf D
   (https://claude.ai/artifact/MDjkWE4GLEtEHaBK2Jt4wR). Am Sonntagabend im
   vollen Nachtgebet an Stelle von „Dank und Rückschau“, vor Prüfung und
   Zuspruch (Regel 3); die Kurzform bleibt kurz; unter „Darstellung“
   abschaltbar. „Wofür danke ich?“ für: Frau und Kinder (mit Namen aus Mein
   Haus, nur wenn eingetragen), Meine Gemeinde, Meine Arbeit, Meine Nächsten,
   Unser Land (statt „Bürger“, mit 1. Timotheus 2,1–2), je mit einer
   Bibelstelle; dazu höchstens ein Vorsatz. Oben, was die Woche über abends
   beim Dank notiert wurde; bei laufender Streithalle ihre drei Fragen mit
   denselben Daten. Am Ende derselbe Zuspruch wie in der Streithalle
   (Klagelieder 3,22–23, seit 0.37.1). Inhalte in
   `src/content/weekReview.ts`. Offen: ein wählbarer Rückblickstag.
2. **Gedenktage:** pro Person Geburtstag und Tauftag, bei der Ehefrau der
   Hochzeitstag. Ein Gedenktag geht der Reihe der Fürbitte vor. Drei Gebete
   als Platzhalter (Geburtstag, Tauftag, Hochzeitstag).
3. **Fürbitte über das Haus hinaus:** eine Zeile pro Morgen nach der Fürbitte
   für das Haus: Mo Gemeinde · Di Prediger und Älteste · Mi Brüder aus der
   Arena · Do Beruf · Fr Obrigkeit (1. Timotheus 2,1–2) · Sa verfolgte
   Christen · So die ganze Kirche. Namen und Anliegen selbst gepflegt.
4. **Sonntagsruhe:** umgesetzt in 0.35.0, anders als zuerst geplant: eine
   Einstellung unter „Darstellung“ (Standard aus). Eingeschaltet sind am
   Sonntag die Gewohnheiten ausgeblendet und zählen im Rückblick nicht mit;
   unter „Heute“ steht stattdessen der Sonntag. Die Streithalle folgt ihren
   eigenen Tagen.

Tests: jeder Punkt abschaltbar ohne Datenverlust; Gedenktag vor der Reihe; bei
aktiver Streithalle genau ein Rückblick am Rückblickstag; jeder Platzhalter in `content/TEXTE-OFFEN.md`. Eine neue Version,
ein Commit pro Punkt.

Offene Fragen vor dem Beginn:

- **Pflege der Fürbitte über das Haus hinaus:** in Mein Haus (Auftrag) oder als
  Überschriften der Tage in der Gebetsübersicht (Empfehlung: vermeidet
  Doppeltes, deren „Fürbitte“ steht direkt darunter).
- **Hochzeitstag:** im Mittelpunkt „unsere Ehe“ oder die Ehefrau.

## Wüstenwanderung und Wüstenzeit (früher Streithalle)

Gewünscht (07.10.2026), **umgesetzt in 0.39.0**. Die Streithalle ist zur
Wüstenzeit geworden: ein fester Zeitraum (40, 90 oder frei) mit Gewohnheiten aus
vier Paketen, weiteren Vorschlägen aus der Sammlung oder eigenen
(`src/content/desert.ts`). Die Gewohnheiten sind gewöhnliche Gewohnheiten des
Profils (Felder `desert`, `note`, `days`, `advent`, `needs`); ihre Haken liegen
in den Tagen. Die Runde (`winterArcRuns`, Feld `habits`) merkt sich nur Zeitraum,
Auswahl und Wochenrückblicke. Eine laufende Runde der Streithalle wird beim Laden
übernommen (`fromRound`). Vier Gewohnheiten der Hauskirche sind die bestehenden
(Tischgebet, Familienandacht, Kinder segnen, Katechismus), dazu Gottesdienst.

Abweichungen von der Vorlage nach CLAUDE.md: keine Erfüllungsquote (Regel 4),
statt dessen „an N Tagen gehalten“; keine Emojis (Regel 16); Verse nach Luther
1912 (1 Tim 4,7 „Gottseligkeit“, Mk 1,35, Hos 2,16 vollständiger).

Seit 0.39.1 heißt der Ort in der Arena „Wüstenwanderung“; jede einzelne Zeit darin
bleibt eine Wüstenzeit (Schalter unter Darstellung, Gruppe unter „Heute“, Texte).
Die älteren Einträge unter „Was ist neu“ nennen die Streithalle nicht mehr.

Seit 0.40.0 (Prüfung der App auf Doppeltes, 07.10.2026): Angebote, die Henoch
schon hat, sind die bestehende Gewohnheit (`bibleReading`, `exercise`,
`offering`, `brothers`, `timeWithWife`, `mercy`); ältere Wahlen werden beim Laden
umgestellt (`relink`). Was eine Gebetszeit schon enthält, folgt ihr (`follows`
in `content/desert.ts`, `keptByOrder` in `domain/habits.ts`) und bleibt an
anderen Tagen von Hand abhakbar. Der 90-Tage-Standard ist das fünfte Paket
(`wz-std-*`); mit ihm zeigt die Woche Schwerpunkt, Vers und Phase. Unter „Heute“
stehen die Gebetszeiten nur als Kacheln; im Rückblick sind die Gewohnheiten
eine eigene Ansicht. Die Stille Zeit klappt die weiteren Felder der Lesung ein,
die Vesper lässt die Fürbitte dem Nachtgebet.

## Tagebuch der Wüstenwanderung

Gewünscht (16.10.2026). Wer eine Wüstenwanderung bewusst beginnt, hatte keinen
eigenen Ort zum Schreiben: nur der 90-Tage-Standard hat „Tagebuch und drei
Dankpunkte“, und freies Schreiben führte in die Gebetskammer. Die Gebetskammer
ist aber für einzelne Kämpfe da (anheften, begleiten, archivieren); ein Tagebuch
ist eine fortlaufende Spur durch eine Zeit mit Anfang und Ende.

**Umgesetzt in 1.15.0, zuerst als Demo zur Abnahme:** Das Tagebuch gehört zum
Tag (`evening.journal`, Handschrift in `evening.journalInk`) und so zu Sicherung,
Abgleich, Suche, Export und Löschen. Es steht in der Wüstenwanderung unter der
Liste des Tages (nicht für Tage, die noch kommen), beim Punkt „Tagebuch und drei
Dankpunkte“ zwischen Satz und Dank, und ist im Abschluss und im Rückblick einer
Wüstenzeit Tag für Tag zu lesen (`RoundJournal`). Die Gebetskammer bleibt, wie
sie ist. Am Feld steht nach Regel 9, dass Sünde gebetet und nicht notiert wird.

## Schrift der App

Besprochen am 11.10.2026. **Entscheidung: vorerst bleibt alles, wie es ist.** Vor dem Druck der
Visitenkarten noch einmal darüber sprechen, damit Karte und App dieselben Schriften tragen.

- **Heute:** Literata für Texte, Source Sans 3 für Beschriftungen und Bibelstellen. Beide frei
  (OFL), selbst ausgeliefert über `@fontsource` (geladen in `src/main.tsx`, festgelegt als
  `--serif` und `--sans` in `src/styles/tokens.css`).
- **Gewünscht und verglichen:**
  - Die Schrift der King James Bibel: 1611 eine gebrochene Schrift. Als Leseschrift ungeeignet,
    höchstens als Zierde (Name, Anfangsbuchstabe). Heutige KJV-Ausgaben nutzen Buchschriften in
    Garamond-Art, oft lizenzpflichtig. Freie Verwandte: EB Garamond, IM Fell.
  - Merriweather für Texte: für den Bildschirm gebaut, gut lesbar, kräftiger und breiter als
    Literata.
  - Montserrat nur für die Bibelstellen: verworfen, weil dann zwei serifenlose Schriften
    nebeneinander stünden. Wenn Montserrat, dann statt Source Sans überall.
  - Vergleich in der Demo (links heute, Mitte Merriweather + Montserrat, rechts Literata +
    Montserrat) ergab: Montserrat läuft breit, lange Stellen wie „1. Thessalonicher 5,1-11“
    brechen eher um; „1. Mose 1“ wirkt wie ein Schild statt wie aus einem Buch.
- **Empfehlung:** bei Literata und Source Sans bleiben. Sonst als Paar Merriweather und
  Montserrat, für die ganze App.
- **Aufwand einer Umstellung:**
  - Klein: zwei Pakete tauschen, fünf Importe in `src/main.tsx`, zwei Zeilen in `tokens.css`.
    Gebraucht werden 400, 400 kursiv und 600. Keine Daten betroffen.
  - Mittel: alle Ansichten in Handybreite (etwa 25, hell und dunkel) durchgehen und Größen und
    Abstände nachjustieren, weil beide neuen Schriften breiter laufen (Kacheln, Knöpfe,
    Wochentage, untere Leiste).
  - Danach: Bildschirmfotos der Anleitung neu (`docs/anleitung/`, Skript vorhanden) und die
    Artefakte („Henoch am Sonntag“ u. a.) angleichen.
- **Vorgehen, wenn es so weit ist:** zuerst eine Schriftprobe als eigene Demo, die Andreas ein
  paar Tage auf dem Handy liest, vor allem morgens. Erst danach die App umstellen.

## Schwerpunkt Lehre

Beschlossen am 14.10.2026. Der Schwerpunkt liegt jetzt auf dem Inhalt der Lehre. **Berichtigung vom
15.10.2026:** Es gilt kein Stopp für neue Funktionen. Andreas meinte nur „erstmal keine“: Eine App lebt von
guten Neuerungen, die jederzeit willkommen sind. Erwartet werden
zwei Texte, die Andreas als bereinigten Export liefert (Wortlaut verbindlich, Prüfung Wort für Wort
gegen `reference/`, wie bei den Adventslektionen in `data/advent-lektionen.json`):

- **Dieffenbach, Evangelische Haus-Agende (1853): die tägliche Lesung.** Konzept (Bilder vom 13.10.2026):
  in der Vesper unter „Wort“ als dritte Wahl neben „Lesung“ und „Andacht“; bei der Gewohnheit
  „Familienandacht“ unter „Heute“ ein Knopf „Lesen“; dasselbe Fenster wie bei Löhe; unter „Darstellung“
  ein Schalter „Haus-Agende am Abend“. Kein Rückstand, kein Nachholen (Regel 6). Offen: Wie ist die
  Tageslesung aufgebaut (Bibellektion mit Auslegung für jeden Tag, oder nur eine Tafel mit Stellen)?
  Zuerst ein Festkreis (Advent bis Epiphanias), das ganze Jahr danach.
- **Löhe, Haus-, Schul- und Kirchenbuch (Erster Theil, 4. Aufl.): die Erklärung zum Katechismus.**
  Entschieden: nur unter Wort › Lehre, nicht in der Stillen Zeit. Auf der Seite jedes Hauptstücks ein
  eingeklapptes Feld „Erklärung von Wilhelm Löhe“ mit Fragen und Antworten; Fragen zum ganzen Katechismus
  auf der Übersichtsseite der Lehre. Beginn mit „Einleitende Fragen zum ersten Hauptstück“ (Foto S. 31,
  Nr. 17 ff.). Der Text kommt als bereinigter Export, nicht aus der Fraktur abgelesen.
  **Stand 14.10.2026 (1.6.0):** Die Fragen und Antworten zu den Hauptstücken (Nr. 1–769) sind eingebaut,
  nach der Ausgabe Stuttgart 1845 (Digitalisat der Bayerischen Staatsbibliothek), nicht nach der 4. Auflage.
  Wort-Erklärungen, Spruchkatechismus, Rosinus und Kindergebete sind nicht übernommen. Einige Stellen, an
  denen die Texterkennung unleserlich war, sind nach dem Sinn ergänzt und sollten am Scan geprüft werden:
  Nr. 34 („zum Lager“), 88, 131, 136, 161 („Kinder“), 238, 244, 256, 259, 272, 273 („Herrschaft“), 298,
  308, 345 („Vereinigung“), 461, 523, 584, 589, 619 („geschehenden“), 697 („am 11.“), 730, 736; dazu die
  Stellenangaben Luc. 24 (Nr. 246, 248; Scan: 26) und Luc. 1 (Nr. 563; Scan: 2).
- **„Lehre und Wehre“:** Vorschlag B (Überschrift über den lutherischen Bekenntnissen im Konkordienbuch,
  mit einem Satz zu Walthers Zeitschrift); der Bereich selbst heißt weiter „Lehre“. Noch nicht entschieden.
- Zur Schrift der App siehe oben: erst vor dem Druck der Visitenkarten.

## Mögliche Neuerungen (Ideen, nicht beschlossen)

- **Abgleich zwischen iPhone und iPad** (beschlossen am 20.11.2026: Weg 1, eigenes Henoch-Konto).
  - **Stufe 1, gebaut, aber zurückgestellt:** am 20.11.2026 als 1.44.0 auf `vorschau`, am 22.11.2026 auf
    Wunsch von Andreas wieder herausgenommen, damit „Schreibfeld vergrößern“ auf die Vorschau kann. Der
    Code ist vollständig im Commit `053802d`; zum Wiederaufnehmen diesen Commit auf `vorschau` holen
    (`git cherry-pick 053802d`), Version neu vergeben, Verlauf anpassen.
    Inhalt: „Sicherung zusammenführen“ unter Deine Daten neben
    „Alles durch die Sicherung ersetzen“. Reine Funktion `mergeStores` in `src/domain/merge.ts`,
    `store.previewMerge`/`store.mergeBackup`. Regeln: Tage, Arena, Winter-Arc-Zeilen je Eintrag ganz, der
    neuere `updatedAt` gewinnt (Gleichstand: dieses Gerät); Einstellungen vom zuletzt geänderten Profil;
    Leseplan je Spur die weitere Stelle (Regel 6); Gewohnheiten, Erhörungen, Abendbrunnen-Treffen,
    Katechismus, Dogmatik (gelesen, Notizen), „Diesmal nicht“ als Vereinigung. Grenze: Löschen wird nicht
    übertragen.
  - **Stufe 2:** Löschmarkierungen (gelöschte Einträge als Markierung statt sofort entfernt) und `updatedAt`
    je Bereich des Profils, damit Einstellungen nicht als Ganzes gewinnen.
  - **Stufe 3, Henoch-Konto:** freiwillig, Ende-zu-Ende verschlüsselt (Regel 10). Konto = zufälliger
    Schlüssel, gezeigt als 24 Wiederherstellungswörter (zum Ausdrucken), kein Name, keine E-Mail. Daraus per
    HKDF ein Anmelde- und ein Verschlüsselungsschlüssel (WebCrypto, AES-GCM, keine Bibliothek). Server
    speichert je Eintrag nur: Konto, gehashten Schlüssel, Folgenummer, verschlüsselten Inhalt, gelöscht.
    Abgleich beim Öffnen, beim Zurückkehren und kurz nach dem Speichern: holen seit Folgenummer N,
    zusammenführen mit `mergeStores`, Geändertes senden. Anzeige nüchtern („Zuletzt abgeglichen …“).
    „Konto löschen“ entfernt alles auf dem Server (Regel 11). Dienst unter `sync.henoch.app`.
  - **Offen (Andreas):** Gebetskammer-Reflexion abgleichen oder nur auf dem Gerät (Regel 9)? Betrieb:
    Cloudflare Worker mit D1 (Empfehlung) oder eigener Server in Deutschland? Geräte verbinden per QR-Code
    (eingebaute Bibliothek, Ausnahme zu Regel 10) oder nur Wörter? Datenschutzerklärung ergänzen.
- **Passionszeit** als zweite Gelegenheit für die Wüstenzeit (Aschermittwoch bis Karsamstag, Matthäus 4,1).
