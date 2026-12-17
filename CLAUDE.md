# CLAUDE.md – Dauerhafte Regeln für „Henoch" (früher „Tagzeiten")

Diese Regeln gelten für jede Zeile Code und jeden Text in der App. Wenn eine Anforderung mit ihnen kollidiert, halte an und frage.

## Gesetz und Evangelium

1. **Jede Selbstprüfung endet im Zuspruch.** Wo die App zur Prüfung auffordert (Abendprüfung, Beichte im vierfachen Kranz), folgt immer ein Vergebungswort (z. B. 1. Joh 1,9, Absolution). Eine Prüfung ohne anschließenden Zuspruch ist ein Fehler.
2. **Gottes Wort steht vorn, der Vorsatz hinten.** Die Reihenfolge in allen Abläufen ist: Wort → Gebet → Ausrichtung. Nie beginnt ein Ablauf mit Zielen, Plänen oder Selbstprüfung.
3. **Rückschau ist nicht Beichte.** Die abendliche Rückschau auf die drei Vorsätze („Was ist geschehen?") und die Prüfung am Dekalog („Wo bin ich schuldig geblieben?") sind zwei getrennte Schritte in dieser Reihenfolge, nie vermischt. Ein nicht erreichtes Ziel ist keine Sünde und wird nie so behandelt.

## Ordnung des Lebens

18. **Die Reihenfolge gilt immer: Gott, Familie (Haus), Gemeinde, Arbeit, ich.** Wo die App Lebensbereiche nennt, ordnet oder gegeneinander abwägt, steht das Haus vor der Gemeinde und die Gemeinde vor der Arbeit. Das gilt auch für übernommene Pläne; Abweichungen werden angepasst und im Kopf der Quelldatei vermerkt.

## Keine Leistungsmechanik

4. **Keine Serienzähler (Streaks), keine Ketten, keine Abzeichen, keine Punkte, keine Ranglisten.** Auch nicht „dezent". Fortschritt wird dokumentiert (Kapitel gelesen, Katechismusstücke auswendig, Stille Zeiten in 30 Tagen), aber nie als Leistung bewertet.
5. **Keine roten Markierungen für Versäumtes.** Fehlende Tage sind neutral grau, nicht rot. Die Akzentfarbe Rot ist für liturgische Rubriken reserviert.
6. **Kein Rückstand.** Der Leseplan läuft nach Fortschritt, nicht nach Datum. Wer drei Tage aussetzt, macht beim nächsten Abschnitt weiter. Es gibt nie „Du bist 12 Kapitel im Rückstand".
7. **Benachrichtigungen (später) nie mit Schuldgefühl.** Kein „Du hast gestern nicht gebetet". Erlaubt ist eine Erinnerung an die Zeit, nicht an ein Versäumnis.
8. **Kurzformen sind vollwertig.** Jede Ordnung hat eine Kurzform. Wer sie betet, hat die Ordnung erfüllt; die App behandelt das nicht als „teilweise".

## Privatsphäre

9. **Sünden werden nie gespeichert.** Es gibt kein Eingabefeld für Sündenbekenntnis, weder in der Abendprüfung noch im vierfachen Kranz. Die Oberfläche sagt an dieser Stelle: „Wird gebetet, nicht notiert." *Ausnahme auf ausdrücklichen Wunsch (25.10.2026):* die Reflexion in der Gebetskammer. Nur dort darf Sünde und Schwäche aufgeschrieben werden, um zu erkennen, wie der Heilige Geist verändert; die Frage nach dem Boden des Feindes endet mit 1. Joh 1,9 (Regel 1). Die Einträge liegen nur auf dem Gerät (Regel 10). Überall sonst gilt die Regel unverändert.
10. **Lokal zuerst.** Alle Einträge liegen standardmäßig nur auf dem Gerät (IndexedDB). Eine spätere Synchronisierung ist opt-in und Ende-zu-Ende verschlüsselt. Keine Analytik, keine Tracker, keine Drittanbieter-Skripte außer Schriften. *Ausnahme auf ausdrücklichen Wunsch (23.10.2026):* die Bibliothek `pdf-lib`, in die App eingebaut (nichts wird von außen geladen), für den PDF-Export.
11. **Export gehört dem Nutzer.** Jederzeit vollständiger Export als Markdown und JSON, und vollständiges Löschen.

