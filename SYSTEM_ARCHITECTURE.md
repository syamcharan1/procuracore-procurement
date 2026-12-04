# ProcuraCore — Enterprise System Architecture & Technical Blueprint
**Automated Requisition & Purchase Order Lifecycle Governance System**

---

## 🏛️ 1. High-Level 3-Tier System Architecture

ProcuraCore implements an enterprise-grade, decoupled **3-Tier Client-Server Architecture** designed for high throughput, strict security governance, and modular maintainability.

```mermaid
flowchart TD
    subgraph PresentationTier ["1. Presentation Tier (Client / Browser)"]
        UI["React 18 SPA (Vite)"]
        TW["Tailwind CSS + Glassmorphic UI"]
        RC["Recharts Visual Telemetry"]
        BOT_UI["ProcuraBot AI Assistant Drawer"]
        AXIOS["Axios HTTP Client (Port 5173)"]
        UI --> TW
        UI --> RC
        UI --> BOT_UI
        UI --> AXIOS
    end

    subgraph SecurityGateway ["API Gateway & Security Layer"]
        CORS["CORS Filter (Cross-Origin Policy)"]
        JWT["JJWT Authentication Filter"]
        RBAC["Spring Security 6 RBAC Evaluator"]
        SWAGGER["SpringDoc OpenAPI 3.0 (/swagger-ui.html)"]
    end

    subgraph ApplicationTier ["2. Application Tier (Spring Boot 3.3.4 • Java 21)"]
        direction TB
        subgraph Controllers ["REST API Controllers"]
            C_AUTH["AuthController (/api/auth)"]
            C_PR["RequisitionController (/api/requisitions)"]
            C_APP["ApprovalController (/api/approvals)"]
            C_PO["PurchaseOrderController (/api/orders)"]
            C_SUP["SupplierController (/api/suppliers)"]
            C_DASH["AnalyticsController (/api/analytics)"]
            C_AUD["AuditController (/api/audit)"]
        end

        subgraph Services ["Business Logic & Workflow Engine"]
            S_AUTH["AuthService (JWT Issuer)"]
            S_WF["ApprovalWorkflowEngine (Tier Matrix Evaluator)"]
            S_PR["RequisitionService"]
            S_PO["PurchaseOrderService"]
            S_SUP["SupplierService"]
            S_AN["AnalyticsService"]
            S_AUD["AuditService (Tamper-Proof Ledger)"]
        end

        subgraph Repositories ["Data Access Layer (Spring Data JPA)"]
            R_PR["RequisitionRepository"]
            R_APP["ApprovalStepRepository"]
            R_PO["PurchaseOrderRepository"]
            R_SUP["SupplierRepository"]
            R_USR["UserRepository"]
            R_AUD["AuditLogRepository"]
        end
    end

    subgraph DataTier ["3. Data & Storage Tier"]
        H2[("H2 In-Memory Relational DB\n(jdbc:h2:mem:procurementdb)")]
        H2_GUI["H2 Web Console (/h2-console)"]
        INIT["DataInitializer (Seed Data Runner)"]
    end

    %% Connections
    AXIOS -->|HTTPS / JSON REST Calls| CORS
    CORS --> JWT
    JWT --> RBAC
    RBAC --> Controllers
    SWAGGER --> Controllers

    C_PR --> S_PR
    C_APP --> S_WF
    C_PO --> S_PO
    C_SUP --> S_SUP
    C_AUTH --> S_AUTH
    C_DASH --> S_AN
    C_AUD --> S_AUD

    S_PR --> R_PR
    S_WF --> R_APP
    S_WF --> R_PR
    S_WF --> R_PO
    S_PO --> R_PO
    S_SUP --> R_SUP
    S_AUTH --> R_USR
    S_AUD --> R_AUD

    Repositories -->|Hibernate ORM / JDBC| H2
    INIT -->|Bootstraps Schema & Records| H2
    H2_GUI --> H2
```

---

## ⚙️ 2. Core Architectural Layers Explained

