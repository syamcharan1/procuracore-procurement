# ProcuraCore — Complete Project Defense & Viva Training Guide
**Infosys Virtual Internship & Academic Evaluation Master Handbook**

---

## 🌟 Section 1: Project Overview (The Simple "Elevator Pitch")

### What is this project in simple words?
Imagine a large company like Infosys or Google with thousands of employees. 
* If a software engineer needs a high-end laptop or cloud servers to build an AI model, she cannot just buy it with company money.
* She must submit a formal request called a **Purchase Requisition (PR)**.
* That request must be checked and signed by her **Department Manager**.
* If the cost is higher (e.g., above ₹10,000), it must also be approved by the **Finance Controller**.
* If it is a huge expense (above ₹50,000), it requires the **Executive Board's Authorization**.
* Once fully approved, the company sends an official contract called a **Purchase Order (PO)** to a verified vendor (like *Dell* or *AWS*).
* When the vendor delivers the goods to the company warehouse, the storekeeper inspects the boxes and creates a **Goods Receipt Note (GRN)**.
* Throughout this entire process, company executives need live charts to see where company money is going, and an intelligent **AI Chatbot (ProcuraBot)** to check request statuses securely.

**ProcuraCore** is the full-stack enterprise web application that automates this entire procurement and supply-chain workflow from start to finish!

---

## 🛠️ Section 2: Technologies Explained Like You're Explaining to a Beginner

When evaluators ask, *"What technologies did you use and why?"*, here is how to explain each one simply:

### 1. Frontend Technologies (Runs in Visual Studio Code)
* **Visual Studio Code (VS Code)**: The lightweight code editor where we write our frontend JavaScript, HTML, and CSS code.
* **React 18**: A popular JavaScript library developed by Meta (Facebook) for building user interfaces. Instead of reloading the whole webpage every time a user clicks a button, React only re-renders the specific part of the screen that changed (making the app feel instant and smooth like a desktop app).
* **Vite**: A modern build tool and development server. Traditional tools like Webpack were slow; Vite starts the local server in less than a second and updates your browser instantly when you change code (called *Hot Module Replacement*).
* **Tailwind CSS**: A modern styling framework. Instead of writing separate, messy `.css` files, Tailwind allows us to style HTML elements directly using utility classes (like `bg-white`, `text-sky-600`, `rounded-2xl`, `shadow-md`), creating a polished enterprise design (similar to SAP Ariba and Coupa).
* **Recharts**: A charting library built specifically for React. We use it to draw the 6-Month Procurement Spend Trajectory area chart, the category donut chart, and department budget bar graphs.
* **Lucide Icons**: A collection of clean, modern vector icons (like carts, boxes, badges, checkmarks, and bot icons) used across the platform.
* **Axios**: A tool that allows React to send HTTP requests (like GET and POST) across the network to our Spring Boot backend on port 8080.

---

### 2. Backend Technologies (Runs in IntelliJ IDEA)
* **IntelliJ IDEA**: The industry-standard Integrated Development Environment (IDE) for professional Java and Spring developers.
* **Java 21 LTS (Long-Term Support)**: The latest industry-standard version of Java, offering high performance, modern syntax, and long-term enterprise support.
* **Spring Boot 3.3.4**: An enterprise Java framework that takes away the headache of manually configuring servers. It comes with an embedded Tomcat web server built-in, so running the application is as simple as clicking a green "Run" button.
* **Spring Data JPA & Hibernate**: **JPA** stands for *Java Persistence API*, and **Hibernate** is the engine underneath. Instead of writing long SQL queries like `SELECT * FROM purchase_requisition WHERE id = 1` by hand, Hibernate automatically turns Java objects into database tables and lets us query data using simple Java methods like `requisitionRepository.findById(id)`.
* **H2 In-Memory Database**: A lightweight SQL database written in Java. It requires zero installation and runs right inside computer memory or a local file (`jdbc:h2:mem:procurementdb`). It is standard in enterprise prototyping because evaluators can run the project on any computer without needing MySQL or Oracle installed.
* **Spring Security 6 & JJWT (JSON Web Tokens)**: The security guard of our system. When a user logs in, Spring Security generates a tamper-proof encrypted digital badge called a **JWT Token**. The user’s browser includes this token in every request to prove who they are and what role they hold (`ROLE_ADMIN`, `ROLE_APPROVER`, `ROLE_REQUESTER`, `ROLE_PROCUREMENT_OFFICER`).
* **OpenAPI 3.0 & Swagger UI**: A live, interactive documentation page running at `http://localhost:8080/swagger-ui.html`. It documents every single API endpoint and lets evaluators test sending data and seeing JSON responses live in the browser.
* **Apache Maven (`mvnw`)**: A build and dependency management tool. It reads `pom.xml`, automatically downloads all required Java libraries from the internet, and compiles the code.

