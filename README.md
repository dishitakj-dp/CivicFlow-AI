# CIVICFLOW AI – Intelligent Digital Governance & Citizen Grievance Management Platform

[![Spring Boot 3](https://img.shields.io/badge/Spring%20Boot-3.3.5-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![Java 17+](https://img.shields.io/badge/Java-17%2B-orange.svg)](https://www.oracle.com/java/)
[![React 18](https://img.shields.io/badge/React-18.3-blue.svg)](https://react.dev/)
[![Vite 5](https://img.shields.io/badge/Vite-5.4-purple.svg)](https://vitejs.dev/)
[![Tailwind CSS 3](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![Database](https://img.shields.io/badge/Database-H2%20File%20Persistent-yellow.svg)](https://www.h2database.com/)
[![License](https://img.shields.io/badge/License-MIT-gray.svg)](#license)

**CIVICFLOW AI** is a digital governance and citizen grievance management enterprise platform. It eliminates municipal red tape by pairing a Java-based NLP classification engine with automated SLA enforcement, real-time field dispatch, transparent citizen audit trails, and executive analytics.

---

## Visual Platform Showcase

| 1. Public Landing & Portal | 2. Executive Command Center |
| :---: | :---: |
| ![Landing Portal](screenshots/01_landing_portal.png) | ![Admin Dashboard](screenshots/02_admin_dashboard.png) |
| **3. Live AI Intake & Triage** | **4. Grievance Management Queue** |
| ![Live AI Intake](screenshots/03_submit_grievance_ai.png) | ![Grievance Management](screenshots/04_grievance_management.png) |
| **5. Citizen Dossier & Tracking** | **6. SLA Analytics & Performance** |
| ![Citizen Dashboard](screenshots/05_citizen_dashboard.png) | ![SLA Analytics](screenshots/06_analytics_sla.png) |

---

## System Architecture

CivicFlow AI implements a clean layered enterprise architecture:

```
civicflow-ai/
├── backend/
│   ├── pom.xml
│   ├── src/main/java/com/civicflow/
│   │   ├── CivicFlowApplication.java
│   │   ├── config/
│   │   │   ├── CorsConfig.java               # Cross-Origin Resource Sharing
│   │   │   └── DataInitializer.java          # 18 synthetic grievances & audit trails
│   │   ├── controller/
│   │   │   ├── ComplaintController.java      # REST endpoints for complaints & NLP
│   │   │   └── DashboardController.java      # Real-time aggregated stats & metrics
│   │   ├── dto/
│   │   │   ├── ClassificationResultDto.java  # NLP classification response
│   │   │   ├── ComplaintRequest.java         # Bean validation annotated intake
│   │   │   ├── ComplaintResponse.java        # Rich grievance response with SLA
│   │   │   ├── DashboardStatsResponse.java   # Executive KPIs & distributions
│   │   │   ├── DepartmentStatsResponse.java  # Department breakdown
│   │   │   └── StatusUpdateRequest.java      # Field officer status transition
│   │   ├── entity/
│   │   │   ├── AuditLog.java                 # Grievance lifecycle audit trail
│   │   │   ├── Complaint.java                # JPA Entity with SLA deadlines & indexes
│   │   │   └── enums/
│   │   │       ├── ComplaintStatus.java      # SUBMITTED, IN_PROGRESS, RESOLVED, etc.
│   │   │       ├── Department.java           # WATER, ELECTRICITY, ROADS, SANITATION, TRANSPORT
│   │   │       ├── Priority.java             # CRITICAL, HIGH, MEDIUM, LOW (with SLA hours)
│   │   │       └── Sentiment.java            # NEGATIVE, NEUTRAL, POSITIVE
│   │   ├── exception/
│   │   │   ├── BadRequestException.java
│   │   │   ├── ErrorResponse.java            # Standardized RFC 7807 error payload
│   │   │   ├── GlobalExceptionHandler.java   # Centralized @RestControllerAdvice
│   │   │   └── ResourceNotFoundException.java
│   │   ├── repository/
│   │   │   ├── AuditLogRepository.java
│   │   │   └── ComplaintRepository.java      # Dynamic filters & overdue queries
│   │   └── service/
│   │       ├── ClassificationEngine.java     # Keyword NLP & Severity heuristic
│   │       ├── ComplaintService.java
│   │       ├── ComplaintServiceImpl.java
│   │       ├── DashboardService.java
│   │       └── DashboardServiceImpl.java
│   └── src/main/resources/
│       └── application.properties            # H2 file persistence configuration
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js                        # Proxy configuration to port 8080
│   ├── tailwind.config.js                    # Enterprise slate/navy + teal theme
│   └── src/
│       ├── api/client.js                     # Typed fetch client
│       ├── components/                       # Status badges, KPI cards, AI diagnostics
│       ├── pages/                            # Landing, Citizen, Submit, Admin, Management, Analytics
│       ├── App.jsx                           # Hash router & global state
│       └── main.jsx
├── screenshots/                              # Live system interface captures
└── README.md
```

---

## Intelligent NLP Classification Engine

The backend incorporates `com.civicflow.service.ClassificationEngine`, a multi-faceted Java rule- and keyword-based NLP classifier that processes citizen inputs in real time:

1. **Department Auto-Routing**:
   - **Water Supply & Drainage (`WATER`)**: Matches pipelines, water supply disruptions, contamination, dirty water, sewage leaks, low pressure, manholes.
   - **Electricity & Power Grid (`ELECTRICITY`)**: Matches blackouts, fallen poles, live wires, sparking, voltage surges, meter burnouts, streetlights.
   - **Roads & Infrastructure (`ROADS`)**: Matches crater potholes, broken roads, damaged traffic signals, footpath collapses, missing manhole covers.
   - **Sanitation & Waste (`SANITATION`)**: Matches uncollected trash, garbage dumps, decomposing rotting waste, foul stench, dead animal carcasses.
   - **Public Transport (`PUBLIC_TRANSPORT`)**: Matches delayed transit buses, missing routes, reckless driving, vandalized bus shelters.

2. **Priority Determination & Guaranteed SLA Turnaround**:
   - **`CRITICAL` (12-Hour SLA)**: Life hazards, sparking live wires, fallen high-tension poles, collapsed roads, toxic chemical fumes.
   - **`HIGH` (48-Hour SLA)**: Multi-day water outages, rotting uncollected garbage for a week, dead traffic lights on major junctions.
   - **`MEDIUM` (5-Day SLA)**: Low water pressure, flickering streetlights, medium potholes, transit frequency delays.
   - **`LOW` (10-Day SLA)**: Cosmetic paint requests, faded signs, non-urgent citizen inquiries.

3. **Sentiment & Emotional Distress Detection**:
   - Analyzes distress polarity (`NEGATIVE`, `NEUTRAL`, `POSITIVE`) to highlight severe community dissatisfaction for immediate intervention.

### Example Verifications:
- *"no water supply for three days"* &rarr; **Department**: `WATER`, **Priority**: `HIGH`, **SLA**: `48 Hours`
- *"fallen electricity pole with live wire sparking"* &rarr; **Department**: `ELECTRICITY`, **Priority**: `CRITICAL`, **SLA**: `12 Hours`
- *"garbage not collected for a week causing awful stench"* &rarr; **Department**: `SANITATION`, **Priority**: `HIGH`, **SLA**: `48 Hours`

---

## REST API Documentation

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/complaints` | Register a new complaint with automatic AI triage |
| `GET` | `/api/complaints` | Fetch complaints with filters (`status`, `department`, `priority`, `search`, `overdue`) |
| `GET` | `/api/complaints/{id}` | Retrieve complaint by ID with complete chronological audit log |
| `GET` | `/api/complaints/track/{trackingNumber}` | Retrieve complaint by tracking code (e.g. `CF-2026-10114`) |
| `PUT` | `/api/complaints/{id}/status` | Update status, assign officer, and append resolution remarks |
| `DELETE` | `/api/complaints/{id}` | Permanently delete a complaint record |
| `POST` | `/api/complaints/classify-preview` | Real-time AI classification preview as the user types |
| `GET` | `/api/dashboard/stats` | Executive KPI aggregates calculated directly from database |
| `GET` | `/api/dashboard/departments` | Department-level performance, resolution velocity & overdue metrics |

---

## File-Based Persistence (H2)

All grievances, SLA deadlines, and audit trails persist across application restarts in an H2 file-based database:
- **Location**: `./backend/data/civicflow_db.mv.db`
- **H2 Console**: Accessible at `http://localhost:8080/h2-console`
  - **JDBC URL**: `jdbc:h2:file:./data/civicflow_db`
  - **User**: `sa`
  - **Password**: *(leave blank)*

---

## Quickstart & Setup Instructions

### Prerequisites
- **Java**: 17 or higher (Java 17, 21, or 25)
- **Maven**: 3.8+
- **Node.js**: 18+ (tested on Node 20 & 26)
- **npm**: 9+

---

### Step 1: Start the Spring Boot Backend

Open a terminal and navigate to the `backend` directory:

```bash
cd civicflow-ai/backend

# Compile and run the backend
mvn spring-boot:run
```

*Alternatively, run the packaged standalone JAR:*
```bash
java -jar target/civicflow-backend-1.0.0.jar
```

The backend server starts at: **`http://localhost:8080`**  
Synthetic demo data initializes automatically on first run.

---

### Step 2: Start the React Frontend

Open a second terminal and navigate to the `frontend` directory:

```bash
cd civicflow-ai/frontend

# Install dependencies (if not already installed)
npm install

# Start Vite development server
npm run dev
```

The web application opens at: **`http://localhost:5173`**

---

### Step 3: Run Tests & Production Build

To verify unit tests and build the frontend for production:

```bash
# Run backend tests
cd civicflow-ai/backend
mvn test

# Run frontend production build
cd ../frontend
npm run build
```

---

## Key Feature Checklist

- [x] **Layered Backend Architecture**: Controller, Service, Repository, Entity, DTO, Config, Exception.
- [x] **File-Based Persistence**: H2 file database persists complaints and audit logs across reboots.
- [x] **Intelligent NLP Engine**: Rule- and keyword-based triage with department detection, priority assignment, SLA calculation, and sentiment polarity.
- [x] **Live Classification Preview**: Real-time debounce preview on the submission form as the citizen types.
- [x] **SLA & Overdue Identification**: Visual countdown clocks and pulsating alerts for breached SLAs.
- [x] **Audit Trail History**: Unalterable chronological timeline of officer dispatches and inspection remarks.
- [x] **Executive Command Dashboard**: Real-time KPI cards and interactive charts powered by Recharts (Department bar chart, Status donut, Priority progress bars, Sentiment gauge).
- [x] **Citizen Self-Service**: One-click tracking by reference code, status filtering, and print-ready dossier views.
- [x] **Enterprise SaaS Theme**: Deep navy sidebar, white/slate backdrop, teal accents, and responsive layout.

---

## License

CIVICFLOW AI is released under the [MIT License](LICENSE).
