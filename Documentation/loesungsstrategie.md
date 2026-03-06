# Lösungsstrategie
## Architekturwahl:
Aufgrund der Qualitätsanforderungen und der Konzepte, welche im Zuge des Moduls erlernt wurden, wurde folgende Architektur gewählt:
- Frontend: Single Page Application (SPA) mit Angular
- Backend: REST mit Express
- Persistenz: MongoDB
- Authentifizierungsmethode: JSON Web Token
- Testing: TestBed + Vitest

## Architekturprinzipien
Grundsätzlich wurde sich an dem Angular Tutorial, welches vom Dozenten zur Verfügung gestellt wurde, orientiert.
Es wurde auch darauf geachtet, Clean Code Regeln, wie zum Beispiel `Separation of Concerns` etc. einzuhalten.
Der Server wurde nach `RESTful API Design` aufgebaut.


## Erreichen der Qualitätsziele
| Qualitätsziel     | Kurzbeschreibung                                                  | Lösungsansatz                                                                                                                                                                                                                                                                                                        |
|-------------------|-------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Responsive Design | Das Technologie-Radar soll den gängigen Responsive Regeln folgen.| Es wird Angular Material verwendet. Die einzelnen Komponenten von Angular Material ermöglichen eine Anpassung an die verschiedenen Bildschirmgrössen. Weiterhin wird mit der Funktion von Google Chrome gearbeitet, welche die Bildschirmgrössen von verschiedenen Geräten simuliert um die Funktionalität zu testen |                                                                                       |
| Performance       | Das Technologie-Radar soll die Seiten möglichst schnell laden     | Einerseits wird die Seite als Single Page Application aufgesetzt. Das fördert eine performante Benutzeroberfläche ohne vollständige Seitenloads. Weiterhin werden Zugriffe auf das Backend asynchron ausgeführt um Wartezeiten zu sparen.                                                                            |
| Logging           | Alle Anmeldungen sollen geloggt werden.                           | Es werden alle wichtigen Ereignisse auf dem Backend geloggt.                                                                                                                                                                                                                                                         |
| Testing           | Die wichtigsten Funktionen sollen getestet werden.                | Es werden für das Testing verschiedene Lösungsansätze angewendet. Dabei wird die Anwendung mit automatisierten Unit- und Integrationtests sowie End-to-End-Tests getestet                                                                                                                                            |
