# Dokumentation

---

# Ausführung
Wenn das ganze Repository geladen wurde, kann die Applikation direkt mittels Docker gestartet werden:

`docker compose up -d --build`


# Einführung und Ziele
Im Zuge der Blockwoche "Web Programming Lab" war die Aufgabe ein Projekt nach der Blockwoche umzusetzen.
Ich habe mich für das Technologie-Radar entschieden.

## Übersicht der Anforderungen
Das Ziel des Projektes ist, ein Projekt-Radar zu implementieren.
Für das Technologie-Radar sind bereits genaue Anforderungen gegeben.

| Nr | Titel                                     | Beschreibung                                                                                                                                                                          | Prio   |
|----|-------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------|
| 1  | Anmelden Technologie-Radar-Administration | Als CTO oder Tech-Lead kann ich mich an der Technologie-Radar-Administration anmelden, damit ich Technologien im Technologie-Radar verwalten kann.                                    | Could  |
| 2  | Technologie erfassen                      | Als CTO kann ich eine neue Technologie erfassen, damit ich diese anschliessend publizieren kann.                                                                                      | Must   |
| 3  | Technologie entwerfen und später publizieren                                       | Als CTO kann ich erfasste, aber noch nicht publizierte, Technologien publizieren, damit diese auf dem Technologie-Radar erscheinen und entsprechend für Mitarbeiter einsehbar werden. | Should |
| 4  | Technologie ändern                                       | Als CTO kann ich erfasste Technologien ändern, um z.B. fehlerhafte Daten oder nicht mehr passende Informationen zu ändern.                                                            | Should |
| 5  | Technologie-Einordnung ändern                                       | Als CTO möchte ich die Einordnung von einer Technologie ändern, um die Relevanz der Technologie für das Unternehmen anders einstufen zu können.                                       | Should |
| 6  | Technologien anzeigen                                       | Als Mitarbeiter kann ich im Technologie-Radar-Viewer die Technologien resp. den Technologie-Radar einsehen.                                                                           | Must   |
| 7  | Anmelden am Technologie-Radar-Viewer                                       | Als Mitarbeiter kann ich mich am Technologie-Radar-Viewer anmelden, damit ich die Technologien resp. der Technologie-Radar des Unternehmens einsehen kann.                            | Could  |
*Quelle: https://github.com/web-programming-lab/web-programming-lab-projekt/blob/main/Technologie-Radar.md*

Die kompletten Anforderungen mit Akzeptanzkriterien können über die oben genannte Quelle aufgerufen werden.

## Qualitätsanforderungen
Die Qualitätsanforderungen sind ebenfalls von der Aufgabenstellung vorgegeben.
Sie sind ebenfalls unter folgender Quelle zu finden: https://github.com/web-programming-lab/web-programming-lab-projekt/blob/main/Technologie-Radar.md.
Genaueres zu den Qualitätsanforderungen, wie auch das zugehörige Resultat in folgendem Kapitel:
[Mehr dazu im Kapitel Qualitätsanforderungen](Qualitaetsanforderungen.md)
# Randbedingungen
## Randbedingungen bei der Entwicklung
Grundsätzlich gab es keine harten Randbedingungen für die Entwicklung des Projektes.
Die Blockwoche behandelte das Angular-Framework. Deshalb wurde sich auch für Angular entschieden, jedoch hätte man auch
andere Frameworks verwenden können.

## Zeitliche Randbedingungen
Für das Projekt soll ungefähr 60 h aufgewendet werden mit einer Abgabefrist vom 06.03.2026.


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
# Bausteinsicht
Das System besteht aus 3 logisch getrennten Hauptbausteinen:
1. **Frontend**
- Stellt das UI dar. Es ist die Präsentationsschicht
- Ist eine SPA
- Kommunikation mit dem Backend über REST
2. **Backend**
- Bildet die Geschäftslogik
- Express REST API
- Ist für die Persistierung auf einer MongoDB zuständig
- Validierung und Authentifizierung der Benutzer
3. Datenbank
- MongoDB
- Ist für die Speicherung von Daten auf zwei Collections zuständig. Die Collections sind "Benutzer" und "Technologien"

