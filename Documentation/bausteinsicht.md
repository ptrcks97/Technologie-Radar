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
![Overview](images/diagram_images/overview.svg)

*Abb. 1: Gesamtübersicht des Systems*

---

![Level1](images/diagram_images/level1.svg)

*Abb. 2: Level 1: Whitebox Frontend*

---

![Level2](images/diagram_images/level2.svg)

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
