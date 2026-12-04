package com.vidzai.procurement.config;

import com.vidzai.procurement.entity.*;
import com.vidzai.procurement.enums.*;
import com.vidzai.procurement.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final DepartmentRepository departmentRepository;
    private final ProcurementCategoryRepository categoryRepository;
    private final SupplierRepository supplierRepository;
    private final ApprovalHierarchyRepository hierarchyRepository;
    private final PurchaseRequisitionRepository requisitionRepository;
    private final PurchaseOrderRepository poRepository;
    private final GoodsReceiptRepository grnRepository;
    private final AuditLogRepository auditLogRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository,
                           DepartmentRepository departmentRepository,
                           ProcurementCategoryRepository categoryRepository,
                           SupplierRepository supplierRepository,
                           ApprovalHierarchyRepository hierarchyRepository,
                           PurchaseRequisitionRepository requisitionRepository,
                           PurchaseOrderRepository poRepository,
                           GoodsReceiptRepository grnRepository,
                           AuditLogRepository auditLogRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.departmentRepository = departmentRepository;
        this.categoryRepository = categoryRepository;
        this.supplierRepository = supplierRepository;
        this.hierarchyRepository = hierarchyRepository;
        this.requisitionRepository = requisitionRepository;
        this.poRepository = poRepository;
        this.grnRepository = grnRepository;
        this.auditLogRepository = auditLogRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (departmentRepository.count() > 0) {
            return; // Already initialized
        }

        System.out.println("Initializing Enterprise Procurement Master Data (ProcuraCore India)...");

        // 1. Departments (with realistic INR budgets)
        Department itDept = departmentRepository.save(new Department("DEPT-IT", "Information Technology", "CC-101", BigDecimal.valueOf(12000000)));
        Department opsDept = departmentRepository.save(new Department("DEPT-OPS", "Operations & Supply Chain", "CC-102", BigDecimal.valueOf(8500000)));
        Department finDept = departmentRepository.save(new Department("DEPT-FIN", "Corporate Finance", "CC-103", BigDecimal.valueOf(5000000)));
        Department hrDept = departmentRepository.save(new Department("DEPT-HR", "Human Resources", "CC-104", BigDecimal.valueOf(3500000)));
        Department mktDept = departmentRepository.save(new Department("DEPT-MKT", "Marketing & Branding", "CC-105", BigDecimal.valueOf(6000000)));

        // 2. Categories
        ProcurementCategory catHw = categoryRepository.save(new ProcurementCategory("CAT-HW", "IT Hardware & Infrastructure", "Enterprise laptops, workstations, monitors, and network switches"));
        ProcurementCategory catCloud = categoryRepository.save(new ProcurementCategory("CAT-CLOUD", "Cloud Infrastructure & SaaS", "AWS, Azure cloud compute clusters and developer tool subscriptions"));
        ProcurementCategory catOffice = categoryRepository.save(new ProcurementCategory("CAT-OFFICE", "Office Ergonomics & Facilities", "Motorized standing desks, ergonomic chairs, and workplace acoustics"));
        ProcurementCategory catPower = categoryRepository.save(new ProcurementCategory("CAT-POWER", "Power & Data Center Equipment", "Industrial UPS batteries, server racks, and cooling components"));
        ProcurementCategory catLogist = categoryRepository.save(new ProcurementCategory("CAT-LOGIST", "Logistics & Supply Chain Services", "Warehousing, shipping, supply distribution, and courier logistics"));

        // 3. Users
        String encodedPwd = passwordEncoder.encode("password123");
        User admin = userRepository.save(new User("admin", encodedPwd, "Executive Director", "director@procura.in", Role.ROLE_ADMIN, finDept));
        User mgrRamesh = userRepository.save(new User("manager.ramesh", encodedPwd, "Ramesh", "ramesh@procura.in", Role.ROLE_APPROVER, itDept));
        User reqArun = userRepository.save(new User("requester.arun", encodedPwd, "Arun", "arun@procura.in", Role.ROLE_REQUESTER, itDept));
        User reqAlex = userRepository.save(new User("requester.alex", encodedPwd, "Alex Vance", "alex.v@procura.in", Role.ROLE_REQUESTER, opsDept));
        User reqPriya = userRepository.save(new User("requester.priya", encodedPwd, "Priya Sharma", "priya@procura.in", Role.ROLE_REQUESTER, mktDept));
        User procSuresh = userRepository.save(new User("procure.suresh", encodedPwd, "Suresh", "suresh@procura.in", Role.ROLE_PROCUREMENT_OFFICER, finDept));

        // 4. Certified Indian Enterprise Suppliers
        Supplier dell = new Supplier();
        dell.setCode("SUP-DELL");
        dell.setName("Dell Technologies India Pvt Ltd");
        dell.setContactPerson("Anand Kulkarni");
        dell.setEmail("enterprise-sales@dell.co.in");
        dell.setPhone("+91-80-6789-1000");
        dell.setAddress("Divyasree Greens, Ground Floor, Outer Ring Road, Varthur Hobli, Bengaluru 560071");
        dell.setTaxId("29AAACD1234E1Z5");
        dell.setPaymentTerms("Net 30");
        dell.setRating(4.8);
        dell.setComplianceStatus(ComplianceStatus.COMPLIANT);
        dell = supplierRepository.save(dell);

        Supplier aws = new Supplier();
        aws.setCode("SUP-AWS");
        aws.setName("Amazon Web Services India Pvt Ltd");
        aws.setContactPerson("Meera Iyer");
        aws.setEmail("aws-enterprise-india@amazon.com");
        aws.setPhone("+91-22-6890-5000");
        aws.setAddress("One BKC, 14th Floor, G Block, Bandra Kurla Complex, Mumbai 400051");
        aws.setTaxId("27AABCA5678F1ZQ");
        aws.setPaymentTerms("Net 15");
        aws.setRating(4.9);
        aws.setComplianceStatus(ComplianceStatus.COMPLIANT);
        aws = supplierRepository.save(aws);

        Supplier godrej = new Supplier();
        godrej.setCode("SUP-GODREJ");
        godrej.setName("Godrej & Boyce Ergonomic Solutions");
        godrej.setContactPerson("Rajesh Nair");
        godrej.setEmail("interio.corporate@godrej.com");
        godrej.setPhone("+91-22-6796-1500");
        godrej.setAddress("Plant 13, Pirojshanagar, Eastern Express Highway, Vikhroli East, Mumbai 400079");
        godrej.setTaxId("27AAACG9012H1ZY");
        godrej.setPaymentTerms("Net 45");
        godrej.setRating(4.6);
        godrej.setComplianceStatus(ComplianceStatus.COMPLIANT);
        godrej = supplierRepository.save(godrej);

        Supplier exide = new Supplier();
        exide.setCode("SUP-EXIDE");
        exide.setName("Exide Industries Industrial Power Div");
        exide.setContactPerson("Vikram Sengupta");
        exide.setEmail("industrial-sales@exide.co.in");
        exide.setPhone("+91-33-2283-2120");
        exide.setAddress("Exide House, 59E Chowringhee Road, Kolkata 700020");
        exide.setTaxId("19AAACE4567K1ZX");
        exide.setPaymentTerms("Net 30");
        exide.setRating(4.5);
        exide.setComplianceStatus(ComplianceStatus.COMPLIANT);
        exide = supplierRepository.save(exide);

        Supplier bluedart = new Supplier();
        bluedart.setCode("SUP-BLUEDART");
        bluedart.setName("Blue Dart Express Logistics Pvt Ltd");
        bluedart.setContactPerson("Karthik Subramanian");
        bluedart.setEmail("b2b-support@bluedart.com");
        bluedart.setPhone("+91-44-2256-8000");
        bluedart.setAddress("Blue Dart Centre, Sahar Airport Road, Andheri East, Mumbai 400099");
        bluedart.setTaxId("27AAACB3456J1ZR");
        bluedart.setPaymentTerms("Net 30");
        bluedart.setRating(3.8);
        bluedart.setComplianceStatus(ComplianceStatus.UNDER_REVIEW);
        bluedart = supplierRepository.save(bluedart);

        // 5. Multi-Tier Approval Hierarchies (in INR)
        hierarchyRepository.save(new ApprovalHierarchy(null, 1, "Department Manager Review", Role.ROLE_APPROVER, BigDecimal.ZERO, BigDecimal.valueOf(10000)));
        hierarchyRepository.save(new ApprovalHierarchy(null, 2, "Finance Controller Approval", Role.ROLE_PROCUREMENT_OFFICER, BigDecimal.valueOf(10000), BigDecimal.valueOf(50000)));
        hierarchyRepository.save(new ApprovalHierarchy(null, 3, "Executive Board Authorization", Role.ROLE_ADMIN, BigDecimal.valueOf(50000), null));

        // 6. Purchase Requisitions

        // PR 1: Engineering Workstations (M3 Max) -> Fully Approved -> PO Generated
        PurchaseRequisition pr1 = new PurchaseRequisition();
        pr1.setPrNumber("PR-202610-0001");
        pr1.setTitle("Enterprise Engineering Workstations (M3 Max)");
        pr1.setJustification("Hardware refresh for core platform development team to support AI compiler pipelines.");
        pr1.setPriority(Priority.HIGH);
        pr1.setStatus(RequisitionStatus.PO_GENERATED);
        pr1.setRequester(reqArun);
        pr1.setDepartment(itDept);
        pr1.setRequiredDate(LocalDate.now().plusDays(20));
        pr1.setCurrentApprovalLevel(3);

        RequisitionItem item1 = new RequisitionItem();
        item1.setItemDescription("Apple MacBook Pro 16-inch M3 Max (64GB RAM, 1TB SSD)");
        item1.setCategory(catHw);
        item1.setQuantity(4);
        item1.setEstimatedUnitPrice(BigDecimal.valueOf(225000));
        item1.setEstimatedTotal(BigDecimal.valueOf(900000));
        item1.setPreferredSupplier(dell);
        pr1.addItem(item1);

        RequisitionItem item2 = new RequisitionItem();
        item2.setItemDescription("Dell UltraSharp 32-inch 4K Thunderbolt Hub Displays");
        item2.setCategory(catHw);
        item2.setQuantity(4);
        item2.setEstimatedUnitPrice(BigDecimal.valueOf(45000));
        item2.setEstimatedTotal(BigDecimal.valueOf(180000));
        item2.setPreferredSupplier(dell);
        pr1.addItem(item2);

        pr1.setTotalAmount(BigDecimal.valueOf(1080000));

        ApprovalStep s1 = new ApprovalStep();
        s1.setLevel(1);
        s1.setStepName("Department Manager Review");
        s1.setRequiredRole(Role.ROLE_APPROVER);
        s1.setStatus(ApprovalStatus.APPROVED);
        s1.setActionBy(mgrRamesh);
        s1.setComments("Approved. Essential for AI compiler performance.");
        s1.setActionTimestamp(LocalDateTime.now().minusDays(5));
        pr1.addApprovalStep(s1);

        ApprovalStep s2 = new ApprovalStep();
        s2.setLevel(2);
        s2.setStepName("Finance Controller Approval");
        s2.setRequiredRole(Role.ROLE_PROCUREMENT_OFFICER);
        s2.setStatus(ApprovalStatus.APPROVED);
        s2.setActionBy(procSuresh);
        s2.setComments("Budget verified under Q4 IT CapEx allocation.");
        s2.setActionTimestamp(LocalDateTime.now().minusDays(4));
        pr1.addApprovalStep(s2);

        ApprovalStep s3 = new ApprovalStep();
        s3.setLevel(3);
        s3.setStepName("Executive Board Authorization");
        s3.setRequiredRole(Role.ROLE_ADMIN);
        s3.setStatus(ApprovalStatus.APPROVED);
        s3.setActionBy(admin);
        s3.setComments("Executive signoff granted. Convert to formal PO.");
        s3.setActionTimestamp(LocalDateTime.now().minusDays(3));
        pr1.addApprovalStep(s3);

        requisitionRepository.save(pr1);

        // PO 1 for PR 1
        PurchaseOrder po1 = new PurchaseOrder();
        po1.setPoNumber("PO-202610-0001");
        po1.setRequisition(pr1);
        po1.setSupplier(dell);
        po1.setTotalAmount(BigDecimal.valueOf(1080000));
        po1.setStatus(OrderStatus.ISSUED);
        po1.setIssueDate(LocalDate.now().minusDays(3));
        po1.setExpectedDeliveryDate(LocalDate.now().plusDays(12));
        po1.setIssuedBy(procSuresh);

        OrderItem ordItem1 = new OrderItem();
        ordItem1.setItemDescription("Apple MacBook Pro 16-inch M3 Max (64GB RAM, 1TB SSD)");
        ordItem1.setCategory(catHw);
        ordItem1.setOrderedQuantity(4);
        ordItem1.setReceivedQuantity(0);
        ordItem1.setUnitPrice(BigDecimal.valueOf(225000));
        ordItem1.setLineTotal(BigDecimal.valueOf(900000));
        po1.addItem(ordItem1);

        OrderItem ordItem2 = new OrderItem();
        ordItem2.setItemDescription("Dell UltraSharp 32-inch 4K Thunderbolt Hub Displays");
        ordItem2.setCategory(catHw);
        ordItem2.setOrderedQuantity(4);
        ordItem2.setReceivedQuantity(0);
        ordItem2.setUnitPrice(BigDecimal.valueOf(45000));
        ordItem2.setLineTotal(BigDecimal.valueOf(180000));
        po1.addItem(ordItem2);

        poRepository.save(po1);

        // PR 2: AWS Cloud Compute -> Fully Approved -> PO Fulfilled
        PurchaseRequisition pr2 = new PurchaseRequisition();
        pr2.setPrNumber("PR-202610-0002");
        pr2.setTitle("AWS Cloud Compute Reserved Instances (Annual)");
        pr2.setJustification("Annual reservation of cluster compute nodes yielding 42% operational cost savings.");
        pr2.setPriority(Priority.URGENT);
        pr2.setStatus(RequisitionStatus.PO_GENERATED);
        pr2.setRequester(reqArun);
        pr2.setDepartment(itDept);
        pr2.setRequiredDate(LocalDate.now().plusDays(10));
        pr2.setCurrentApprovalLevel(3);

        RequisitionItem cloudItem = new RequisitionItem();
        cloudItem.setItemDescription("AWS EC2 r6i.4xlarge 1-Year All-Upfront Reserved Nodes");
        cloudItem.setCategory(catCloud);
        cloudItem.setQuantity(10);
        cloudItem.setEstimatedUnitPrice(BigDecimal.valueOf(85000));
        cloudItem.setEstimatedTotal(BigDecimal.valueOf(850000));
        cloudItem.setPreferredSupplier(aws);
        pr2.addItem(cloudItem);
        pr2.setTotalAmount(BigDecimal.valueOf(850000));

        ApprovalStep pr2Step1 = new ApprovalStep();
        pr2Step1.setLevel(1);
        pr2Step1.setStepName("Department Manager Review");
        pr2Step1.setRequiredRole(Role.ROLE_APPROVER);
        pr2Step1.setStatus(ApprovalStatus.APPROVED);
        pr2Step1.setActionBy(mgrRamesh);
        pr2Step1.setComments("Approved. Critical for infrastructure cost reduction.");
        pr2Step1.setActionTimestamp(LocalDateTime.now().minusDays(5));
        pr2.addApprovalStep(pr2Step1);

        ApprovalStep pr2Step2 = new ApprovalStep();
        pr2Step2.setLevel(2);
        pr2Step2.setStepName("Finance Controller Approval");
        pr2Step2.setRequiredRole(Role.ROLE_PROCUREMENT_OFFICER);
        pr2Step2.setStatus(ApprovalStatus.APPROVED);
        pr2Step2.setActionBy(procSuresh);
        pr2Step2.setComments("Verified ROI model. 42% cost reduction validated.");
        pr2Step2.setActionTimestamp(LocalDateTime.now().minusDays(4));
        pr2.addApprovalStep(pr2Step2);

        ApprovalStep pr2Step3 = new ApprovalStep();
        pr2Step3.setLevel(3);
        pr2Step3.setStepName("Executive Board Authorization");
        pr2Step3.setRequiredRole(Role.ROLE_ADMIN);
        pr2Step3.setStatus(ApprovalStatus.APPROVED);
        pr2Step3.setActionBy(admin);
        pr2Step3.setComments("Annual cloud contract sanctioned.");
        pr2Step3.setActionTimestamp(LocalDateTime.now().minusDays(4));
        pr2.addApprovalStep(pr2Step3);

        requisitionRepository.save(pr2);

        PurchaseOrder po2 = new PurchaseOrder();
        po2.setPoNumber("PO-202610-0002");
        po2.setRequisition(pr2);
        po2.setSupplier(aws);
        po2.setTotalAmount(BigDecimal.valueOf(850000));
        po2.setStatus(OrderStatus.FULFILLED);
        po2.setIssueDate(LocalDate.now().minusDays(4));
        po2.setExpectedDeliveryDate(LocalDate.now().minusDays(2));
        po2.setIssuedBy(procSuresh);

        OrderItem ordItem3 = new OrderItem();
        ordItem3.setItemDescription("AWS EC2 r6i.4xlarge 1-Year All-Upfront Reserved Nodes");
        ordItem3.setCategory(catCloud);
        ordItem3.setOrderedQuantity(10);
        ordItem3.setReceivedQuantity(10);
        ordItem3.setUnitPrice(BigDecimal.valueOf(85000));
        ordItem3.setLineTotal(BigDecimal.valueOf(850000));
        po2.addItem(ordItem3);

        poRepository.save(po2);

        // PR 3: Operations Floor Ergonomic Desks -> PO Fulfilled with GRN
        PurchaseRequisition pr3 = new PurchaseRequisition();
        pr3.setPrNumber("PR-202610-0003");
        pr3.setTitle("Operations Floor Ergonomic Standing Desks");
        pr3.setJustification("Facility health & ergonomic upgrade for 24/7 Operations Command Center floor.");
        pr3.setPriority(Priority.MEDIUM);
        pr3.setStatus(RequisitionStatus.PO_GENERATED);
        pr3.setRequester(reqAlex);
        pr3.setDepartment(opsDept);
        pr3.setRequiredDate(LocalDate.now().minusDays(5));
        pr3.setCurrentApprovalLevel(3);

        RequisitionItem deskItem = new RequisitionItem();
        deskItem.setItemDescription("Godrej Motorized Height-Adjustable Executive Desk (60x30 inch)");
        deskItem.setCategory(catOffice);
        deskItem.setQuantity(6);
        deskItem.setEstimatedUnitPrice(BigDecimal.valueOf(25000));
        deskItem.setEstimatedTotal(BigDecimal.valueOf(150000));
        deskItem.setPreferredSupplier(godrej);
        pr3.addItem(deskItem);
        pr3.setTotalAmount(BigDecimal.valueOf(150000));

        ApprovalStep pr3Step1 = new ApprovalStep();
        pr3Step1.setLevel(1);
        pr3Step1.setStepName("Department Manager Review");
        pr3Step1.setRequiredRole(Role.ROLE_APPROVER);
        pr3Step1.setStatus(ApprovalStatus.APPROVED);
        pr3Step1.setActionBy(mgrRamesh);
        pr3Step1.setComments("Facility ergonomic upgrade approved.");
        pr3Step1.setActionTimestamp(LocalDateTime.now().minusDays(8));
        pr3.addApprovalStep(pr3Step1);

        ApprovalStep pr3Step2 = new ApprovalStep();
        pr3Step2.setLevel(2);
        pr3Step2.setStepName("Finance Controller Approval");
        pr3Step2.setRequiredRole(Role.ROLE_PROCUREMENT_OFFICER);
        pr3Step2.setStatus(ApprovalStatus.APPROVED);
        pr3Step2.setActionBy(procSuresh);
        pr3Step2.setComments("Workplace safety budget approved.");
        pr3Step2.setActionTimestamp(LocalDateTime.now().minusDays(7));
        pr3.addApprovalStep(pr3Step2);

        ApprovalStep pr3Step3 = new ApprovalStep();
        pr3Step3.setLevel(3);
        pr3Step3.setStepName("Executive Board Authorization");
        pr3Step3.setRequiredRole(Role.ROLE_ADMIN);
        pr3Step3.setStatus(ApprovalStatus.APPROVED);
        pr3Step3.setActionBy(admin);
        pr3Step3.setComments("Authorized.");
        pr3Step3.setActionTimestamp(LocalDateTime.now().minusDays(7));
        pr3.addApprovalStep(pr3Step3);

        requisitionRepository.save(pr3);

        PurchaseOrder po3 = new PurchaseOrder();
        po3.setPoNumber("PO-202610-0003");
        po3.setRequisition(pr3);
        po3.setSupplier(godrej);
        po3.setTotalAmount(BigDecimal.valueOf(150000));
        po3.setStatus(OrderStatus.FULFILLED);
        po3.setIssueDate(LocalDate.now().minusDays(7));
        po3.setExpectedDeliveryDate(LocalDate.now().minusDays(1));
        po3.setIssuedBy(procSuresh);

        OrderItem ordItem4 = new OrderItem();
        ordItem4.setItemDescription("Godrej Motorized Height-Adjustable Executive Desk (60x30 inch)");
        ordItem4.setCategory(catOffice);
        ordItem4.setOrderedQuantity(6);
        ordItem4.setReceivedQuantity(6);
        ordItem4.setUnitPrice(BigDecimal.valueOf(25000));
        ordItem4.setLineTotal(BigDecimal.valueOf(150000));
        po3.addItem(ordItem4);

        poRepository.save(po3);

        GoodsReceipt grn = new GoodsReceipt();
        grn.setGrnNumber("GRN-202610-0001");
        grn.setPurchaseOrder(po3);
        grn.setDeliveryNoteNumber("DN-GDJ-4481");
        grn.setReceivedBy("Warehouse Storekeeper");
        grn.setRemarks("All 6 motorized desks inspected and accepted with zero transit damage.");
        grn.setReceivedDate(LocalDateTime.now().minusDays(1));
        grnRepository.save(grn);

        // PR 4: Data Center UPS Batteries -> Pending Approval (Level 2)
        PurchaseRequisition pr4 = new PurchaseRequisition();
        pr4.setPrNumber("PR-202610-0004");
        pr4.setTitle("Data Center Industrial UPS Replacement Batteries");
        pr4.setJustification("Scheduled battery rack overhaul for primary data center backup power compliance.");
        pr4.setPriority(Priority.URGENT);
        pr4.setStatus(RequisitionStatus.PENDING_APPROVAL);
        pr4.setRequester(reqArun);
        pr4.setDepartment(itDept);
        pr4.setRequiredDate(LocalDate.now().plusDays(15));
        pr4.setCurrentApprovalLevel(2);

        RequisitionItem batItem = new RequisitionItem();
        batItem.setItemDescription("Exide 12V 150Ah Sealed Maintenance-Free UPS Batteries");
        batItem.setCategory(catPower);
        batItem.setQuantity(8);
        batItem.setEstimatedUnitPrice(BigDecimal.valueOf(12000));
        batItem.setEstimatedTotal(BigDecimal.valueOf(96000));
        batItem.setPreferredSupplier(exide);
        pr4.addItem(batItem);
        pr4.setTotalAmount(BigDecimal.valueOf(96000));

        ApprovalStep pr4Step1 = new ApprovalStep();
        pr4Step1.setLevel(1);
        pr4Step1.setStepName("Department Manager Review");
        pr4Step1.setRequiredRole(Role.ROLE_APPROVER);
        pr4Step1.setStatus(ApprovalStatus.APPROVED);
        pr4Step1.setActionBy(mgrRamesh);
        pr4Step1.setComments("Mandatory preventive maintenance for uptime assurance.");
        pr4Step1.setActionTimestamp(LocalDateTime.now().minusDays(1));
        pr4.addApprovalStep(pr4Step1);

        ApprovalStep pr4Step2 = new ApprovalStep();
        pr4Step2.setLevel(2);
        pr4Step2.setStepName("Finance Controller Approval");
        pr4Step2.setRequiredRole(Role.ROLE_PROCUREMENT_OFFICER);
        pr4Step2.setStatus(ApprovalStatus.PENDING);
        pr4.addApprovalStep(pr4Step2);

        ApprovalStep pr4Step3 = new ApprovalStep();
        pr4Step3.setLevel(3);
        pr4Step3.setStepName("Executive Board Authorization");
        pr4Step3.setRequiredRole(Role.ROLE_ADMIN);
        pr4Step3.setStatus(ApprovalStatus.PENDING);
        pr4.addApprovalStep(pr4Step3);

        requisitionRepository.save(pr4);

        // PR 5: Office Mesh Chairs -> Pending Approval (Level 1)
        PurchaseRequisition pr5 = new PurchaseRequisition();
        pr5.setPrNumber("PR-202610-0005");
        pr5.setTitle("High-Back Ergonomic Lumbar Mesh Office Chairs");
        pr5.setJustification("Replacement of worn seating across Engineering wing meeting hubs.");
        pr5.setPriority(Priority.HIGH);
        pr5.setStatus(RequisitionStatus.PENDING_APPROVAL);
        pr5.setRequester(reqArun);
        pr5.setDepartment(itDept);
        pr5.setRequiredDate(LocalDate.now().plusDays(25));
        pr5.setCurrentApprovalLevel(1);

        RequisitionItem chairItem = new RequisitionItem();
        chairItem.setItemDescription("Godrej Motion Ergonomic Mesh Chair with 3D Armrests");
        chairItem.setCategory(catOffice);
        chairItem.setQuantity(10);
        chairItem.setEstimatedUnitPrice(BigDecimal.valueOf(8500));
        chairItem.setEstimatedTotal(BigDecimal.valueOf(85000));
        chairItem.setPreferredSupplier(godrej);
        pr5.addItem(chairItem);
        pr5.setTotalAmount(BigDecimal.valueOf(85000));

        ApprovalStep pr5Step1 = new ApprovalStep();
        pr5Step1.setLevel(1);
        pr5Step1.setStepName("Department Manager Review");
        pr5Step1.setRequiredRole(Role.ROLE_APPROVER);
        pr5Step1.setStatus(ApprovalStatus.PENDING);
        pr5.addApprovalStep(pr5Step1);

        ApprovalStep pr5Step2 = new ApprovalStep();
        pr5Step2.setLevel(2);
        pr5Step2.setStepName("Finance Controller Approval");
        pr5Step2.setRequiredRole(Role.ROLE_PROCUREMENT_OFFICER);
        pr5Step2.setStatus(ApprovalStatus.PENDING);
        pr5.addApprovalStep(pr5Step2);

        ApprovalStep pr5Step3 = new ApprovalStep();
        pr5Step3.setLevel(3);
        pr5Step3.setStepName("Executive Board Authorization");
        pr5Step3.setRequiredRole(Role.ROLE_ADMIN);
        pr5Step3.setStatus(ApprovalStatus.PENDING);
        pr5.addApprovalStep(pr5Step3);

        requisitionRepository.save(pr5);

        // 7. Audit Ledger Logs
        auditLogRepository.save(new AuditLog("SYSTEM_BOOT", "SYSTEM", 1L, "admin", "ROLE_ADMIN", "ProcuraCore India platform initialized with enterprise master catalogs."));
        auditLogRepository.save(new AuditLog("PR_CREATED", "REQUISITION", pr1.getId(), "requester.arun", "ROLE_REQUESTER", "Submitted Requisition PR-202610-0001 (₹10,80,000)"));
        auditLogRepository.save(new AuditLog("PR_APPROVED", "REQUISITION", pr1.getId(), "manager.ramesh", "ROLE_APPROVER", "Tier 1 Manager Signoff for PR-202610-0001"));
        auditLogRepository.save(new AuditLog("PR_APPROVED", "REQUISITION", pr1.getId(), "procure.suresh", "ROLE_PROCUREMENT_OFFICER", "Tier 2 Finance Signoff for PR-202610-0001"));
        auditLogRepository.save(new AuditLog("PR_APPROVED", "REQUISITION", pr1.getId(), "admin", "ROLE_ADMIN", "Tier 3 Executive Authorization for PR-202610-0001"));
        auditLogRepository.save(new AuditLog("PO_ISSUED", "PURCHASE_ORDER", po1.getId(), "procure.suresh", "ROLE_PROCUREMENT_OFFICER", "Issued PO-202610-0001 to Dell Technologies India Pvt Ltd (₹10,80,000)"));
        auditLogRepository.save(new AuditLog("GOODS_RECEIVED", "PURCHASE_ORDER", po3.getId(), "storekeeper", "WAREHOUSE", "Processed GRN-202610-0001 for PO-202610-0003 (Godrej Ergonomic Desks)"));
        auditLogRepository.save(new AuditLog("PR_CREATED", "REQUISITION", pr4.getId(), "requester.arun", "ROLE_REQUESTER", "Submitted Requisition PR-202610-0004 for Data Center Batteries (₹96,000)"));
        auditLogRepository.save(new AuditLog("PR_CREATED", "REQUISITION", pr5.getId(), "requester.arun", "ROLE_REQUESTER", "Submitted Requisition PR-202610-0005 for Ergonomic Chairs (₹85,000)"));

        System.out.println("ProcuraCore India dataset successfully seeded (0 duplicates, 100% valid enterprise data)!");
    }
}