Die Kommunikation erfolgt ausschliesslich über REST.
Das Frontend besitzt keinen direkten Zugriff auf die Datenbank. Das Frontend kommuniziert über den Server (Backend), welches wiederum mit der Datenbank kommuniziert.

## Bausteine des Frontends:
Das Frontend verfolgt Feature-First-Ansatz und ist nach diesem strukturiert und folgt einem Schichtenmodell.

1. **Components**:
- Components sind zuständig für die Darstellung und UI-Logik
- Verwenden Services für die Zugriffe auf den Server
2. **Pages**:
- Sind reine Darstellungen der verschiedenen Komponenten
3. **Dialogs**:
- Gewisse Features werden in Dialogen angezeigt. Beispielsweise das Hinzufügen oder anpassen von Technologien.
- Diese werden für die Übersichtlichkeit klar von den Komponenten getrennt.
4. **Services**:
- Enthalten die fachliche Logik um mit dem Server zu kommunizieren
- Stellen Observables bereit
5. **Guards**:
- Schützen bestimmte Routen vor unbefugtem Zugriff
- Sie prüfen die Authentifizierung und die Rollen
- Sie stellen sicher, dass nur eingeloggte Benutzer überhaupt Zugriff auf die Hauptanzeige haben.
6. **Interceptors**:
- Fügen automatisch JWT-Tokens zu den Requests im Header hinzu
7. **Models**:
- Sind Typendefinitionen beispielsweise von Technologien oder Benutzer
- Sie dienen als Schnittstelle zur Strukturierung von Daten

Diese Aufteilung stellt sicher, dass UI-Logik, Geschäftslogik und Kommunikationslogik voneinander getrennt sind.

## Bausteine des Backends:
Das Backend verfolgt ebenfalls einen klaren Schichtenansatz und wurde wie folgt umgesetzt:
1. **Routes**
- Definiert die API-Endpunkte
- Leiten Requests an die zuständigen Controller weiter
2. **Controller**
- Enthalten Geschäftslogik
- Validieren Input
- Sind für die Kommunikation mit der Datenbank (MongoDB) zuständig
3. **Middlewares**
- Querschnittliche Funktionen:
  - `auth.middleware.js`: Authentifiziert die eingeloggten Benutzer
  - `error-handler.middleware.js`: Ist für das Errorhandling zuständig
  - `logger.middleware.js`: Loggt bestimmte Vorgänge
  - `role.middleware.js`: Überprüft die Rollen der eingeloggten Benutzer.

Diese Trennung wurde so gemacht, weil sie Wartbarkeit und Erweiterbarkeit fördert.

## Systemübersicht
In folgender Systemübersicht soll verdeutlicht werden, wie die verschiedenen Systeme miteinander kommunizieren.
![Overview](/Documentation/images/diagram_images/overview.svg)

*Abb. 1: Gesamtübersicht des Systems*

---

![Level1](/Documentation/images/diagram_images/level1.svg)

*Abb. 2: Level 1: Whitebox Frontend*

---

![Level2](/Documentation/images/diagram_images/level2.svg)

*Abb. 3: Level 2: Whitebox Features*

---

Die Blackboxes wurden im vorherigen Kapitel konkret beschrieben.


## Aufbau des Quellcodes
### Frontend:
Beim Frontend wurde sich grundsätzlich ein Feature-First-Ansatz gewählt. Das bedeutet, dass der Code nach fachlichen Features organisiert wurde.