---

## 🎯 Section 3: "If They Say to Show Spring Boot, Where & What Do I Show?"

> [!IMPORTANT]
> This is the #1 question evaluators ask! When they say *"Show me your backend / Spring Boot"*, follow these exact steps:

### Step 1: Open IntelliJ IDEA
1. Open **IntelliJ IDEA**.
2. Look at the left Project tool window. Show them the folder structure:
   ```text
   infosys-internship/backend/
   ├── pom.xml
   └── src/
       └── main/
           ├── java/com/vidzai/procurement/
           │   ├── config/          <-- DataInitializer, SecurityConfig
           │   ├── controller/      <-- REST API Endpoints (The Entry Points)
           │   ├── dto/             <-- Data Transfer Objects (Request/Response schemas)
           │   ├── entity/          <-- Database Models (PR, PO, User, Supplier, etc.)
           │   ├── enums/           <-- Status Enums (RequisitionStatus, Role, etc.)
           │   ├── repository/     <-- Spring Data JPA Repositories
           │   ├── security/        <-- JWT Auth Filter & Token Provider
           │   └── service/         <-- Core Business Logic & Workflow Engine
           └── resources/
               └── application.properties <-- Database & Server Configuration
   ```

### Step 2: Show the Main Entry Point
* Open [`ProcurementApplication.java`](file:///c:/Users/syamc/OneDrive/Documents/antigravity/infosys-internship/backend/src/main/java/com/vidzai/procurement/ProcurementApplication.java).
* **Say this**: *"This is our main Spring Boot application entry point annotated with `@SpringBootApplication`. When we click Run, it boots up the embedded Tomcat server on port 8080 and initializes the JPA entities and security filters."*

### Step 3: Show the Core Workflow Engine (The Brain of the System)
* Open [`ApprovalWorkflowEngine.java`](file:///c:/Users/syamc/OneDrive/Documents/antigravity/infosys-internship/backend/src/main/java/com/vidzai/procurement/service/ApprovalWorkflowEngine.java).
* **Point out**:
  1. `generateApprovalSteps(...)`: Explain how it evaluates the requisition total amount in ₹ and dynamically generates Tier 1 (Manager), Tier 2 (Finance), and Tier 3 (Executive Board) approval steps.
  2. `processApproval(...)`: Show how it verifies the approver’s role, stamps audit comments and timestamps, and when the final tier signs off, it automatically triggers `createPurchaseOrderFromRequisition(...)`.
* **Say this**: *"This service class is our automated workflow engine. It enforces the multi-tier sequential approval matrix and handles the automated transition from PR to PO."*

### Step 4: Show the REST Controllers
* Open [`RequisitionController.java`](file:///c:/Users/syamc/OneDrive/Documents/antigravity/infosys-internship/backend/src/main/java/com/vidzai/procurement/controller/RequisitionController.java) and [`ApprovalController.java`](file:///c:/Users/syamc/OneDrive/Documents/antigravity/infosys-internship/backend/src/main/java/com/vidzai/procurement/controller/ApprovalController.java).
* **Say this**: *"These controllers are annotated with `@RestController` and `@RequestMapping`. They expose our RESTful endpoints like `/api/requisitions` and `/api/approvals/{id}/action` to communicate with our React frontend."*

### Step 5: Show Swagger UI (In the Browser)
* Open your browser and go to: **`http://localhost:8080/swagger-ui.html`**.
* **Say this**: *"We integrated SpringDoc OpenAPI 3.0. Here is our live interactive API documentation showing all endpoints for requisitions, approvals, purchase orders, suppliers, and analytics."*
* Click on `GET /api/requisitions` $\rightarrow$ click **Try it out** $\rightarrow$ click **Execute**. Show them the real-time JSON response coming from the database!

### Step 6: Show the H2 Database Console
* Open your browser and go to: **`http://localhost:8080/h2-console`**.
* Connect with JDBC URL: `jdbc:h2:mem:procurementdb` (User: `sa`, Password: leave blank).
* Show them the tables: `PURCHASE_REQUISITION`, `PURCHASE_ORDER`, `SUPPLIERS`, `AUDIT_LOG`.
* Run: `SELECT * FROM PURCHASE_REQUISITION;` to show the database rows!

---

## 🎓 Section 4: Top 25 Viva / Interview Questions & Model Answers

### Category A: Architecture & High-Level Questions

#### Q1. What is the architecture of your project?
> **Answer**:  
> "Our application follows a decoupled **Client-Server 3-Tier Architecture**:
> 1. **Presentation Tier**: A Single Page Application (SPA) built with React 18, Vite, and Tailwind CSS.
> 2. **Application Tier (Backend)**: Built with Spring Boot 3 on Java 21, organized into Controller, Service, and Repository layers following SOLID principles.
> 3. **Data Tier**: An embedded H2 relational database managed by Spring Data JPA and Hibernate."

#### Q2. Why did you choose React for the frontend and Spring Boot for the backend?
> **Answer**:  
> "React provides a dynamic, responsive UI with virtual DOM re-rendering, component reusability, and instant state updates. Spring Boot was chosen because it is the industry standard for enterprise backend systems, offering out-of-the-box transaction management, dependency injection, robust security with Spring Security, and seamless database ORM through Spring Data JPA."

#### Q3. How do the frontend and backend communicate?
> **Answer**:  
> "They communicate asynchronously over HTTP using RESTful JSON APIs. The React frontend uses Axios to send requests (GET, POST, PUT) to port 8080, and attaches an encrypted JWT Bearer token in the `Authorization` header for role validation."

---

### Category B: Procurement Business Logic & Workflow Questions

#### Q4. How does your approval workflow work?
> **Answer**:  
> "Our approval engine dynamically calculates required approval tiers based on requisition total value:
> * **Tier 1 (Up to ₹10,000)**: Requires Department Manager signoff.
> * **Tier 2 (₹10,001 to ₹50,000)**: Requires Department Manager + Finance Controller approval.
> * **Tier 3 (Above ₹50,000)**: Requires sequential approval across all 3 tiers: Department Manager $\rightarrow$ Finance Controller $\rightarrow$ Executive Board.
> Approvals are sequential—Tier 2 is only unlocked once Tier 1 approves. Rejection at any stage immediately terminates the workflow."

#### Q5. What happens when the final approval tier is completed?
> **Answer**:  
> "The `ApprovalWorkflowEngine` detects that all sequential steps have status `APPROVED`. It automatically updates the PR status to `PO_GENERATED`, creates a new `PurchaseOrder` entity with a unique tracking number (`PO-YYYYMM-XXXX`), links all requisition items, and logs an immutable audit event in the database."

#### Q6. What is a Goods Receipt Note (GRN)?
> **Answer**:  
> "A Goods Receipt Note is a warehouse delivery verification document. When suppliers physically deliver ordered goods, the warehouse storekeeper inspects the items against the Purchase Order. If 10 items were ordered and 10 are accepted, the PO transitions to `FULFILLED`. If only 5 arrive, it is marked `PARTIALLY_FULFILLED` until the balance arrives."

---

### Category C: Security & Role-Based Access Control (RBAC) Questions

#### Q7. What roles exist in your system and what can each role do?
> **Answer**:  
> "We implemented 4 distinct enterprise personas:
> 1. **`ROLE_REQUESTER` (e.g. Sarah Jenkins)**: Can create purchase requisitions, track the status of her own requests, and view approval policies. Sensitive company spend charts, supplier registries, and audit logs are hidden from her.
> 2. **`ROLE_APPROVER` (e.g. John Mitchell)**: Department Manager who reviews and authorizes Tier 1 requisitions and monitors departmental spend.
> 3. **`ROLE_PROCUREMENT_OFFICER` (e.g. Priya Sharma)**: Finance Controller who authorizes Tier 2 requisitions, issues Purchase Orders, manages vendor compliance, and oversees fulfillment.
> 4. **`ROLE_ADMIN` (e.g. Executive Director)**: Full unrestricted system access. Authorizes high-value Tier 3 requisitions, inspects organization-wide spend telemetry, and reviews cryptographic audit logs."

#### Q8. How is Role-Based Access Control enforced in the UI and Chatbot?
> **Answer**:  
> "In the UI, navigation tabs and dashboard cards are conditionally rendered based on `currentUser.role`. In our AI Chatbot (**ProcuraBot**), an RBAC guardrail parses user intent. If a Requester asks for company spend, budget utilization, or audit ledgers, the chatbot intercepts the prompt and returns a security restriction notice, explaining that enterprise telemetry is restricted to Officers and Admins."

#### Q9. How does JWT authentication work in Spring Boot?
> **Answer**:  
> "When a user logs in via `/api/auth/login`, Spring Security verifies credentials using BCrypt password hashing. If valid, `JwtTokenProvider` generates a signed token containing the username, role, and expiration time. The client sends this token in the `Authorization: Bearer <token>` header on subsequent requests. Our `JwtAuthenticationFilter` intercepts the request, validates the signature, and sets the user authentication in Spring's `SecurityContext`."

---

### Category D: Database & Backend Code Questions

#### Q10. What entities exist in your database?
> **Answer**:  
> "We modeled 10 relational entities:
> 1. `User` (credentials, role, department)
> 2. `Department` (code, annual budget, current spend)
> 3. `ProcurementCategory` (hardware, cloud, facilities, power)
> 4. `Supplier` (code, name, GSTIN tax ID, rating, compliance status)
> 5. `PurchaseRequisition` (PR number, title, priority, status, total)
> 6. `RequisitionItem` (description, quantity, unit price, line total)
> 7. `ApprovalHierarchy` (level, threshold min/max amounts, required role)
> 8. `ApprovalStep` (level, step name, approver, status, timestamp, comments)
> 9. `PurchaseOrder` (PO number, issue date, delivery due, status)
> 10. `AuditLog` (action, entity type, actor, role, timestamp, details)"

#### Q11. What is the difference between JPA and Hibernate?
> **Answer**:  
> "JPA is a **specification** (a set of interfaces and rules defined by Java/Jakarta), while Hibernate is the actual **implementation** (the engine that executes SQL, manages connections, and maps Java objects to relational tables)."

#### Q12. Why did you use H2 database instead of MySQL?
> **Answer**:  
> "H2 is an embedded zero-configuration database that runs entirely in memory or in a local file. It allows evaluators and teammates to clone and run the project immediately without configuring external MySQL servers, passwords, or port conflicts. In `application.properties`, switching to MySQL requires only changing the `spring.datasource.url` and driver."

---

### Category E: AI Chatbot (ProcuraBot) Questions

#### Q13. What is ProcuraBot and how is it integrated?
> **Answer**:  
> "ProcuraBot is an embedded AI procurement assistant that slides out in a dedicated sidepanel. It connects to the live frontend state (requisitions, purchase orders, suppliers, and audit logs) and provides role-aware responses. Requesters can track PR status or ask about approval rules, while Admins can query enterprise spend metrics and audit summaries."

---

## 📋 Section 5: The "Golden Walkthrough" Demo Script (Step-by-Step for Presentation)

When presenting to evaluators, follow this exact 5-minute script:

1. **Start on Requester View (`Sarah Jenkins`)**:
   * Open `http://localhost:5173`.
   * Show **My Workspace**: Point out how company-wide spend graphs are hidden, and only Sarah's personal requests and approval policy guide appear.
   * Go to **My Requisitions (PR)**: Click **+ Create New Requisition** $\rightarrow$ Create a request for *AI GPU Server* with total value `₹60,000` $\rightarrow$ Submit.
2. **Switch to Approver (`John Mitchell`)**:
   * Switch the dropdown to *John Mitchell (IT Approver)*.
   * Open **Workflow Approvals**: Show the newly created PR sitting at **Level 1 (Department Manager Review)**.
   * Click **Review & Authorize** $\rightarrow$ Enter comment *"Approved for Q4 AI project"* $\rightarrow$ Click **Authorize & Advance Workflow**.
   * Show that it has now advanced to **Level 2**!
3. **Switch to Procurement Officer (`Priya Sharma`)**:
   * Switch to *Priya Sharma*.
   * Open **Workflow Approvals**: Show the PR at **Level 2 (Finance Controller Approval)** $\rightarrow$ Authorize it.
4. **Switch to Admin (`Executive Director`)**:
   * Switch to *Executive Director*.
   * Authorize the final **Tier 3 (Executive Board Authorization)**.
   * Show the green toast: Requisition fully approved!
   * Go to **Purchase Orders (PO)**: Show that an official Purchase Order (`PO-202610-XXXX`) was automatically generated!
5. **Open ProcuraBot**:
   * Click the **Ask ProcuraBot** floating button at the bottom right.
   * Show how it answers questions based on the active role and prevents unauthorized data leaks.
6. **Show Backend & Swagger**:
   * Open IntelliJ IDEA and show `ApprovalWorkflowEngine.java`.
   * Open `http://localhost:8080/swagger-ui.html` and execute `GET /api/requisitions`.