```mermaid
graph LR
    subgraph Layer1 ["1. Presentation Layer"]
        A[React 18 Components]
    end
    subgraph Layer2 ["2. Controller Layer"]
        B["@RestController Endpoints"]
    end
    subgraph Layer3 ["3. Service / Business Layer"]
        C["@Service Workflow Engine"]
    end
    subgraph Layer4 ["4. Data Access Layer"]
        D["@Repository JpaRepository"]
    end
    subgraph Layer5 ["5. Persistence Layer"]
        E["@Entity Relational Models"]
    end

    A -->|1. JSON Request via Axios| B
    B -->|2. Validates DTO & Invokes| C
    C -->|3. Applies Rules & Queries| D
    D -->|4. Maps to Database Table| E
    E -->|5. SQL Executed by Hibernate| D
    D -->|6. Entity / Domain Model| C
    C -->|7. Business Response DTO| B
    B -->|8. HTTP 200/201 JSON Response| A
```

### 1. Presentation Layer (Frontend)
* **Framework**: React 18 SPA scaffolded with Vite for instantaneous HMR (Hot Module Replacement).
* **Styling & UI**: Tailwind CSS with custom glassmorphic utility classes, responsive breakpoints, and telemetry color palettes.
* **Telemetry**: Recharts responsive SVG components with custom KaTeX-safe INR (`₹`) tooltips.
* **ProcuraBot AI**: Dedicated slide-out drawer providing contextual guidance with strict Role-Based Access Control (RBAC) boundaries.

### 2. Controller Layer (REST API)
* Implemented using Spring MVC (`@RestController`, `@RequestMapping`, `@CrossOrigin`).
* Responsible for parameter validation (`@Valid`), payload de-serialization, HTTP status code management (`200 OK`, `201 Created`, `400 Bad Request`, `403 Forbidden`), and routing to respective services.

### 3. Service Layer (Workflow & Business Engine)
* Contains transactional business logic (`@Service`, `@Transactional`).
* **`ApprovalWorkflowEngine`**: Core algorithmic unit evaluating financial limits, multi-tier approvals, and automatic trigger for Purchase Order generation upon final authorization.
* **`AuditService`**: Generates immutable audit logs on every state change with actor identities, IP addresses, and timestamps.

### 4. Repository Layer (Spring Data JPA)
* Extends `JpaRepository<T, ID>` eliminating boilerplate SQL.
* Supports derived query methods (`findByStatus`, `findByDepartmentId`, `findByPrNumber`) and optimized JOIN FETCH queries.

### 5. Persistence Layer (Relational Database)
* Driven by **Hibernate 6 ORM** with in-memory **H2 Database Engine** (`DB_CLOSE_DELAY=-1`).
* Automatic table generation and updates via `spring.jpa.hibernate.ddl-auto=update`.

---

## 🔄 3. Procurement Workflow Lifecycle State Machine

The complete lifecycle from requisition initiation to warehouse receipt:

```mermaid
stateDiagram-v2
    [*] --> DRAFT: Requester prepares line items
    DRAFT --> PENDING_APPROVAL: Requester Submits PR

    state PENDING_APPROVAL {
        [*] --> Tier1_Manager: Total <= ₹10,000
        [*] --> Tier2_Finance: Total ₹10,001 to ₹50,000
        [*] --> Tier3_Board: Total > ₹50,000

        Tier1_Manager --> Tier2_Finance: Manager Signs Off
        Tier2_Finance --> Tier3_Board: Finance Signs Off
    }

    PENDING_APPROVAL --> REJECTED: Any Approver Rejects (With Reason)
    PENDING_APPROVAL --> APPROVED: All Required Tiers Authorized

    APPROVED --> PO_GENERATED: Automated Purchase Order Created
    
    state PO_GENERATED {
        [*] --> ISSUED: Transmitted to Supplier
        ISSUED --> ACKNOWLEDGED: Supplier Confirms Order
        ACKNOWLEDGED --> PARTIALLY_FULFILLED: Partial Shipment Delivered
        PARTIALLY_FULFILLED --> FULFILLED: GRN Recorded & 100% Received
        ACKNOWLEDGED --> FULFILLED: 100% Goods Receipt Note (GRN)
    }

    REJECTED --> [*]
    FULFILLED --> [*]: Order Complete & Archived in Audit Ledger
```

---

## 🔒 4. Security & Role-Based Access Control (RBAC) Architecture