### Dateiverzeichnis:
```
.
├── app
│   ├── app.config.ts
│   ├── app.html
│   ├── app.ts
│   ├── config
│   │   ├── radar.config.ts
│   │   └── routes.config.ts
│   └── features
│       ├── auth
│       │   ├── dialogs
│       │   │   └── login-dialog.component
│       │   ├── guards
│       │   │   ├── auth.guard.ts
│       │   │   └── role.guard.ts
│       │   ├── interceptors
│       │   │   └── auth.interceptor.ts
│       │   ├── models
│       │   │   └── auth.interface.ts
│       │   ├── pages
│       │   │   └── welcome.component
│       │   └── services
│       │       ├── auth-service.spec.ts
│       │       └── auth-service.ts
│       ├── tech-radar
│       │   ├── components
│       │   │   ├── technology-form.component
│       │   │   ├── technology-radar-diagram.component
│       │   │   └── technology-table.component
│       │   ├── dialogs
│       │   │   ├── technology-create-dialog.component
│       │   │   ├── technology-edit-dialog.component
│       │   │   └── technology-edit-ring-dialog.component
│       │   ├── models
│       │   │   ├── radar-quadrant.ts
│       │   │   ├── radar-ring.ts
│       │   │   ├── technology-edit.ts
│       │   │   ├── technology-state.ts
│       │   │   └── technology.model.ts
│       │   ├── pages
│       │   │   └── technology-radar.component
│       │   └── services
│       │       ├── technology.service.spec.ts
│       │       └── technology.service.ts
│       └── user-management
│           ├── components
│           │   ├── create-user-from.component
│           │   └── user-detail.component
│           ├── dialogs
│           │   └── add-user-dialog.component
│           ├── models
│           │   ├── user-role.ts
│           │   └── user.model.ts
│           ├── pages
│           │   └── user-management.component
│           └── services
│               ├── user.service.spec.ts
│               └── user.service.ts
├── index.html
├── main.ts
├── material-theme.scss
└── styles.css

```
### Features
Für die Aufgabenstellung wurden folgende 3 Features gewählt:
- **auth:** Kümmert sich in erster Linie um die Authentifizierung und die Login-Willkommensseite.
- **tech-radar**: Ist in erster Linie für die Darstellung, Hinzufügung und Bearbeitung des Technologie-Radars zuständig.
- **user-management**: Über das User-Management werden alle Useraccounts verwaltet. Diese sind wichtig für die Authentifizierung.

## Backend API
Das Backend wurde mit Express umgesetzt. Der Client kommuniziert mittels REST mit dem Backend.
### Dateiverzeichnis
```
Server
├── config
│   └── db.config.js
├── controller
│   ├── auth.controller.js
│   ├── technology.controller.js
│   └── user.controller.js
├── middlewares
│   ├── auth.middleware.js
│   ├── error-handler.middleware.js
│   ├── logger.middleware.js
│   └── role.middleware.js
├── package-lock.json
├── package.json
├── routes
│   ├── auth.routes.js
│   ├── technology.routes.js
│   └── user.routes.js
└── server.js
```

### Controller, Middleware und Routes
Der Server wurde grundsätzlich nach Controller, Middleware und Routes strukturiert.
- **Routes**: Die Routes sind für die Weiterleitung der Anfragen zuständig.
- **Middleware**: Die Middleware übernimmt Aufgaben, wie das Logging, die Rollen-Hilfsfunktionen, Error-Handling und Authentifizierungs-Hilfsfunktionen
- **Controller**: In den Controllern findet die wichtige Geschäftslogik statt. Sie übernehmen Aufgaben wie Datenbankkommunikation, Requests und Responses bearbeiten.
# Laufzeitsicht
Dieses Kapitel beschreibt exemplarische Szenarien zur Laufzeit. Es zeigt, wie die wichtigsten
Systemkomponenten miteinander kommunizieren. Dazu wurden Laufzeitdiagramme erstellt, welche diese
Kommunikation **grob** visualisieren.
Es werden nicht alle Use Cases genau aufgezeigt sondern nur spezifisch ausgewählte Szenarien wiedergegeben.

