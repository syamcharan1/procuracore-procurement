# ProcuraCore — Enterprise Procurement & Purchase Order Management System
**Infosys Springboard Virtual Internship & Vidzai Digital**

An enterprise-grade procurement management and workflow automation platform built with **Spring Boot 3 (Java 21 LTS)**, **Spring Data JPA**, **Spring Security (JWT)**, and a **React 18 + Vite + Tailwind CSS** frontend.

---

## 🌟 Architecture & Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Backend Framework** | Spring Boot 3.3.4 (Java 21 LTS) | Layered RESTful API, Business Logic, Workflow Engine |
| **Security & Auth** | Spring Security 6 + JJWT | Role-Based Access Control (RBAC), Stateless JWT Tokens |
| **Data Persistence** | Spring Data JPA / Hibernate | Multi-entity relational models, automated schema DDL |
| **Databases** | H2 (Default Zero-Config) / MySQL 8.x | Persistent local dev database + production profile |
| **API Docs** | SpringDoc OpenAPI 3.0 / Swagger UI | Interactive REST API testing at `/swagger-ui.html` |
| **Frontend Framework**| React 18 + Vite | Single Page Application (SPA), lightning fast HMR |
| **Styling & UI** | Tailwind CSS + Lucide Icons | Responsive SAP Ariba / Coupa style enterprise UI |
| **Visual Analytics** | Recharts | Spend trajectories, category donuts, department bars |

---

## 📋 Implemented Modules (100% Requirement Coverage)

### Module 1: Procurement Master Data Management
* **Supplier Lifecycle Management**: Profile registry with codes (`SUP-DELL`, `SUP-AWS`), tax IDs, payment terms, and star ratings.
* **Compliance Monitoring**: Live status tracking (`COMPLIANT`, `UNDER_REVIEW`, `SUSPENDED`) with one-click audit transitions.
* **Department & Category Catalogs**: Departments (`DEPT-IT`, `DEPT-OPS`, `DEPT-FIN`) and category taxonomies.

### Module 2: Procurement Workflow Automation Engine
* **Purchase Requisition (PR) Hub**: Dynamic multi-item requisition creator with real-time total amount calculations.
* **Configurable Multi-Level Authorization**: Dynamic approval matrix routing based on threshold values (Tier 1: < $10k Manager Review; Tier 2: $10k–$50k Finance Controller; Tier 3: > $50k Executive Board).
* **Approver Inbox**: Workflow authorization dashboard with audit remarks, rejection handling, and step progress steppers.

### Module 3: Purchase Order (PO) Management System
* **Automated PO Generation**: Seamless conversion of final approved requisitions into formal Purchase Orders (`PO-YYYYMM-XXXX`).
* **Lifecycle Tracking**: Full lifecycle stages (`ISSUED` → `ACKNOWLEDGED` → `PARTIALLY_FULFILLED` → `FULFILLED`).
* **Goods Receipt Note (GRN) Module**: Record warehouse deliveries, inspect received line-item quantities, and auto-update order completion.

### Module 4: Procurement Analytics & Reporting
* **Executive Spend Dashboard**: KPI summary of YTD committed spend, pending authorization capital, and active vendors.
* **Visual Analytics**: 6-month spend trend area chart, category donut breakdown, and department budget utilization bar charts.
* **Exportable Reports**: Direct CSV export for audit compliance and spend reviews.

### Module 5: Security, Governance & Audit Trail
* **Role-Based Access Control (RBAC)**: Distinct permissions for `ROLE_ADMIN`, `ROLE_APPROVER`, `ROLE_REQUESTER`, and `ROLE_PROCUREMENT_OFFICER`.
* **Immutable Audit Ledger**: Comprehensive tracking of all actions (`PR_CREATED`, `PR_APPROVED`, `PO_ISSUED`, `GOODS_RECEIVED`) with user role and timestamps.

---

## 🚀 Setup & Installation

### Prerequisites
* **Java 21 LTS** and **Maven** (or the included Maven Wrapper `./mvnw`)
* **Node.js 18+** and **npm**

### 1. Clone the Repository
```bash
git clone https://github.com/syamcharan1/procuracore-procurement.git
cd procuracore-procurement
```

### 2. Backend (`backend/`)
1. Navigate to the `backend` directory (or open the `backend` folder in **IntelliJ IDEA**):
   ```bash
   cd backend
   ```
2. Run the Spring Boot application:
   ```bash
   ./mvnw spring-boot:run
   ```
   *(On Windows PowerShell/CMD, you can use `.\mvnw.cmd spring-boot:run` or run `ProcurementApplication.java` directly in IntelliJ IDEA.)*
3. The backend starts at **`http://localhost:8080`**:
   * **Swagger UI API Docs:** [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)
   * **H2 Database Console:** [http://localhost:8080/h2-console](http://localhost:8080/h2-console) (JDBC URL: `jdbc:h2:file:./data/procurementdb`, User: `sa`, Password: *(leave blank)*)

### 3. Frontend (`frontend/`)
1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies and start the Vite development server:
   ```bash
   npm install
   npm run dev
   ```
3. Open your browser at **`http://localhost:5173`**

---

## 📖 Usage Details

1. **Sign In / Switch Roles:** Log in using any of the pre-configured accounts below or use the **Role Switcher** in the top navigation bar.
2. **Create a Purchase Requisition (Requester):** Open **Requisitions**, add line items with supplier/category/department details, and submit for approval.
3. **Approve or Reject (Approver / Finance / Admin):** Open the **Approver Inbox** to review pending requisitions routed by spend tier, add audit remarks, and approve or reject.
4. **Issue & Fulfill Purchase Orders (Procurement Officer):** Convert approved requisitions into formal **Purchase Orders**, track status transitions (`ISSUED` → `ACKNOWLEDGED` → `PARTIALLY_FULFILLED` → `FULFILLED`), and record deliveries via **Goods Receipt Notes (GRN)**.
5. **Monitor Spend & Audit Logs (Admin / Procurement):** View KPIs and charts in **Analytics**, export CSV reports, and inspect the **Audit Trail**.

---

## 👥 Pre-Configured Test Accounts

Use the **Role Switcher** in the top navigation bar to test different views:

| Role | Username | Password | Persona | Authorization Level |
| :--- | :--- | :--- | :--- | :--- |
| **Admin** | `admin` | `password123` | Executive Director | Tier 3 (Global Approvals & System Admin) |
| **Approver** | `manager.ramesh` | `password123` | Ramesh | Tier 1 (IT Department Manager Review) |
| **Requester** | `requester.arun` | `password123` | Arun | IT Department (PR Creator) |
| **Requester** | `requester.alex` | `password123` | Alex Vance | Operations & Supply Chain (PR Creator) |
| **Requester** | `requester.priya` | `password123` | Priya Sharma | Marketing & Branding (PR Creator) |
| **Procurement**| `procure.suresh` | `password123` | Suresh | Tier 2 (Finance Controller & PO Issuer) |

---

## 📚 Project Documentation

* [System Architecture](SYSTEM_ARCHITECTURE.md) — Detailed backend/frontend architecture, database schema, and workflow design.
* [Project Defense & Viva Guide](PROJECT_DEFENSE_AND_VIVA_GUIDE.md) — Comprehensive technical walkthrough and Q&A reference.
* [Project Specification PDF](Development%20of%20Smart%20Procurement%20&%20Purchase%20Order%20Management%20System.pdf) — Original project requirements and scope.
* [Project Presentation](ProcuraCore_Presentation.pptx) — Complete project overview, architecture, workflow, and viva walkthrough slides.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