```mermaid
flowchart TD
    User([User Enters Credentials]) --> Login["POST /api/auth/login"]
    Login --> AuthManager["Spring Security AuthenticationManager"]
    AuthManager --> UserDetails["CustomUserDetailsService (Checks H2 USERS table)"]
    UserDetails --> TokenGen["JwtTokenProvider generates encrypted JWT Token"]
    TokenGen --> ClientStore["Client stores JWT in localStorage / Memory"]

    subgraph SubsequentRequests ["Subsequent Authenticated Requests"]
        Req["Client HTTP Request with Header:\nAuthorization: Bearer <JWT_TOKEN>"] --> Filter["JwtAuthenticationFilter"]
        Filter --> Validate["Validate Token Signature & Expiry"]
        Validate --> Extract["Extract Username & GrantedAuthorities"]
        Extract --> SecContext["Set SecurityContextHolder.getContext().setAuthentication(...)"]
        SecContext --> MethodSecurity["@PreAuthorize Role Verification"]
    end

    ClientStore -.-> Req

    subgraph RoleMatrix ["Role-Based Access Matrix"]
        R1["ROLE_REQUESTER:\nCreate PR, View Own PRs, AI Status Inquiries"]
        R2["ROLE_APPROVER:\nReview Pending Approvals, Approve/Reject within limits"]
        R3["ROLE_PROCUREMENT_OFFICER:\nPO Management, Supplier Onboarding, GRN Recording"]
        R4["ROLE_ADMIN:\nExecutive Board Approvals, Spend Analytics, Security Audit Logs"]
    end

    MethodSecurity --> RoleMatrix
```

---

## 🗄️ 5. Entity Relationship (ER) Diagram

```mermaid
erDiagram
    USERS ||--o{ PURCHASE_REQUISITIONS : "submits"
    USERS ||--o{ APPROVAL_STEPS : "authorizes"
    USERS ||--o{ AUDIT_LOGS : "triggers"
    DEPARTMENTS ||--o{ USERS : "contains"
    DEPARTMENTS ||--o{ PURCHASE_REQUISITIONS : "charges"

    PURCHASE_REQUISITIONS ||--|{ REQUISITION_ITEMS : "contains"
    PURCHASE_REQUISITIONS ||--|{ APPROVAL_STEPS : "routes through"
    PURCHASE_REQUISITIONS ||--o| PURCHASE_ORDERS : "converts into"

    SUPPLIERS ||--o{ REQUISITION_ITEMS : "preferred for"
    SUPPLIERS ||--o{ PURCHASE_ORDERS : "fulfills"

    PURCHASE_ORDERS ||--|{ PO_ITEMS : "specifies"
    PURCHASE_ORDERS ||--o{ GOODS_RECEIPTS : "delivers via"
    GOODS_RECEIPTS ||--|{ GOODS_RECEIPT_ITEMS : "itemizes"

    CATEGORIES ||--o{ REQUISITION_ITEMS : "classifies"
```

---

## 📊 6. Technology Stack Summary Table

| Architectural Tier | Technology / Library | Version | Role in ProcuraCore |
|---|---|---|---|
| **Presentation Tier** | **React.js** | 18.2.0 | Reactive Single Page Application component tree |
| **Build & Dev Tool** | **Vite** | 5.4.x | Sub-second ESM build tooling & Hot Module Replacement |
| **Styling Framework** | **Tailwind CSS** | 3.4.x | Utility-first glassmorphic UI design system |
| **Data Visualization** | **Recharts** | 2.12.x | Spend trajectory area charts, category donuts, department bars |
| **Iconography** | **Lucide React** | 0.344.x | Modern enterprise SVG vector iconography |
| **HTTP Transport** | **Axios** | 1.6.x | Promise-based client for REST API communication |
| **Runtime Platform** | **Java SE (LTS)** | 21.x | Core enterprise language with modern pattern matching |
| **Application Framework**| **Spring Boot** | 3.3.4 | Embedded Tomcat, autoconfiguration, IoC container |
| **Security Framework** | **Spring Security** | 6.3.x | Stateful/Stateless security filters, CORS, RBAC |
| **Token Standard** | **JJWT (Java JWT)** | 0.11.5 | Cryptographically signed JSON Web Tokens for auth |
| **Data Persistence** | **Spring Data JPA** | 3.3.4 | Repository abstraction over relational database |
| **ORM Engine** | **Hibernate Core** | 6.5.x | Object-Relational Mapping, entity relationship manager |
| **Database Engine** | **H2 Database** | 2.2.x | High-performance in-memory relational SQL engine |
| **API Documentation** | **SpringDoc OpenAPI**| 2.5.0 | Interactive OpenAPI 3.0 documentation & Swagger UI |