## Webseitenaufruf und Login-Ablauf:
1. User öffnet Website
2. User gelangt direkt auf eine Loginsicht
3. User sendet Login Request
4. Server prüft Credentials
5. JWT wird erzeugt und dieser wird an den Client zurückgegeben.
6. Client speichert Token
7. Token wird bei Requests im Authorization-Header mitgesendet
   ![Beispiel Login](/Documentation/images/diagram_images/laufzeitdiagramm_login.svg)

   *Abb. 4: Laufzeitdiagramm: Beispiel Login*

## Technologie erfassen
1. Angemeldeter CTO klickt auf "Technologie hinzufügen"
2. Er füllt das Formular aus und sendet es ab. (POST /api/technology)
3. Der Client sendet die Technologie an den Server
4. Der Server sendet die Technologie an die Datenbank
5. Die Datenbank speichert die Technologie.
6. Dem CTO wird die Technologie angezeigt.
![Beispiel Technologie erfassen](/Documentation/images/diagram_images/laufzeitdiagramm_technology.svg)

*Abb. 5: Laufzeitdiagramm: Beispiel Technologie erfassen*


## Benutzer erfassen:
1. Angemeldeter CTO klickt auf "User-Management" und "User hinzufügen"
2. Er füllt das Formular aus und sendet es ab. (POST /api/users)
3. Der Client sendet den Benutzer an den Server
4. Der Server sendet den Benutzer an die Datenbank
5. Die Datenbank speichert den Benutzer.
6. Dem CTO wird der neue Benutzer angezeigt
7. Der neue Benutzer kann sich nun mit diesen Credentials einloggen.

![Beispiel User erfassen](/Documentation/images/diagram_images/laufzeitdiagramm_user.svg)

*Abb. 6: Laufzeitdiagramm: Beispiel Benutzer erfassen*
# Verteilungssicht
Dieses Kapitel beschreibt die technische Infrastruktur, auf der das System ausgeführt wird.
Das ganze System ist grundsätzlich dockerisiert und kann mittels Docker Compose gestartet werden.

## Diagramm
![Verteilungssicht](/Documentation/images/diagram_images/verteilungssicht.svg)

*Abb. 7: Verteilungssicht*

## Beschreibung
Folgend wird beschrieben, wie sich die technische Infrastruktur zusammensetzt:
- Die beiden Hauptteile: Das Frontend und das Backend laufen auf jeweils einem Container. Diese werden zusammen mittels Docker Compose ausgeführt.
- Der Browser: Er kann das Frontend über den Container aufrufen
- MongoDB: Die Persistierung geschieht über MongoDB. Diese ist extern und ist nicht in einem Container. Die Credentials wurden separat zugesendet.

Alternativ können die verschiedenen Komponenten auch einzeln, ohne Docker, lokal gestartet werden.
# Querschnittliche Konzepte
## Codequalität
### SonarQube
Zur Sicherstellung und kontinuierlichen Verbesserung der Codequalität wurde SonarQube als statisches Analysewerkzeug eingesetzt.
Ziel war es, strukturelle Schwächen frühzeitig zu erkennen, technische Schulden sichtbar zu machen und die Wartbarkeit des Codes nachhaltig zu verbessern.
In folgender Abbildung wird die Zusammenfassung von SonarQube gezeigt:

![Zusammenfassung SonarQube](/Documentation/images/sonarqube_images/summary.png)

*Abb. 8: Zusammenfassung von SonarQube*

In folgender Abbildung wird gezeigt, wie der Code über die Zeit verbessert wurde und Issues minimiert wurden.