## Texte und Urheberrecht

12. **Nur gemeinfreie Texte einbetten:** Lutherbibel 1912, Luthers Kleiner Katechismus in traditioneller Fassung, Lieder vor 1900 (Herman, Alber, Gerhardt, Niege), Gebete lutherischer Verfasser vor 1900 (z. B. Habermann, Arndt), wortgetreu. **Keine** Texte aus Luther 2017, Luther 1984, dem Evangelischen Gesangbuch in moderner Bearbeitung oder anderen geschützten Ausgaben. *Ausnahme auf ausdrücklichen Wunsch (30.09.2026):* das Nizänische Glaubensbekenntnis in der heutigen ökumenischen Fassung im Anhang „Die drei Bekenntnisse“.
13. **Keinen vollständigen Bibeltext einbetten.** Die App nennt Bibelstellen nur als Text, ohne Links. Die gedruckte Bibel ist das führende Element; der Nutzer liest auf Papier mit Farbstiften.
14. Die Lesemethode stammt von **Hanniel Strebel** („Überblick: Hanniel zum Lesen der Bibel", hanniel.ch, 31.08.2026). In der App mit Quellenangabe nennen, in eigenen Worten beschreiben, nicht wörtlich übernehmen.

## Sprache und Ton

15. Oberfläche vollständig auf **Deutsch**, Anrede **du**. Code, Bezeichner und Kommentare auf Englisch.
16. Ton: nüchtern, warm, männlich ohne Pose. Kein Motivationsvokabular („Du schaffst das!", „Level up"), keine Emojis in der Oberfläche. Luthers Sprache darf stehen bleiben („flugs und fröhlich geschlafen").
17. Buttons sagen, was passiert („Stille Zeit abschließen", nicht „Fertig!").
19. **Fürwörter für Gott groß:** In eigenen Texten (App, Homepage, Artikel) werden Fürwörter groß geschrieben, wenn sie sich auf Gott, Jesus Christus oder den Heiligen Geist beziehen („Seine Güte“, „Er“, „Ihm“). Sonst nicht. Wörtliche Zitate (Lutherbibel 1912, Katechismus, Lieder, Gebete) bleiben wie in der Quelle.

## Arbeitsweise in Claude-Sitzungen

Am 06.10.2026 aus der ersten, langen Sitzung übernommen, damit jede neue Sitzung damit weiterarbeiten kann.

- **Zweig:** Gearbeitet und gepusht wird auf `claude/focused-pascal-sol6ng`. Vor Beginn `main` hineinholen (`git fetch origin main && git merge origin/main`). Gibt eine Sitzung einen anderen Zweig vor, gilt dasselbe: zuerst `main` hineinholen.
- **Veröffentlicht wird nur von `main`** (seit 22.10.2026): Live geht eine Änderung über einen PR nach `main`, den Andreas freigibt. Vorher veröffentlichte auch der Arbeitszweig, und zwei Sitzungen hätten sich beinahe gegenseitig überschrieben. Nach dem Merge den Arbeitszweig wieder auf `main` bringen.
- **Vorschau** (seit 22.10.2026): Was Andreas vor dem Livegang auf dem Handy testen will, kommt auf den Zweig `vorschau` (vorher `main` hineinholen). Ein Push dorthin baut über `main` die Vorschau unter https://mein.henoch.app/vorschau/ neu, installierbar als „Henoch Vorschau“, mit eigener Datenbank (`'tagzeiten-vorschau'`, Build mit `PREVIEW=1`); die App selbst bleibt unverändert. Live geht es danach wie immer über einen PR nach `main`.
- **Was direkt, was erst in die Vorschau** (festgelegt am 22.10.2026): *Fehler und Kleinigkeiten* (ein Darstellungsfehler, ein Tippfehler, eine kleine Korrektur an Vorhandenem) werden direkt in der App behoben, über einen PR nach `main`. *Größere Neuerungen* (ein neues Modul, ein neuer Ablauf, neue Einstellungen, Änderungen an Daten) kommen immer erst auf `vorschau`. Dort testet Andreas; erst wenn er es freigibt, geht es über einen PR nach `main` live. Im Zweifel ist es eine Neuerung. Wer eine Neuerung ohne Freigabe nach `main` bringt, ist der Fehler.
- **Nur eine Neuerung auf der Vorschau** (festgelegt am 23.10.2026): Auf `vorschau` liegt immer nur eine Neuerung. Eine neue fängt Claude erst an, wenn die vorige freigegeben (PR nach `main` gemergt) oder verworfen ist. Kommt beim Testen ein neuer Wunsch, fragt Claude zuerst: „Gehört das zur laufenden Neuerung oder ist es eine eigene?“ Was zur laufenden gehört (eine Korrektur, ein fehlender Teil), kommt mit auf `vorschau`; eine eigene Neuerung kommt in `docs/backlog.md` und wartet. Fehler an Vorhandenem gehen davon unberührt direkt über einen PR nach `main`.
- **Versionen von `main` und `vorschau`** (festgelegt am 23.10.2026): Ein Fix auf `main` hebt nur die letzte Stelle der Live-Version (1.22.1 → 1.22.2), auch wenn auf `vorschau` schon höhere Nummern stehen. Gehört der Fix auch zu etwas, das auf `vorschau` liegt, wird er dort nicht noch einmal gebaut: Nach dem Merge nach `main` wird `main` in `vorschau` geholt. Dabei behält `vorschau` seine höhere Version in `package.json` und `package-lock.json`; im Verlauf (`src/content/changelog.ts`) steht der Eintrag des Fixes unter den Einträgen der Vorschau, nach Nummer geordnet. Bei der Freigabe springt `main` dann auf die Version der Vorschau. Alles auf `vorschau` geht nur gemeinsam live; darum Neuerungen lieber oft und in kleinen Portionen freigeben.
- **Freigabe einer Neuerung:** Nach dem Test sagt Andreas nicht nur „okay“, sondern Claude geht die Prüfliste in `docs/freigabe.md` durch: zuerst `node scripts/freigabe.mjs` (automatische Parameter A1 bis A7, dazu A8 auf GitHub), dann fragt Claude die Parameter B1 bis B7 bei Andreas als Auswahlfragen ab (Werkzeug `AskUserQuestion`, nicht als Fließtext; Antworten zum Antippen, Einzelheiten in `docs/freigabe.md`). Erst wenn alle erfüllt sind, öffnet Claude den PR `vorschau` → `main` mit der ausgefüllten Liste; zusammengeführt wird nur von Andreas. Ein nicht erfüllter Parameter hält die Freigabe an.
- **Nie umbenennen:** den Namen der Datenbank (`'tagzeiten'` in `src/data/db.ts`) und `BACKUP_FORMAT` (`'tagzeiten'` in `src/domain/backup.ts`). Sonst findet die App die Einträge und alte Sicherungen nicht mehr.
- **Die App startet immer auf „Heute“**, auch am Sonntag.
- **Vor jedem Push:** `npx vitest run`, `npm run build` (prüft auch die Typen) und `npm run build:demo`. Schlägt etwas fehl, wird nicht gepusht.
- **Jede sichtbare Änderung bekommt eine Version:** Nummer in `package.json` und `package-lock.json` anheben, Eintrag oben in `src/content/changelog.ts`, in den Worten der App. Bei einer neuen Nebenversion (0.x.0) auch die Versionsmuster in `src/features/settings/SettingsPage.test.tsx` anpassen. Commit-Titel auf Deutsch, mit der Version in Klammern, z. B. „Sonntag: … (0.36.0)“.
- **Demo:** Nach dem Push `npm run build:demo` und beide Dateien unter ihrer bisherigen Adresse neu veröffentlichen: `dist-demo/tagzeiten-demo.html` unter https://claude.ai/artifact/E78ZqtEoD8Mhv7ADGAr39F und die Sonntagsvorschau `dist-demo/tagzeiten-demo-sonntag.html` (Uhr auf dem kommenden Sonntag, Sonntagsruhe eingeschaltet) unter https://claude.ai/artifact/WvrdSzyrsMFU2oMUu4Lnkb. In einer neuen Sitzung jedes Artefakt vorher einmal lesen.
- **iPhone und iPad** (seit 12.12.2026): `docs/geraete/index.html` ist ein Rahmen (iPhone SE, 17, Air, 17 Pro Max, dazu iPad mini, iPad und iPad Pro 13″) mit nachgebildeter Tastatur, hell oder dunkel; die App läuft darin als `app.html` und bekommt ihr Erscheinungsbild über `data-theme` am `<html>`. Andreas will beim Weiterarbeiten die App darin sehen. Darum nach dem Neuveröffentlichen der Demo auch den Rahmen neu veröffentlichen: Artefakt https://claude.ai/artifact/Cm5hw1FBQ9eJUVkLNRoQeL (Slug `5f3c26b0-d811-4e43-817f-a1612d97c9c1`), mit `docs/geraete/index.html` als `index.html` und `dist-demo/tagzeiten-demo.html` als `app.html`. In einer neuen Sitzung vorher die Version mit `get_artifact` lesen.
- **Bibeltexte** Wort für Wort gegen Luther 1912 prüfen (README, Paket `xmlbible-lut1912`; die Pipeline auf GitHub prüft mit `LUT1912_DIR`). In Psalm 62,2 ist die digitale Ausgabe fehlerhaft.
- **Geistliche Texte** wie Gebete oder Andachten schreibt Claude nicht selbst; Bibelworte und gemeinfreie Texte nach Regel 12 sind erlaubt. Fehlt ein Text, steht ein Platzhalter `[TEXT VON ANDREAS: …]`.
- **Vorschläge für Andachtsliteratur** nur von lutherischen Verfassern.
- **Dogmatik (Pieper):** Der Text liegt in `data/dogmatik/band-1.json` bis `band-3.json`, erzeugt von `scripts/dogmatik/build.mjs` aus `reference/pieper/`. Von Hand durchgesehene Tage tragen `"geprueft": true` und bleiben beim Neuaufbau erhalten; Berichtigungen über `reference/pieper/durchsicht/` und `scripts/dogmatik/durchsicht.mjs` (Ablauf in `reference/pieper/README.md`). Nichts aus dem Gedächtnis ergänzen; Stand und offene Punkte in `docs/backlog.md`. **In der App ausgeschaltet** (`__DOGMATIK__` in `vite.config.ts`, an in Tests und Vorschau), bis alle Tage durchgesehen sind; einschalten nur, wenn Andreas es sagt. Vorschau: `npm run build:demo:dogmatik`, `dist-dogmatik/henoch-dogmatik-vorschau.html` unter https://claude.ai/artifact/BJGMbjqEb3N5asAEhDPetD.
- **Sprache:** gutes, natürliches Deutsch, kein übersetztes Deutsch. Lange Wörter in schmalen Spalten mit Silbentrennung.
- **Kleine Diffs:** keine Datei als Ganzes neu formatieren.
- **Limit sparen:** Screenshots nur, wenn eine Darstellung wirklich geprüft oder gezeigt werden muss. Keine stündlichen Erinnerungen. Für ein neues Thema eine neue Sitzung; das Wissen steht hier und in `docs/backlog.md`.
- **Weitere Artefakte:** „Henoch am Sonntag“ (Hilfe für das Haus und Gebetsgang als eigene Seite, Quelltext nicht im Repository): https://claude.ai/artifact/UiZea7Krxu37ectiXBU9YC · Entwurf der Widgets: https://claude.ai/artifact/5NL6udynWnCejjAorL6grt · „Henoch Listenmuster“: https://claude.ai/artifact/Dmbq6dK5V7imyq9GJDKY7V · Anleitung „Henoch Schritt für Schritt“ (Quelle und Paket für die Homepage in `docs/anleitung/`): https://claude.ai/artifact/5X8JZdiDqBTHc1NeXrKQds
