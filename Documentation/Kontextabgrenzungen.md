# Kontextabgrenzung
Dieses Kapitel zeigt die Grenzen des Technologie-Radars auf und welche externen Systeme sowie Akteure mit dem Technologie-Radar interagieren.
## Fachlicher Kontext
Das Technologie-Radar wird von Benutzern beispielsweise einer Firma verwendet, um Technologien festzuhalten, darzustellen und einzusehen.

Folgende Akteure interagieren mit dem System:

| Akteur / System | Beschreibung                                      | Interaktion                                                         |
|-----------------|---------------------------------------------------|---------------------------------------------------------------------|
| Mitarbeiter     | Person, welche das Technologie-Radar einsehen kann| Anzeigen von Technologien. Kann aber nicht bearbeiten oder erfassen |
| CTO             | Person, welche das Technologie-Radar pflegt| Erfassen, anzeigen und bearbeiten von Technologien und Benutzern    |

## Technischer Kontext
Das Technologie-Radar besteht aus mehreren Komponenten und kommuniziert über folgende Schnittstellen:

| System          | Beschreibung                                                  | Schnittstelle |
|-----------------|---------------------------------------------------------------|---------------|
| Browser         | Über den Browser kann man auf das Technologie-Radar zugreifen | HTTP          |
| MongoDB         | Datenbank für die Persistierung von Daten.                    | NoSQL         |



