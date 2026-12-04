import sys
import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE

def create_colorful_deck():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]

    # Vivid Palette
    C_DARK = RGBColor(15, 23, 42)          # Deep Midnight Slate #0f172a
    C_WHITE = RGBColor(255, 255, 255)
    
    # Brand Accents
    C_CYAN = RGBColor(14, 165, 233)        # Cyan #0ea5e9
    C_BLUE = RGBColor(37, 99, 235)         # Vibrant Blue #2563eb
    C_INDIGO = RGBColor(79, 70, 229)       # Royal Indigo #4f46e5
    C_PURPLE = RGBColor(147, 51, 234)      # Vivid Purple #9333ea
    C_EMERALD = RGBColor(16, 185, 129)     # Bright Emerald #10b981
    C_AMBER = RGBColor(245, 158, 11)       # Amber Gold #f59e0b
    C_CORAL = RGBColor(244, 63, 94)        # Vivid Coral / Rose #f43f5e
    C_TEAL = RGBColor(20, 184, 166)        # Teal #14b8a6

    # Card Soft Background Tints
    TINT_BLUE = RGBColor(239, 246, 255)    # Sky 50
    TINT_INDIGO = RGBColor(238, 242, 255)  # Indigo 50
    TINT_EMERALD = RGBColor(236, 253, 245) # Emerald 50
    TINT_AMBER = RGBColor(255, 251, 235)   # Amber 50
    TINT_ROSE = RGBColor(255, 241, 242)    # Rose 50
    TINT_PURPLE = RGBColor(250, 245, 255)  # Purple 50
    TINT_SLATE = RGBColor(248, 250, 252)   # Slate 50

    TEXT_DARK = RGBColor(30, 41, 59)
    TEXT_MUTED = RGBColor(71, 85, 105)

    def add_page_header(slide, title, category="PROCURACORE ENTERPRISE SUITE", cat_color=C_CYAN):
        # Category Pill
        pill = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(0.35), Inches(3.6), Inches(0.35))
        pill.fill.solid()
        pill.fill.fore_color.rgb = cat_color
        pill.line.fill.background()
        p_pill = pill.text_frame.paragraphs[0]
        p_pill.text = f"★ {category.upper()}"
        p_pill.font.size = Pt(9)
        p_pill.font.bold = True
        p_pill.font.color.rgb = C_WHITE
        p_pill.alignment = PP_ALIGN.CENTER

        # Main Title
        tb = slide.shapes.add_textbox(Inches(0.8), Inches(0.72), Inches(11.7), Inches(0.7))
        p = tb.text_frame.paragraphs[0]
        p.text = title
        p.font.size = Pt(22)
        p.font.bold = True
        p.font.color.rgb = TEXT_DARK

    def add_vibrant_card(slide, left, top, width, height, title, items, header_color, bg_tint, icon_symbol="◆"):
        # Base Card Container
        card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
        card.fill.solid()
        card.fill.fore_color.rgb = bg_tint
        card.line.color.rgb = header_color
        card.line.width = Pt(1.5)

        # Colorful Header Band
        band_height = Inches(0.65)
        band = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, band_height)
        band.fill.solid()
        band.fill.fore_color.rgb = header_color
        band.line.fill.background()

        # Band Title
        tb_band = slide.shapes.add_textbox(left + Inches(0.2), top + Inches(0.08), width - Inches(0.4), band_height)
        p_bt = tb_band.text_frame.paragraphs[0]
        p_bt.text = f"{icon_symbol}  {title}"
        p_bt.font.size = Pt(13)
        p_bt.font.bold = True
        p_bt.font.color.rgb = C_WHITE

        # Body Text
        tb_body = slide.shapes.add_textbox(left + Inches(0.25), top + Inches(0.8), width - Inches(0.5), height - Inches(0.9))
        tf = tb_body.text_frame
        tf.word_wrap = True

        for i, item in enumerate(items):
            p = tf.add_paragraph() if i > 0 else tf.paragraphs[0]
            p.text = f"• {item}"
            p.font.size = Pt(10.5)
            p.font.color.rgb = TEXT_MUTED
            p.space_after = Pt(4)

    # ==========================================================
    # SLIDE 1: Title Slide (Cosmic Neon Hero)
    # ==========================================================
    s1 = prs.slides.add_slide(blank_layout)
    bg1 = s1.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(13.333), Inches(7.5))
    bg1.fill.solid()
    bg1.fill.fore_color.rgb = C_DARK
    bg1.line.fill.background()

    accent1 = s1.shapes.add_shape(MSO_SHAPE.OVAL, Inches(10.5), Inches(0.5), Inches(2.2), Inches(2.2))
    accent1.fill.solid()
    accent1.fill.fore_color.rgb = RGBColor(30, 58, 138)
    accent1.line.fill.background()

    accent2 = s1.shapes.add_shape(MSO_SHAPE.OVAL, Inches(9.0), Inches(4.5), Inches(3.5), Inches(3.5))
    accent2.fill.solid()
    accent2.fill.fore_color.rgb = RGBColor(88, 28, 135)
    accent2.line.fill.background()

    pill1 = s1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(1.2), Inches(1.4), Inches(4.2), Inches(0.45))
    pill1.fill.solid()
    pill1.fill.fore_color.rgb = C_BLUE
    pill1.line.fill.background()
    p_pill = pill1.text_frame.paragraphs[0]
    p_pill.text = "★ INFOSYS VIRTUAL INTERNSHIP 2026"
    p_pill.font.size = Pt(11)
    p_pill.font.bold = True
    p_pill.font.color.rgb = C_WHITE
    p_pill.alignment = PP_ALIGN.CENTER

    t1_box = s1.shapes.add_textbox(Inches(1.2), Inches(2.0), Inches(10.5), Inches(2.0))
    tf1 = t1_box.text_frame
    tf1.word_wrap = True
    p_t1 = tf1.paragraphs[0]
    p_t1.text = "ProcuraCore"
    p_t1.font.size = Pt(48)
    p_t1.font.bold = True
    p_t1.font.color.rgb = C_WHITE

    p_sub1 = tf1.add_paragraph()
    p_sub1.text = "Autonomous Enterprise Procurement & Multi-Tier Workflow Platform"
    p_sub1.font.size = Pt(20)
    p_sub1.font.bold = True
    p_sub1.font.color.rgb = C_CYAN

    desc_box = s1.shapes.add_textbox(Inches(1.2), Inches(4.2), Inches(9.5), Inches(1.2))
    df = desc_box.text_frame
    df.word_wrap = True
    p_desc = df.paragraphs[0]
    p_desc.text = "Complete enterprise lifecycle platform integrating automated Purchase Requisitions (PR), financial threshold approval hierarchies, Purchase Orders (PO), Goods Receipt (GRN) verification, and AI-powered Role-Based Access Control."
    p_desc.font.size = Pt(13)
    p_desc.font.color.rgb = RGBColor(203, 213, 225)

    highlights = [
        ("React 18 + Vite", C_CYAN),
        ("Spring Boot 3.3.4", C_EMERALD),
        ("Java 21 LTS", C_AMBER),
        ("H2 In-Memory DB", C_PURPLE),
        ("ProcuraBot AI", C_CORAL)
    ]
    for idx, (h_text, h_color) in enumerate(highlights):
        hp = s1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(1.2 + idx * 2.2), Inches(5.8), Inches(2.0), Inches(0.45))
        hp.fill.solid()
        hp.fill.fore_color.rgb = h_color
        hp.line.fill.background()
        p_hp = hp.text_frame.paragraphs[0]
        p_hp.text = h_text
        p_hp.font.size = Pt(10)
        p_hp.font.bold = True
        p_hp.font.color.rgb = C_WHITE
        p_hp.alignment = PP_ALIGN.CENTER

    # ==========================================================
    # SLIDE 2: Problem vs Solution (Coral vs Emerald)
    # ==========================================================
    s2 = prs.slides.add_slide(blank_layout)
    add_page_header(s2, "Business Problem vs ProcuraCore Solution", "PROJECT MOTIVATION", C_CORAL)

    add_vibrant_card(s2, Inches(0.8), Inches(1.6), Inches(5.6), Inches(5.2),
                     "Traditional Procurement Failures",
                     [
                         "Manual Paper Chasing: Requisitions take 2 to 3 weeks for manual signatures.",
                         "Budget Blindspots: Managers approve purchases with zero live spend telemetry.",
                         "Policy Bypasses: High-value purchases bypass executive board authorization.",
                         "Vendor Verification Deficits: Unverified suppliers lacking GSTIN tax compliance.",
                         "Audit Gaps: Lost paper invoices and zero cryptographic audit ledger."
                     ],
                     C_CORAL, TINT_ROSE, "✕")

    add_vibrant_card(s2, Inches(6.8), Inches(1.6), Inches(5.7), Inches(5.2),
                     "ProcuraCore Automated Value Delivered",
                     [
                         "Sub-Second Routing: Requisitions auto-routed based on exact financial limits in ₹.",
                         "Live Visual Telemetry: Recharts spend trends, budget donuts, and department bars.",
                         "Sequential 3-Tier Security: Automatic escalation to Manager, Finance, and Board.",
                         "Verified Supplier Registry: Statutory GSTIN verification and vendor rating index.",
                         "Immutable Audit Ledger: SHA-256 tamper-proof timestamps for every status change."
                     ],
                     C_EMERALD, TINT_EMERALD, "✓")

    # ==========================================================
    # SLIDE 3: 3-Tier Architecture (Cyan, Indigo, Emerald)
    # ==========================================================
    s3 = prs.slides.add_slide(blank_layout)
    add_page_header(s3, "Enterprise 3-Tier Client-Server Architecture", "SYSTEM ARCHITECTURE", C_BLUE)

    add_vibrant_card(s3, Inches(0.8), Inches(1.6), Inches(3.6), Inches(5.2),
                     "Tier 1: Presentation Layer",
                     [
                         "React 18 Single Page App",
                         "Vite ESM Lightning Fast Dev Server",
                         "Tailwind CSS Glassmorphic Cards",
                         "Recharts Visual Telemetry (INR ₹)",
                         "Lucide SVG Vector Icons",
                         "Axios REST Client (Port 5173)",
                         "ProcuraBot AI Interactive Drawer"
                     ],
                     C_CYAN, TINT_BLUE, "🖥")

    add_vibrant_card(s3, Inches(4.8), Inches(1.6), Inches(3.7), Inches(5.2),
                     "Tier 2: Application Layer",
                     [
                         "Spring Boot 3.3.4 (Java 21 LTS)",
                         "Embedded Tomcat Server (Port 8080)",
                         "RESTful JSON API Controllers",
                         "ApprovalWorkflowEngine (@Service)",
                         "Spring Security 6 + JJWT Auth",
                         "Automated PO Generation Engine",
                         "SpringDoc OpenAPI 3.0 / Swagger UI"
                     ],
                     C_INDIGO, TINT_INDIGO, "⚙")

    add_vibrant_card(s3, Inches(8.9), Inches(1.6), Inches(3.6), Inches(5.2),
                     "Tier 3: Data & Storage Layer",
                     [
                         "H2 In-Memory Relational Engine",
                         "Hibernate 6 ORM Entity Mapping",
                         "Auto Schema (ddl-auto=update)",
                         "DataInitializer Seed Runner",
                         "H2 Web Console (/h2-console)",
                         "Zero-Configuration Portability",
                         "Production-Ready for MySQL"
                     ],
                     C_EMERALD, TINT_EMERALD, "🗄")

    # ==========================================================
    # SLIDE 4: The 4 Backend Files (Cyan, Indigo, Emerald, Amber)
    # ==========================================================
    s4 = prs.slides.add_slide(blank_layout)
    add_page_header(s4, "The 4-Layer Spring Boot Backend Architecture", "ENGINEERING DESIGN", C_INDIGO)

    add_vibrant_card(s4, Inches(0.8), Inches(1.6), Inches(2.7), Inches(5.2),
                     "1. Entity Layer",
                     [
                         "PurchaseRequisition.java",
                         "@Entity & @Table mapping",
                         "Defines relational columns",
                         "Primary key (@Id)",
                         "@OneToMany line items",
                         "@OneToMany approval steps"
                     ],
                     C_CYAN, TINT_BLUE, "①")

    add_vibrant_card(s4, Inches(3.8), Inches(1.6), Inches(2.7), Inches(5.2),
                     "2. Repository Layer",
                     [
                         "RequisitionRepository.java",
                         "Extends JpaRepository<T, ID>",
                         "Automated CRUD SQL",
                         "Custom Derived Queries:",
                         "• findByStatus(...)",
                         "• findByDepartmentId(...)",
                         "Zero manual SQL needed"
                     ],
                     C_INDIGO, TINT_INDIGO, "②")

    add_vibrant_card(s4, Inches(6.8), Inches(1.6), Inches(2.8), Inches(5.2),
                     "3. Service Layer",
                     [
                         "ApprovalWorkflowEngine.java",
                         "The Core Business Brain",
                         "Calculates financial tiers in ₹",
                         "Validates user authority",
                         "Generates sequential steps",
                         "Auto-triggers PO creation"
                     ],
                     C_EMERALD, TINT_EMERALD, "③")

    add_vibrant_card(s4, Inches(9.9), Inches(1.6), Inches(2.6), Inches(5.2),
                     "4. Controller Layer",
                     [
                         "RequisitionController.java",
                         "@RestController endpoints:",
                         "• GET /api/requisitions",
                         "• POST /api/requisitions",
                         "JSON serialization",
                         "Role-Based Security checks"
                     ],
                     C_AMBER, TINT_AMBER, "④")

    # ==========================================================
    # NEW SLIDE 5: COMPLETE END-TO-END FLOWCHART SLIDE
    # ==========================================================
    s5 = prs.slides.add_slide(blank_layout)
    add_page_header(s5, "Complete End-to-End Procurement Lifecycle Flowchart", "SYSTEM FLOWCHART", C_AMBER)

    # 5 Horizontal Stage Cards with connecting arrow badges
    stages = [
        {
            "num": "STAGE 1",
            "title": "PR Initiation",
            "actor": "Requester (Sarah J.)",
            "color": C_CYAN,
            "tint": TINT_BLUE,
            "items": [
                "Enter Requisition Title",
                "Define Items, Qty & Unit ₹",
                "Select Verified Vendor",
                "Submit PR ➔ Generate ID",
                "Status: PENDING_APPROVAL"
            ]
        },
        {
            "num": "STAGE 2",
            "title": "Dynamic Routing",
            "actor": "Workflow Engine",
            "color": C_INDIGO,
            "tint": TINT_INDIGO,
            "items": [
                "Evaluate Total Amount in ₹",
                "<= ₹10K: Tier 1 (Manager)",
                "<= ₹50K: Tier 2 (Finance)",
                "> ₹50K: Tier 3 (Board)",
                "Build Sequential Steps"
            ]
        },
        {
            "num": "STAGE 3",
            "title": "Tier Approvals",
            "actor": "Approver / Officer / Admin",
            "color": C_PURPLE,
            "tint": TINT_PURPLE,
            "items": [
                "Step-by-Step Inbox Review",
                "Role Signature Validation",
                "Record Timestamp & Notes",
                "Decision: Reject or Approve",
                "Final Signoff: APPROVED"
            ]
        },
        {
            "num": "STAGE 4",
            "title": "PO Dispatch",
            "actor": "Procurement Officer",
            "color": C_BLUE,
            "tint": TINT_BLUE,
            "items": [
                "Auto-Trigger PO Generator",
                "Issue PO-202610-xxxx",
                "Attach Terms & GSTIN Tax",
                "Transmit Order to Vendor",
                "Status: PO_GENERATED"
            ]
        },
        {
            "num": "STAGE 5",
            "title": "Goods Receipt",
            "actor": "Warehouse Logistics",
            "color": C_EMERALD,
            "tint": TINT_EMERALD,
            "items": [
                "Vendor Ships Physical Order",
                "Warehouse Inspects Cargo",
                "Verify Delivery Note #",
                "Record GRN (Goods Receipt)",
                "Status: FULFILLED ✓"
            ]
        }
    ]

    card_w = Inches(2.18)
    card_h = Inches(4.0)
    start_x = Inches(0.8)
    gap_x = Inches(0.25)
    top_y = Inches(1.55)

    for i, st in enumerate(stages):
        cx = start_x + i * (card_w + gap_x)
        
        # Outer Card
        scard = s5.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, cx, top_y, card_w, card_h)
        scard.fill.solid()
        scard.fill.fore_color.rgb = st["tint"]
        scard.line.color.rgb = st["color"]
        scard.line.width = Pt(1.5)

        # Stage Number & Header
        sband = s5.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, cx, top_y, card_w, Inches(0.72))
        sband.fill.solid()
        sband.fill.fore_color.rgb = st["color"]
        sband.line.fill.background()

        tb_sh = s5.shapes.add_textbox(cx + Inches(0.1), top_y + Inches(0.06), card_w - Inches(0.2), Inches(0.65))
        tf_sh = tb_sh.text_frame
        tf_sh.word_wrap = True
        p_s0 = tf_sh.paragraphs[0]
        p_s0.text = st["num"]
        p_s0.font.size = Pt(8.5)
        p_s0.font.bold = True
        p_s0.font.color.rgb = RGBColor(241, 245, 249)

        p_s1 = tf_sh.add_paragraph()
        p_s1.text = st["title"]
        p_s1.font.size = Pt(11)
        p_s1.font.bold = True
        p_s1.font.color.rgb = C_WHITE

        # Persona Sub-Pill
        tb_sub = s5.shapes.add_textbox(cx + Inches(0.1), top_y + Inches(0.76), card_w - Inches(0.2), Inches(0.35))
        p_sub = tb_sub.text_frame.paragraphs[0]
        p_sub.text = f"👤 {st['actor']}"
        p_sub.font.size = Pt(8.5)
        p_sub.font.bold = True
        p_sub.font.color.rgb = st["color"]

        # Items
        tb_items = s5.shapes.add_textbox(cx + Inches(0.12), top_y + Inches(1.1), card_w - Inches(0.24), Inches(2.7))
        tfi = tb_items.text_frame
        tfi.word_wrap = True
        for idx, it in enumerate(st["items"]):
            p = tfi.add_paragraph() if idx > 0 else tfi.paragraphs[0]
            p.text = f"• {it}"
            p.font.size = Pt(9.5)
            p.font.color.rgb = TEXT_MUTED
            p.space_after = Pt(3)

        # Directional Arrow indicator between stages
        if i < 4:
            arrow_x = cx + card_w + Inches(0.04)
            arrow_y = top_y + Inches(1.8)
            abox = s5.shapes.add_textbox(arrow_x, arrow_y, gap_x - Inches(0.08), Inches(0.5))
            ap = abox.text_frame.paragraphs[0]
            ap.text = "➔"
            ap.font.size = Pt(16)
            ap.font.bold = True
            ap.font.color.rgb = C_BLUE
            ap.alignment = PP_ALIGN.CENTER

    # Decision Outcome Callouts below Stage 3 (Approval branch)
    # Reject Pill
    rej_box = s5.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(5.66), Inches(5.65), Inches(1.7), Inches(0.36))
    rej_box.fill.solid()
    rej_box.fill.fore_color.rgb = C_CORAL
    rej_box.line.fill.background()
    p_rej = rej_box.text_frame.paragraphs[0]
    p_rej.text = "✕ REJECT ➔ Terminate"
    p_rej.font.size = Pt(8.5)
    p_rej.font.bold = True
    p_rej.font.color.rgb = C_WHITE
    p_rej.alignment = PP_ALIGN.CENTER

    # Approve Pill
    app_box = s5.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(7.5), Inches(5.65), Inches(1.8), Inches(0.36))
    app_box.fill.solid()
    app_box.fill.fore_color.rgb = C_EMERALD
    app_box.line.fill.background()
    p_app = app_box.text_frame.paragraphs[0]
    p_app.text = "✓ APPROVE ➔ Issue PO"
    p_app.font.size = Pt(8.5)
    p_app.font.bold = True
    p_app.font.color.rgb = C_WHITE
    p_app.alignment = PP_ALIGN.CENTER

    # Bottom Full-Width Cross-Cutting Governance Banner
    gov_banner = s5.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(6.15), Inches(11.73), Inches(0.85))
    gov_banner.fill.solid()
    gov_banner.fill.fore_color.rgb = C_DARK
    gov_banner.line.color.rgb = C_CYAN
    gov_banner.line.width = Pt(1.5)

    tb_gb = s5.shapes.add_textbox(Inches(1.0), Inches(6.22), Inches(11.33), Inches(0.7))
    tf_gb = tb_gb.text_frame
    tf_gb.word_wrap = True
    p_gb1 = tf_gb.paragraphs[0]
    p_gb1.text = "🔒 CONTINUOUS CROSS-CUTTING GOVERNANCE & AI SUPPORT ACROSS ALL STAGES"
    p_gb1.font.size = Pt(9.5)
    p_gb1.font.bold = True
    p_gb1.font.color.rgb = C_CYAN

    p_gb2 = tf_gb.add_paragraph()
    p_gb2.text = "• Spring Security 6 RBAC: Enforces role permissions on every transition   • Audit Ledger: Every action stamped with actor, role & timestamp in H2 AUDIT_LOGS table   • ProcuraBot AI: Instant natural language status inquiry with zero data-leak guardrail"
    p_gb2.font.size = Pt(9)
    p_gb2.font.color.rgb = RGBColor(226, 232, 240)

    # ==========================================================
    # SLIDE 6: Approval Workflow Tiers (Blue, Amber, Purple)
    # ==========================================================
    s6 = prs.slides.add_slide(blank_layout)
    add_page_header(s6, "Dynamic Sequential Approval Hierarchy & Financial Tiers", "WORKFLOW ENGINE", C_PURPLE)

    add_vibrant_card(s6, Inches(0.8), Inches(1.6), Inches(3.6), Inches(5.2),
                     "Tier 1: Up to ₹10,000",
                     [
                         "Authority Level: Level 1",
                         "Authorized Role: ROLE_APPROVER",
                         "Persona: Department Manager (John Mitchell)",
                         "Scope: Operational peripherals, licenses, supplies.",
                         "Workflow Action: Single signoff immediately marks request as APPROVED."
                     ],
                     C_BLUE, TINT_BLUE, "Tier 1")

    add_vibrant_card(s6, Inches(4.8), Inches(1.6), Inches(3.7), Inches(5.2),
                     "Tier 2: ₹10,001 - ₹50,000",
                     [
                         "Authority Level: Level 2",
                         "Authorized Role: ROLE_PROCUREMENT_OFFICER",
                         "Persona: Finance Controller (Priya Sharma)",
                         "Scope: Department servers, cloud subscriptions.",
                         "Workflow Action: Requires sequential Tier 1 signoff before Tier 2 unlocks."
                     ],
                     C_AMBER, TINT_AMBER, "Tier 2")

    add_vibrant_card(s6, Inches(8.9), Inches(1.6), Inches(3.6), Inches(5.2),
                     "Tier 3: Above ₹50,000",
                     [
                         "Authority Level: Level 3",
                         "Authorized Role: ROLE_ADMIN",
                         "Persona: Executive Director (Board)",
                         "Scope: Major infrastructure, data center hardware.",
                         "Workflow Action: Sequential signoff: Manager ➔ Finance ➔ Executive Board."
                     ],
                     C_PURPLE, TINT_PURPLE, "Tier 3")

    # ==========================================================
    # SLIDE 7: 4 Personas & RBAC Matrix (Emerald, Blue, Amber, Purple)
    # ==========================================================
    s7 = prs.slides.add_slide(blank_layout)
    add_page_header(s7, "Role-Based Access Control (RBAC) & Personas", "SECURITY MATRIX", C_EMERALD)

    add_vibrant_card(s7, Inches(0.8), Inches(1.6), Inches(2.7), Inches(5.2),
                     "Sarah Jenkins",
                     [
                         "Role: ROLE_REQUESTER",
                         "Department: IT Engineering",
                         "Permissions:",
                         "• Create new requisitions",
                         "• Track own request statuses",
                         "• View approval guidelines",
                         "Restricted from company spend & supplier registry"
                     ],
                     C_EMERALD, TINT_EMERALD, "Requester")

    add_vibrant_card(s7, Inches(3.8), Inches(1.6), Inches(2.7), Inches(5.2),
                     "John Mitchell",
                     [
                         "Role: ROLE_APPROVER",
                         "Department: IT Management",
                         "Permissions:",
                         "• Authorize Tier 1 requests",
                         "• Review department queue",
                         "• Monitor team spend",
                         "• Add audit comments"
                     ],
                     C_BLUE, TINT_BLUE, "Approver")

    add_vibrant_card(s7, Inches(6.8), Inches(1.6), Inches(2.8), Inches(5.2),
                     "Priya Sharma",
                     [
                         "Role: ROLE_PROCUREMENT_OFFICER",
                         "Department: Finance & SCM",
                         "Permissions:",
                         "• Authorize Tier 2 finance",
                         "• Issue Purchase Orders (PO)",
                         "• Onboard vendors & GSTIN",
                         "• Record Goods Receipts (GRN)"
                     ],
                     C_AMBER, TINT_AMBER, "Officer")

    add_vibrant_card(s7, Inches(9.9), Inches(1.6), Inches(2.6), Inches(5.2),
                     "Executive Director",
                     [
                         "Role: ROLE_ADMIN",
                         "Department: Executive Board",
                         "Permissions:",
                         "• Authorize Tier 3 requests",
                         "• Executive spend telemetry",
                         "• Full system audit trail",
                         "• Cryptographic log export"
                     ],
                     C_PURPLE, TINT_PURPLE, "Admin")

    # ==========================================================
    # SLIDE 8: ProcuraBot AI Assistant (Coral & Cyan)
    # ==========================================================
    s8 = prs.slides.add_slide(blank_layout)
    add_page_header(s8, "ProcuraBot: Intelligent AI Procurement Assistant", "AI INNOVATION", C_CORAL)

    add_vibrant_card(s8, Inches(0.8), Inches(1.6), Inches(5.6), Inches(5.2),
                     "Conversational Architecture & Features",
                     [
                         "Dedicated Sidepanel Drawer: Slides out cleanly without reloading page.",
                         "Context-Aware Personas: Detects active role (Requester, Approver, Officer, Admin).",
                         "Dynamic Suggested Inquiries: Auto-generates role-tailored prompt chips.",
                         "Real-Time Data Grounding: Connects live to requisitions, POs, suppliers, and audit logs.",
                         "Fast Natural Language Engine: Instant response times under 600ms."
                     ],
                     C_CYAN, TINT_BLUE, "🤖")

    add_vibrant_card(s8, Inches(6.8), Inches(1.6), Inches(5.7), Inches(5.2),
                     "Strict RBAC Privacy Guardrails",
                     [
                         "The Zero Data-Leak Guarantee:",
                         "• If Requester Sarah asks: 'Show total company spend'",
                         "• Guardrail Interceptor: Intercepts query, returns security restriction notice.",
                         "• Notice: 'Access Restricted. Company-wide spend telemetry is restricted to Officers and Admins.'",
                         "• If Officer Priya asks: ProcuraBot computes ₹3,64,500 committed spend with category breakdowns.",
                         "Enterprise-Grade Compliance: Protects sensitive financial disclosures."
                     ],
                     C_CORAL, TINT_ROSE, "🛡")

    # ==========================================================
    # SLIDE 9: Relational Database Schema & Entities
    # ==========================================================
    s9 = prs.slides.add_slide(blank_layout)
    add_page_header(s9, "Database Architecture & 11 Relational Tables", "DATA MODEL", C_TEAL)

    add_vibrant_card(s9, Inches(0.8), Inches(1.6), Inches(3.6), Inches(5.2),
                     "Master Data Tables",
                     [
                         "1. USERS: User credentials, role enum, department FK.",
                         "2. DEPARTMENTS: Code, annual budget, current spend.",
                         "3. SUPPLIERS: Vendors with GSTIN, rating, payment terms.",
                         "4. CATEGORIES: Classification (Hardware, Cloud, Facilities)."
                     ],
                     C_TEAL, TINT_EMERALD, "Master")

    add_vibrant_card(s9, Inches(4.8), Inches(1.6), Inches(3.7), Inches(5.2),
                     "Workflow & Order Tables",
                     [
                         "5. PURCHASE_REQUISITIONS: PR Number, title, priority, status.",
                         "6. REQUISITION_ITEMS: Description, quantity, unit price.",
                         "7. APPROVAL_STEPS: Level, step name, approver, comments.",
                         "8. PURCHASE_ORDERS: Legal contract issued to vendor.",
                         "9. PO_ITEMS: Contract line items and delivered quantities."
                     ],
                     C_INDIGO, TINT_INDIGO, "Workflow")

    add_vibrant_card(s9, Inches(8.9), Inches(1.6), Inches(3.6), Inches(5.2),
                     "Fulfillment & Governance",
                     [
                         "10. GOODS_RECEIPTS: Warehouse delivery verification (GRN).",
                         "11. AUDIT_LOGS: Immutable ledger tracking action, actor, timestamp, and details.",
                         "H2 Web Console URL: http://localhost:8080/h2-console",
                         "JDBC URL: jdbc:h2:mem:procurementdb",
                         "Zero Setup: Instant evaluation on any laptop."
                     ],
                     C_PURPLE, TINT_PURPLE, "Audit")

    # ==========================================================
    # SLIDE 10: Live Demo Walkthrough (Blue & Emerald)
    # ==========================================================
    s10 = prs.slides.add_slide(blank_layout)
    add_page_header(s10, "Live Demonstration Walkthrough & Endpoints", "VIVA DEFENSE", C_BLUE)

    add_vibrant_card(s10, Inches(0.8), Inches(1.6), Inches(5.6), Inches(5.2),
                     "5-Step Golden Demo Presentation Flow",
                     [
                         "1. Requester Portal (Sarah Jenkins):",
                         "• Show workspace ➔ Create PR for Server (₹60,000) ➔ Submit.",
                         "2. Manager Portal (John Mitchell):",
                         "• Open Approvals ➔ Review PR ➔ Authorize Level 1.",
                         "3. Officer Portal (Priya Sharma):",
                         "• Authorize Level 2 Finance signoff.",
                         "4. Admin Portal (Executive Director):",
                         "• Authorize Level 3 Board ➔ Auto-generates Purchase Order!",
                         "5. Test ProcuraBot AI: Query status and test security guardrail."
                     ],
                     C_BLUE, TINT_BLUE, "▶ Demo Flow")

    add_vibrant_card(s10, Inches(6.8), Inches(1.6), Inches(5.7), Inches(5.2),
                     "Evaluator Live Verification Endpoints",
                     [
                         "Frontend Web Application (React 18 + Vite):",
                         "• URL: http://localhost:5173",
                         "SpringDoc OpenAPI 3.0 Documentation (Swagger):",
                         "• URL: http://localhost:8080/swagger-ui.html",
                         "• Interactive testing of all 15+ REST endpoints.",
                         "H2 Database Web Console:",
                         "• URL: http://localhost:8080/h2-console",
                         "• Live SQL queries across all 11 relational tables.",
                         "IntelliJ IDEA Backend Codebase: Java 21 + Spring Boot 3"
                     ],
                     C_EMERALD, TINT_EMERALD, "🌐 Live Links")

    # ==========================================================
    # SLIDE 11: Conclusion & Q&A
    # ==========================================================
    s11 = prs.slides.add_slide(blank_layout)
    bg11 = s11.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(13.333), Inches(7.5))
    bg11.fill.solid()
    bg11.fill.fore_color.rgb = C_DARK
    bg11.line.fill.background()

    card_center = s11.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(1.8), Inches(1.2), Inches(9.7), Inches(5.1))
    card_center.fill.solid()
    card_center.fill.fore_color.rgb = RGBColor(30, 41, 59)
    card_center.line.color.rgb = C_CYAN
    card_center.line.width = Pt(2.0)

    tb_c = s11.shapes.add_textbox(Inches(2.2), Inches(1.6), Inches(8.9), Inches(4.3))
    tfc = tb_c.text_frame
    tfc.word_wrap = True
    
    p_th = tfc.paragraphs[0]
    p_th.text = "Thank You!"
    p_th.font.size = Pt(40)
    p_th.font.bold = True
    p_th.font.color.rgb = C_WHITE
    p_th.alignment = PP_ALIGN.CENTER

    p_sub = tfc.add_paragraph()
    p_sub.text = "ProcuraCore — Automated Enterprise Procurement Platform"
    p_sub.font.size = Pt(16)
    p_sub.font.bold = True
    p_sub.font.color.rgb = C_CYAN
    p_sub.alignment = PP_ALIGN.CENTER
    p_sub.space_after = Pt(20)

    p_q = tfc.add_paragraph()
    p_q.text = "Questions & Answers (Viva Defense)"
    p_q.font.size = Pt(22)
    p_q.font.bold = True
    p_q.font.color.rgb = C_EMERALD
    p_q.alignment = PP_ALIGN.CENTER
    p_q.space_after = Pt(14)

    p_pts = tfc.add_paragraph()
    p_pts.text = "✓ Full-Stack 3-Tier Architecture (React 18 + Spring Boot 3 + H2 Database)\n✓ End-to-End Automated Flow: PR ➔ Dynamic Routing ➔ Multi-Tier Approvals ➔ PO ➔ GRN\n✓ Strict Role-Based Access Control (RBAC) + ProcuraBot AI Guardrail\n✓ 100% Validated Indian Enterprise Seed Data & GSTIN Tax Compliance"
    p_pts.font.size = Pt(12)
    p_pts.font.color.rgb = RGBColor(226, 232, 240)
    p_pts.alignment = PP_ALIGN.CENTER

    # Save presentation
    output_path = r"c:\Users\syamc\OneDrive\Documents\antigravity\infosys-internship\ProcuraCore_Colorful_Presentation.pptx"
    prs.save(output_path)
    print(f"Colorful presentation with complete flowchart generated successfully at: {output_path}")

if __name__ == "__main__":
    create_colorful_deck()
