---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-02T20:45:00-05:00"
type: resource
summary: "Ein quelloffenes, browserbasiertes Klassenzimmer für Remote-Labore: Studierende kommen über einen Link hinein, teilen an einer Station echte Geräte und arbeiten gemeinsam in Räumen, mit einem lokalen Entwicklungsserver, über den ein KI-Agent das Labor baut und ein Tutor-Agent den Studierenden während der Sitzung antwortet."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
translation_of: resources/edrys-lite
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

**edrys-Lite** ist ein Klassenzimmer für Remote-Labore, das vollständig im Browser läuft. Eine [[teacher-role|Lehrkraft]] schreibt eine Klasse als `lab.yml`-Datei, die ihre Räume, Stationen und Module benennt; Studierende öffnen einen Link, und wer die Station hält, teilt echte Geräte – einen Arduino, einen Roboter, ein serielles Messgerät – über eine Peer-to-Peer-Verbindung mit allen im Raum. Auf einem Server ist nichts zu installieren, es gibt keine Datenbank und kein Konto: Die Identität ist ein im Browser erzeugtes Schlüsselpaar, und der Zustand der Klasse wird mit einem CRDT synchronisiert, damit zwei Studierende, die denselben Code bearbeiten, einander nicht überschreiben.

Wo ein Netzwerk WebRTC blockiert, kann die Klasse auf einen WebSocket-Relay ausweichen; das ist das eine Stück Infrastruktur, das eine Einrichtung möglicherweise selbst betreiben muss.

## Was Sie damit tun können

Eine **Station** ist ein Browser-Tab, der an Hardware angeschlossen ist. Ein **Raum** gruppiert Studierende und lässt sich verschieben, in Breakouts aufteilen oder sperren, sodass nur die Lehrkraft Personen zwischen Räumen bewegt. Ein **Modul** ist ein Bereich – ein Editor, ein Terminal, ein serieller Plotter, eine Videofläche, ein Quiz –, und Module sprechen über eine kleine Echtzeit-API miteinander, sodass Messwerte einer Station im Diagramm einer studierenden Person erscheinen und deren Code auf dem Board der Station laufen kann. Das Projekt liefert eine Bibliothek von Modulen und Laborschablonen: Embedded Systems für einen Kurs an der TU Bergakademie Freiberg, ROS2-Robotik, einen Web-Serial-Starter und eine Arduino-Alvik-Vorlage.

Damit ist es ein [[virtual-labs|Remote-Labor]] für die Klassen, die tatsächlich Geräte haben, aber nicht genug davon, und kein [[simulation|Simulator]]. Die Apparatur bleibt real; online wandern nur der Labortisch, die Warteschlange und der Raum.

### Die beiden Agenten

Das Projekt hat Ende 2026 eine KI-Ebene hinzugefügt, und die beiden Agenten sind bewusst asymmetrisch.

Ein **Lehrkraft-Agent** läuft im lokalen Entwicklungsserver (`edrys-dev`) und ist Ihr eigener Coding-Agent – Claude Code oder Copilot –, der über MCP verbunden wird. Er bearbeitet `lab.yml` und Ihre Module aus einem Chatfenster, das neben der laufenden Klasse angedockt ist, und er kann die laufende Klasse lesen: Räume, Nutzende, welches Modul welche Nachricht gesendet hat und die Fehler aus Ihrem eigenen Code. Eine Schaltfläche „Ausführen“, die an nichts angeschlossen ist, wird als Nachricht sichtbar, die nie ankam, statt als Vermutung aus der Konfiguration.

Ein **[[pedagogical-agent|Tutor-Agent]]** wird Studierenden mit einer Schaltfläche in der Klassenleiste angeboten. Er beantwortet Fragen zum Labor in der Sprache der studierenden Person, gibt Hinweise statt Lösungen und liest die aktuelle `lab.yml` sowie das, was die Module im Raum dieser Person teilen. Eine `tutor.md` neben der Labordatei steuert ihn – „Aufgabe 2 dreht sich um die Verzögerungswerte, nenne die Zahlen nicht“ –, und Studierende bekommen diese Datei nie zu sehen.

