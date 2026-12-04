import sys
import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE

def create_deck():
    prs = Presentation()
    # 16:9 Widescreen layout
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6] # Blank slide

    # Theme Colors
    COLOR_BG_DARK = RGBColor(15, 23, 42)      # Slate 900
    COLOR_BG_LIGHT = RGBColor(248, 250, 252)  # Slate 50
    COLOR_CARD = RGBColor(255, 255, 255)      # Pure White
    COLOR_PRIMARY = RGBColor(2, 132, 199)     # Sky 600
    COLOR_SECONDARY = RGBColor(99, 102, 241)  # Indigo 500
    COLOR_EMERALD = RGBColor(16, 185, 129)    # Emerald 500
    COLOR_AMBER = RGBColor(245, 158, 11)      # Amber 500
    COLOR_TEXT_DARK = RGBColor(15, 23, 42)    # Slate 900
    COLOR_TEXT_MUTED = RGBColor(100, 116, 139)# Slate 500
    COLOR_BORDER = RGBColor(226, 232, 240)    # Slate 200

    def add_header(slide, title_text, category_text="PROCURACORE ENTERPRISE PLATFORM"):
        # Header category pill
        cat_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.4), Inches(11.7), Inches(0.4))
        tf_cat = cat_box.text_frame
        tf_cat.word_wrap = True
        p_cat = tf_cat.paragraphs[0]
        p_cat.text = category_text.upper()
        p_cat.font.size = Pt(10)
        p_cat.font.bold = True
        p_cat.font.color.rgb = COLOR_PRIMARY
        
        # Main Slide Title
        t_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.7), Inches(11.7), Inches(0.8))
        tf_t = t_box.text_frame
        tf_t.word_wrap = True
        p_t = tf_t.paragraphs[0]
        p_t.text = title_text
        p_t.font.size = Pt(22)
        p_t.font.bold = True
        p_t.font.color.rgb = COLOR_TEXT_DARK

    def add_card(slide, left, top, width, height, title, items, badge_text="", badge_color=COLOR_PRIMARY):
        # Card background rectangle
        card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
        card.fill.solid()
        card.fill.fore_color.rgb = COLOR_CARD
        card.line.color.rgb = COLOR_BORDER
        card.line.width = Pt(1.5)
        
        # Text inside
        tb = slide.shapes.add_textbox(left + Inches(0.2), top + Inches(0.15), width - Inches(0.4), height - Inches(0.3))
        tf = tb.text_frame
        tf.word_wrap = True
        
        # Title paragraph
        p0 = tf.paragraphs[0]
        p0.text = title
        p0.font.size = Pt(14)
        p0.font.bold = True
        p0.font.color.rgb = COLOR_TEXT_DARK
        p0.space_after = Pt(8)

        if badge_text:
            p_badge = tf.add_paragraph()
            p_badge.text = f"• {badge_text.upper()}"
            p_badge.font.size = Pt(9)
            p_badge.font.bold = True
            p_badge.font.color.rgb = badge_color
            p_badge.space_after = Pt(8)
            
        for item in items:
            p = tf.add_paragraph()
            p.text = f"• {item}"
            p.font.size = Pt(11)
            p.font.color.rgb = COLOR_TEXT_MUTED
            p.space_after = Pt(4)

    # ==========================================================
    # SLIDE 1: Title Slide (Dark Cosmic Theme)
    # ==========================================================
    s1 = prs.slides.add_slide(blank_layout)
    bg1 = s1.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(13.333), Inches(7.5))
    bg1.fill.solid()
    bg1.fill.fore_color.rgb = COLOR_BG_DARK
    bg1.line.fill.background()

    # Pill badge
    pill1 = s1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(1.2), Inches(1.5), Inches(3.8), Inches(0.45))
    pill1.fill.solid()
    pill1.fill.fore_color.rgb = RGBColor(30, 41, 59)
    pill1.line.color.rgb = COLOR_PRIMARY
    p_pill = pill1.text_frame.paragraphs[0]
    p_pill.text = "★ INFOSYS INTERNSHIP PROJECT DEFENSE"
    p_pill.font.size = Pt(10)
    p_pill.font.bold = True
    p_pill.font.color.rgb = RGBColor(186, 230, 253)
    p_pill.alignment = PP_ALIGN.CENTER

    # Main Title
    t1_box = s1.shapes.add_textbox(Inches(1.2), Inches(2.1), Inches(11), Inches(1.8))
    t1_frame = t1_box.text_frame
    t1_frame.word_wrap = True
    p_t1 = t1_frame.paragraphs[0]
    p_t1.text = "ProcuraCore"
    p_t1.font.size = Pt(44)
    p_t1.font.bold = True
    p_t1.font.color.rgb = RGBColor(255, 255, 255)
    
    p_sub1 = t1_frame.add_paragraph()
    p_sub1.text = "Enterprise Autonomous Procurement & Multi-Tier Approval Governance System"
    p_sub1.font.size = Pt(18)
    p_sub1.font.bold = True
    p_sub1.font.color.rgb = COLOR_PRIMARY

    # Sub details
    desc_box = s1.shapes.add_textbox(Inches(1.2), Inches(4.2), Inches(10.5), Inches(1.2))
    df = desc_box.text_frame
    df.word_wrap = True
    p_desc = df.paragraphs[0]
    p_desc.text = "An end-to-end full-stack platform automating Purchase Requisitions (PR), threshold-based approval hierarchies, Purchase Order (PO) dispatch, Goods Receipt (GRN) verification, and AI-powered Role-Based Access Control."
    p_desc.font.size = Pt(13)
    p_desc.font.color.rgb = RGBColor(203, 213, 225)

    # Tech stack tag box
    tag_box = s1.shapes.add_textbox(Inches(1.2), Inches(5.8), Inches(11), Inches(0.8))
    tf_tag = tag_box.text_frame
    p_tag = tf_tag.paragraphs[0]
    p_tag.text = "Tech Stack: React 18 • Spring Boot 3.3.4 • Java 21 LTS • Spring Data JPA • H2 Database • Tailwind CSS • OpenAPI 3.0"
    p_tag.font.size = Pt(11)
    p_tag.font.bold = True
    p_tag.font.color.rgb = COLOR_EMERALD

    # ==========================================================
    # SLIDE 2: Problem Statement & Objectives
    # ==========================================================
    s2 = prs.slides.add_slide(blank_layout)
    add_header(s2, "Problem Statement & Strategic Objectives", "PROJECT MOTIVATION")

    add_card(s2, Inches(0.8), Inches(1.6), Inches(5.6), Inches(5.2),
             "Industry Challenges in Traditional Procurement",
             [
                 "Manual Paperwork: Slow turnaround for requisitions leading to project delivery bottlenecks.",
                 "Lack of Spend Visibility: Department managers lack real-time telemetry on budget utilization.",
                 "Approval Chaos: High-value purchases bypass executive sign-off or get stuck with wrong approvers.",
                 "Supplier Non-Compliance: Difficulty tracking GSTIN compliance, vendor ratings, and verified status.",
                 "Audit Deficits: Missing digital tamper-proof audit trails for internal and external compliance audits."
             ],
             "Current Operational Gaps", RGBColor(239, 68, 68))

    add_card(s2, Inches(6.8), Inches(1.6), Inches(5.7), Inches(5.2),
             "ProcuraCore Strategic Objectives",
             [
                 "Automated Dynamic Workflows: Tiered routing based on financial thresholds (Tier 1, Tier 2, Tier 3).",
                 "Role-Based Access Control (RBAC): Strict data boundaries for Requesters, Approvers, Officers, and Admins.",
                 "Real-Time Telemetry: Recharts data visualization for monthly spend trends and category breakdown.",
                 "Supply Chain Lifecycle: Automated transition from PR to official PO and warehouse Goods Receipt (GRN).",
                 "Embedded AI Assistant (ProcuraBot): Secure natural language query engine with zero data-leak guarantee."
             ],
             "Core Value Delivered", COLOR_EMERALD)

    # ==========================================================
    # SLIDE 3: High-Level 3-Tier Architecture
    # ==========================================================
    s3 = prs.slides.add_slide(blank_layout)
    add_header(s3, "Enterprise 3-Tier Client-Server Architecture", "SYSTEM ARCHITECTURE")

    add_card(s3, Inches(0.8), Inches(1.6), Inches(3.6), Inches(5.2),
             "1. Presentation Tier (Frontend)",
             [
                 "React 18 Single Page App",
                 "Vite ESM Lightning Build Server",
                 "Tailwind CSS Glassmorphism UI",
                 "Recharts Interactive Analytics",
                 "Axios REST Client (Port 5173)",
                 "ProcuraBot AI Sidepanel Assistant",
                 "Strict RBAC Dynamic View Rendering"
             ],
             "Client Tier", COLOR_PRIMARY)

    add_card(s3, Inches(4.8), Inches(1.6), Inches(3.7), Inches(5.2),
             "2. Application Tier (Backend)",
             [
                 "Spring Boot 3.3.4 on Java 21 LTS",
                 "REST API Controllers (@RestController)",
                 "ApprovalWorkflowEngine (@Service)",
                 "Spring Security 6 + JJWT Filters",
                 "Spring Data JPA Data Access Layer",
                 "SpringDoc OpenAPI 3.0 / Swagger UI",
                 "Automated PO Generation Engine"
             ],
             "Business & Workflow Tier", COLOR_SECONDARY)

    add_card(s3, Inches(8.9), Inches(1.6), Inches(3.6), Inches(5.2),
             "3. Data & Storage Tier (Database)",
             [
                 "H2 In-Memory Relational Engine",
                 "Hibernate 6 ORM Entity Mapping",
                 "Auto Schema Generation (ddl-auto=update)",
                 "DataInitializer Seed Data Runner",
                 "Direct H2 Web Console (/h2-console)",
                 "Zero-Config Portability across machines",
                 "Production-Ready for MySQL/PostgreSQL"
             ],
             "Persistence Tier", COLOR_EMERALD)

    # ==========================================================
    # SLIDE 4: Core 4-Layer Backend Architecture
    # ==========================================================
    s4 = prs.slides.add_slide(blank_layout)
    add_header(s4, "The 4-Layer Spring Boot Backend Architecture", "ENGINEERING DESIGN")

    add_card(s4, Inches(0.8), Inches(1.6), Inches(2.7), Inches(5.2),
             "1. Entity Layer",
             [
                 "PurchaseRequisition.java",
                 "@Entity & @Table mapping",
                 "Defines relational columns",
                 "Primary key (@Id, GeneratedValue)",
                 "OneToMany relationships with Items & ApprovalSteps"
             ],
             "Database Schema", COLOR_PRIMARY)

    add_card(s4, Inches(3.8), Inches(1.6), Inches(2.7), Inches(5.2),
             "2. Repository Layer",
             [
                 "RequisitionRepository.java",
                 "Extends JpaRepository<T, ID>",
                 "Automated CRUD query methods",
                 "Custom derived finders:",
                 "• findByStatus(...)",
                 "• findByDepartmentId(...)",
                 "Zero boilerplate SQL needed"
             ],
             "Data Access (DAO)", COLOR_SECONDARY)

    add_card(s4, Inches(6.8), Inches(1.6), Inches(2.8), Inches(5.2),
             "3. Service Layer",
             [
                 "ApprovalWorkflowEngine.java",
                 "Core business & workflow brain",
                 "Calculates threshold tiers in ₹",
                 "Validates user authority",
                 "Generates sequential steps",
                 "Auto-triggers PO creation upon final signoff"
             ],
             "Workflow Engine", COLOR_EMERALD)

    add_card(s4, Inches(9.9), Inches(1.6), Inches(2.6), Inches(5.2),
             "4. Controller Layer",
             [
                 "RequisitionController.java",
                 "@RestController & @RequestMapping",
                 "Exposes REST endpoints:",
                 "• GET /api/requisitions",
                 "• POST /api/requisitions",
                 "Exchanges JSON with React",
                 "Handles HTTP status codes"
             ],
             "REST API Entry", COLOR_AMBER)

    # ==========================================================
    # SLIDE 5: Approval Workflow Hierarchy & Financial Limits
    # ==========================================================
    s5 = prs.slides.add_slide(blank_layout)
    add_header(s5, "Dynamic Sequential Approval Hierarchy", "WORKFLOW ENGINE")

    add_card(s5, Inches(0.8), Inches(1.6), Inches(3.6), Inches(5.2),
             "Tier 1: Up to ₹10,000",
             [
                 "Authorization Level: Level 1",
                 "Authorized Approver: Department Manager (e.g., John Mitchell)",
                 "Required Role: ROLE_APPROVER",
                 "Scope: Routine operational supplies, software licenses, peripherals",
                 "Action: Single signoff moves request directly to APPROVED"
             ],
             "Department Level", COLOR_PRIMARY)

    add_card(s5, Inches(4.8), Inches(1.6), Inches(3.7), Inches(5.2),
             "Tier 2: ₹10,001 - ₹50,000",
             [
                 "Authorization Level: Level 2",
                 "Authorized Approver: Finance Controller (e.g., Priya Sharma)",
                 "Required Role: ROLE_PROCUREMENT_OFFICER",
                 "Scope: Departmental hardware, cloud infrastructure, service contracts",
                 "Action: Requires sequential Tier 1 signoff before Tier 2 unlocks"
             ],
             "Finance Controller Level", COLOR_AMBER)

    add_card(s5, Inches(8.9), Inches(1.6), Inches(3.6), Inches(5.2),
             "Tier 3: Above ₹50,000",
             [
                 "Authorization Level: Level 3",
                 "Authorized Approver: Executive Director / Board (Admin)",
                 "Required Role: ROLE_ADMIN",
                 "Scope: Enterprise servers, data center clusters, bulk capital procurement",
                 "Action: Requires sequential 3-tier authorization (Manager ➔ Finance ➔ Board)"
             ],
             "Executive Board Level", COLOR_EMERALD)

    # ==========================================================
    # SLIDE 6: Role-Based Access Control (RBAC) & ProcuraBot AI
    # ==========================================================
    s6 = prs.slides.add_slide(blank_layout)
    add_header(s6, "Security Architecture & ProcuraBot AI Assistant", "GOVERNANCE & AI")

    add_card(s6, Inches(0.8), Inches(1.6), Inches(5.6), Inches(5.2),
             "Role-Based Access Control (RBAC) Matrix",
             [
                 "ROLE_REQUESTER (Sarah Jenkins):",
                 "• Can submit PRs, track own requests, and view policy limits.",
                 "• RESTRICTED from viewing enterprise spend, supplier registry, and audit ledger.",
                 "ROLE_APPROVER (John Mitchell):",
                 "• Authorizes Tier 1 departmental requisitions, tracks team budget.",
                 "ROLE_PROCUREMENT_OFFICER (Priya Sharma):",
                 "• Authorizes Tier 2 requisitions, generates POs, records warehouse GRN.",
                 "ROLE_ADMIN (Executive Director):",
                 "• Full unrestricted governance, Tier 3 board signoff, audit export."
             ],
             "Spring Security 6 + JJWT", COLOR_PRIMARY)

    add_card(s6, Inches(6.8), Inches(1.6), Inches(5.7), Inches(5.2),
             "ProcuraBot Embedded AI Assistant",
             [
                 "Conversational Drawer: Interactive sidepanel assistant accessible with 1-click.",
                 "Context-Aware Security: Automatically senses the logged-in user persona.",
                 "Strict RBAC Intent Interceptor:",
                 "• When Requester asks: 'What is total company spend?' ➔ ProcuraBot denies access with a security guardrail notice.",
                 "• When Admin/Officer asks: ProcuraBot calculates committed spend (₹3,64,500), supplier counts, and pending bottlenecks.",
                 "Quick Prompt Suggestions: Pre-built role-tailored inquiries for fast navigation."
             ],
             "Enterprise AI Governance", COLOR_SECONDARY)

    # ==========================================================
    # SLIDE 7: Relational Database Schema & Entities
    # ==========================================================
    s7 = prs.slides.add_slide(blank_layout)
    add_header(s7, "Database Entity Architecture & H2 Console", "DATA MODELING")

    add_card(s7, Inches(0.8), Inches(1.6), Inches(3.6), Inches(5.2),
             "Core Relational Entities",
             [
                 "1. USERS: User credentials, role enum, and department mapping.",
                 "2. DEPARTMENTS: Department code, annual budget, and spend.",
                 "3. SUPPLIERS: Certified vendors with GSTIN, rating, and terms.",
                 "4. CATEGORIES: Classification (Hardware, Cloud, Facilities)."
             ],
             "Master Data", COLOR_PRIMARY)

    add_card(s7, Inches(4.8), Inches(1.6), Inches(3.7), Inches(5.2),
             "Transactional Workflow Entities",
             [
                 "5. PURCHASE_REQUISITIONS: Title, priority, status, total ₹.",
                 "6. REQUISITION_ITEMS: Line items, quantities, and unit prices.",
                 "7. APPROVAL_STEPS: Step name, level, approver, comments.",
                 "8. PURCHASE_ORDERS: Legal contract issued to vendor.",
                 "9. GOODS_RECEIPTS: Delivery verification (GRN)."
             ],
             "Workflow Ledger", COLOR_SECONDARY)

    add_card(s7, Inches(8.9), Inches(1.6), Inches(3.6), Inches(5.2),
             "Database Evaluation Proof",
             [
                 "H2 In-Memory URL: jdbc:h2:mem:procurementdb",
                 "Web Console: http://localhost:8080/h2-console",
                 "User / Pass: sa / (blank)",
                 "Auto-Seed: DataInitializer seeds 100% valid Indian enterprise records.",
                 "Portability: Runs instantly on any laptop without installing MySQL Server."
             ],
             "Evaluator Verification", COLOR_EMERALD)

    # ==========================================================
    # SLIDE 8: Live Demonstration & Viva Guide
    # ==========================================================
    s8 = prs.slides.add_slide(blank_layout)
    add_header(s8, "Live Demonstration Walkthrough & Verification URLs", "VIVA PRESENTATION")

    add_card(s8, Inches(0.8), Inches(1.6), Inches(5.6), Inches(5.2),
             "5-Minute Live System Demonstration Flow",
             [
                 "Step 1: Open Requester View (Sarah Jenkins):",
                 "• Show personal workspace (spend graphs hidden for security).",
                 "• Click '+ Raise New Requisition' (e.g., Servers for ₹60,000).",
                 "Step 2: Switch to Approver (John Mitchell):",
                 "• Review PR in Workflow Approvals ➔ Authorize Level 1.",
                 "Step 3: Switch to Officer (Priya Sharma):",
                 "• Authorize Level 2 Finance signoff.",
                 "Step 4: Switch to Admin (Executive Director):",
                 "• Authorize Level 3 Board signoff ➔ Auto-creates Purchase Order!",
                 "Step 5: Test ProcuraBot AI for role queries."
             ],
             "Golden Demo Script", COLOR_PRIMARY)

    add_card(s8, Inches(6.8), Inches(1.6), Inches(5.7), Inches(5.2),
             "Evaluator Live Verification Endpoints",
             [
                 "Frontend Web Application (React 18 + Vite):",
                 "• URL: http://localhost:5173",
                 "Spring Boot OpenAPI 3.0 Documentation (Swagger):",
                 "• URL: http://localhost:8080/swagger-ui.html",
                 "• Real-time testing of all REST API endpoints.",
                 "H2 In-Memory Database Web Console:",
                 "• URL: http://localhost:8080/h2-console",
                 "• Live SQL queries across 11 relational tables.",
                 "IntelliJ IDEA Project Workspace:",
                 "• ProcurementApplication.java & ApprovalWorkflowEngine.java"
             ],
             "Proof of Implementation", COLOR_EMERALD)

    # Save presentation
    output_path = r"c:\Users\syamc\OneDrive\Documents\antigravity\infosys-internship\ProcuraCore_Project_Defense.pptx"
    prs.save(output_path)
    print(f"Presentation generated successfully at: {output_path}")

if __name__ == "__main__":
    create_deck()