![Issueanzahl](/Documentation//images/sonarqube_images/issues.png)
*Abb. 9: Issues, welche über die Zeit behoben wurden*

Beispiele für Issues waren:
- Variablen readonly zu deklarieren, wenn sie nicht verändert wurden
- Leere CSS-Dateien löschen
- Nicht verwendete Imports zu löschen, die bei der Implementation vergessen gegangen sind.

### Allgemeine Codequalität
Allgemein wurde auf eine saubere Trennung (Separation of Concerns) geachtet. 
- Jede Komponente hat eine klare Aufgabe.
- Nur Services kommunizieren mit dem Backend
- Nur das Backend kommuniziert mit der Datenbank

## Sicherheitstechnische Aspekte
Als Authentifizierungskonzept wurden JWT-Token verwendet.
Sie enthalten jeweils Benutzer und Rollen. 
Die einzelnen Pfade wurden sowohl Client als auch serverseitig mit einer Rollenprüfung gesichert.
Damit das Passwort nicht als Klartext in der Datenbank gespeichert wird, wurde ein Hashing-Algorithmus verwendet.

Beispiel:
- Client: User können Buttons und Links nur sehen, für welche sie auch berechtigt sind.
- Server: Selbst wenn ein Mitarbeiter auf den "Technologie Erfassen" Dialog kommen würde, hätte er noch immer nicht die Berechtigung eine Technologie zu erfassen.

## Testing
### Backend
Das Backend wurde über End-to-End-Testing getestet. Mehr dazu im Kapitel "End-to-End-Test"

### Frontend
Das Frontend wurde mit Angular TestBed sowie Vitest getestet. Es wurde sich für Vitest entschieden, weil sich in der Recherche ergeben hatte, dass sich Vitest am besten für die gewählte Angular Version eignet.
Getestet wurden alle Komponenten und Services mit unterschiedlicher Abdeckung.
Die totale Testabdeckung ist bei ca 75 %.

Das Ziel des Testing im Frontend war es, zentrale Funktionen zu testen um so sicherzustellen, dass alles wie erwartet funktioniert.

### End to End Test
Es wurden auch End-to-End-Tests entworfen. 
Diese wurden mit dem Framework "Cypress" umgesetzt.
Dabei wurden bestimmte Grundfunktionalitäten wie "Technologie hinzufügen" getestet.

# Architekturentscheidungen
In folgender Tabelle werden wichtige Architekturentscheidungen aufgelistet und begründet.

| Titel                    | Kontext                                                                           | Entscheidung                                             |Status| Konsequenzen                                                                                                                                                                                                                    |
|--------------------------|-----------------------------------------------------------------------------------|----------------------------------------------------------|------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Datenpersistenz          | Wie sollen Daten persistiert werden?                                              | Es wurde sich für MongoDB entschieden.                   | Umgesetzt | MongoDB ist dokumentenbasiert, was eine einfache Speicherung und Visualisierung ermöglicht. Weiterhin ist das Berechtigungskonzept einfach und kann so einfach verteilt werden. Weiterhin waren bereits Vorkenntnisse vorhanden |
| Authentifizierung        | Die Entscheidung beeinflusst, wie Benutzer auf ihre Berechtigungen geprüft werden | Es wurde auf JSON Webtokens gesetzt                      |Umgesetzt| JWT ermöglichen ein einfaches Management von den Berechtigungen. Die Rollen können direkt mitgegeben werden, was die Pfadabsicherung sehr einfach macht.                                                                        |
| Strukturierung des Codes | Wie soll der Code strukturiert werden?                                            | Es wurde sich für einen Feature-First-Ansatz entschieden | Umgesetzt| Der Feature-First-Ansatz ermöglicht eine schnelle Orientierung im Code. Dadurch ist der Code besser wartbar, besser skalierbar und besser wiederverwendbar.                                                                     |
# Qualitätsanforderungen
Die Qualitätskriterien ergeben sich aus der Aufgabenstellung.
Folgende Qualitätskriterien waren gefordert:

## Responsive Design
### Kriterium
Das Technologie-Radar soll den gängigen Responsive Regeln folgen.
- Die Sicht soll für die Desktop-Ansicht optimiert sein.
- Die Sicht soll für die Tablet-Ansicht optimiert sein.
- Die Sicht soll für die Mobile-Ansicht optimiert sein.

### Resultat
Grundsätzlich ist die ganze Sicht für alle Geräte optimiert.
Die Tabelle war etwas gross für das Smartphone und für das Tablet.
Bei der Ansicht auf diesen Geräten wurde deshalb eine horizontale Scrollbar für die Tabelle verwendet.
Das Kriterium ist deshalb erfüllt.

## Performance:
### Kriterium
Das Technologie-Radar soll folgende Performance-Regeln erfüllen:
- Das Radar soll innerhalb von einer Sekunde geladen sein.

Die Einstellungen dafür sind:
- Es soll 9 Mbit/s down.
- Es soll 1.5 Mbit/s up.
- 60 ms Latency
- 0 % Package-Loss

### Resultat
Zuerst wurde in der Dev-Umgebung geprüft. Hier wurden die Werte nicht erreicht.
Es wurde anschliessend ein produktiver Build generiert, um diese Sicht zu testen.
Die Website wird in ca 0.92 Sekunden geladen.

Das Kriterium gilt deshalb als erfüllt.

![Performance Einstellungen](/Documentation//images/performance_images/performance_settings.png)

*Abb. 10: Performance Einstellungen gemäss Anforderungen*

![Performance](/Documentation//images/performance_images/perfomance.png)

*Abb. 11: Performance beim Seitenaufruf*

## Logging

### Kriterium
Alle Anmeldungen müssen aufgezeichnet werden.

### Resultat
Um dieses Kriterium zu erfüllen wurde ein Logger implementiert.
Auf dem Server wird bei jedem Loginversuch gespeichert, ob der Versuch erfolgreich war, oder nicht.
Falls er erfolgreich war, wird auch der Username gespeichert.
Die Speicherung findet nicht in der Datenbank statt, sondern im File `server.log` auf dem Server.
Das Kriterium gilt als erfüllt.

## Testing

### Kriterium
Grundsätzlich sollen alle Funktionalitäten mittels automatisierten Unit und Integrations-Tests überprüft werden.

### Resultat
Auf dem Client wurde eine Testabdeckung von ca 75 % erreicht. Optimal wären mindestens 80 %.
Weiterhin wurden End-to-End-Tests verwendet, um so einige Funktionalitäten im ganzen Produkt zu testen.
Die Testabdeckung dadurch lässt sich nicht genau ablesen.
Bei den Tests gibt es noch Luft nach oben, deshalb ist dieses Kriterium teilweise erfüllt.
# Risiken und technische Schulden
In diesem Kapitel werden die Risiken und technischen Schulden aufgeführt.
Aufgrund der zeitlichen Begrenzung konnten diese nicht mehr gelöst werden.

|Priorität| Risiko         | Beschreibung                                                                                                                            | Einfluss                                                                                                                     |Behebung|
|---------|----------------|-----------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------|--------|
|Hoch| Error-Handling | Das Error-Handling wurde weder vollständig umgesetzt, noch vollständig geprüft. Diese müsste man in einer weiteren Iteration verbessern | Wenn ein Fehler auftritt, kann das zu unvorhergesehenen Ereignissen führen.                                                  |Error Handling überall korrekt einbauen.|
|Mittel| Testabdeckung  | Das Testing müsste weiter erweitert werden um eine befriedigende Abdeckung zu erreichen                                                 | Durch die Testabdeckung kann man sich sicher sein, dass die gewünschten Funktionen auch wirklich wie erwartet funktionieren. | Nicht-Abgedeckte Funktionen testen|
# Glossar

| Abkürzung | Ausgeschrieben          |
|-----------|-------------------------|
| SPA       | Single Page Application |
| JWT       | JSON Web Token          |