Jede Frage startet einen eigenen Prozess ohne Werkzeuge, ohne MCP-Server und ohne Ihre Einstellungen, in einem leeren Ordner, sodass eine studierende Person über den Tutor nicht an Ihre Dateien oder Ihre Shell gelangen kann. Bei Agenten ohne einen einzigen Schalter „keine Werkzeuge“ deaktiviert der Server jedes Werkzeug einzeln und verwirft jede Antwort, die trotzdem eines benutzt hat. Ratenbegrenzungen gelten je studierender Person und Stunde sowie je Klasse, der Chat ist zwischen Browser und Lehrkraft-Tab verschlüsselt, und Studierende erfahren, dass eine KI antwortet und dass die Lehrkraft das Gespräch lesen kann.

## Für wen es gedacht ist

Kurse, die bereits Geräte besitzen und nicht alle daran arbeiten lassen können: Embedded Systems, Robotik, Regelungs- und Messtechnik, und die schulische Variante desselben Problems, bei der ein einziger Arduino eine Klasse versorgt. Es ist auch für Entwicklerinnen und Entwickler gedacht, die Labormodule statt einer Plattform bauen wollen – die Module sind gewöhnliche Webkomponenten, und die Klassendatei ist ein kurzes YAML-Dokument.

## Anmerkungen und Einschränkungen

Die Software ist kostenlos unter der Mozilla Public License 2.0. **Die Agenten sind nicht im selben Sinn kostenlos**: Jede Frage verbraucht Guthaben auf dem Konto, mit dem der Agent angemeldet ist, und eine Klasse auf einem persönlichen Claude- oder [[generative-ai|ChatGPT]]-Tarif zu beantworten kann gegen dessen Bedingungen verstoßen, sodass eine Klasse einen API-Schlüssel braucht. Der Tutor benötigt Node.js 20 oder neuer und einen lokalen Coding-Agenten, was bedeutet, dass der Rechner der Lehrkraft Teil des Klassenzimmers ist – der Tab muss geöffnet bleiben, während Studierende arbeiten.

Die Grenzen sind ehrlich benannt. Der Tutor kann den Bildschirm oder das Terminal einer studierenden Person nicht sehen und bittet deshalb darum, Ausgaben einzufügen. `tutor.md` ist kein geheimer Speicher, denn eine hartnäckige studierende Person kann den Tutor dazu bringen, die Datei zu wiederholen. Beide Agenten machen Fehler, und das Projekt sagt das auch: Testen Sie das Labor zuerst als studierende Person in einem zweiten Browser, lesen Sie jeden Code, den ein Agent geschrieben hat, bevor er an einer Station läuft, und beobachten Sie die Fragen in den ersten Sitzungen.

Die Plattform selbst ist in einem Konferenzbeitrag beschrieben – Dietrich, Zug, Aubel und Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, in Auer et al. (Hrsg.), Smart Technologies for an All-Electric Society (STE 2025), Springer, S. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Dieser Beitrag ist nicht frei zugänglich, deshalb stammt alles oben aus der Dokumentation, den Repositories und dem Blog des Projekts; sein Abstract beschreibt dieselbe Architektur – WebRTC als Transport, Yjs für den verteilten Zustand, das serverlose Design, das mit Skalierbarkeit und Resilienz begründet wird, und die gemeinsame Nutzung von Modulen als OER.

## Warum es neben virtuellen und Remote-Laboren gehört

Es ist eine konkrete Umsetzung der Anordnung, die die Literatur immer wieder beschreibt und selten baut: echte Apparatur, Fernzugriff, mehrere Studierende an einem Aufbau, kein Server, der gepflegt werden muss. Es trägt auch die [[pedagogy|Pädagogik]] auf dieselbe Weise wie ein Labortisch – die Gestaltungsarbeit steckt in der Klassendatei und den Aufgaben, nicht in der Plattform –, und genau diese Lücke benennt die [[meta-analysis-systematic-review|Scoping-Review]] zu Remote-Laboren. Und es setzt die [[llm|LLM]]-Unterstützung dort, wo diese Literatur am dünnsten ist, nämlich in der Laborsitzung statt daneben, mit einer ausdrücklichen Trennung zwischen dem Agenten, der baut, und dem Agenten, der hilft.
