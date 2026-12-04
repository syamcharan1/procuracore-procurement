// ============================================================================
// ProcuraCore Enterprise Baseline Master Data & Workflow Mocks
// Realistic enterprise Indian procurement dataset (INR / ₹) with 0 duplicates.
// ============================================================================

export const INITIAL_USERS = [
  { id: 1, username: 'admin', fullName: 'Executive Director', email: 'director@procura.in', role: 'ROLE_ADMIN', departmentName: 'Corporate Finance', dept: 'Corporate Finance' },
  { id: 2, username: 'manager.ramesh', fullName: 'Ramesh', email: 'ramesh@procura.in', role: 'ROLE_APPROVER', departmentName: 'Information Technology', dept: 'Information Technology' },
  { id: 3, username: 'procure.suresh', fullName: 'Suresh', email: 'suresh@procura.in', role: 'ROLE_PROCUREMENT_OFFICER', departmentName: 'Corporate Finance', dept: 'Corporate Finance' },
  { id: 4, username: 'requester.arun', fullName: 'Arun', email: 'arun@procura.in', role: 'ROLE_REQUESTER', departmentName: 'Information Technology', dept: 'Information Technology' },
  { id: 5, username: 'requester.alex', fullName: 'Alex Vance', email: 'alex.v@procura.in', role: 'ROLE_REQUESTER', departmentName: 'Operations & Supply Chain', dept: 'Operations & Supply Chain' },
  { id: 6, username: 'requester.priya', fullName: 'Priya Sharma', email: 'priya@procura.in', role: 'ROLE_REQUESTER', departmentName: 'Marketing & Branding', dept: 'Marketing & Branding' }
];

export const INITIAL_CATEGORIES = [
  { id: 1, categoryCode: 'CAT-HW', name: 'IT Hardware & Infrastructure', description: 'Enterprise laptops, workstations, monitors, and network switches' },
  { id: 2, categoryCode: 'CAT-CLOUD', name: 'Cloud Infrastructure & SaaS', description: 'AWS, Azure cloud compute clusters and developer tool subscriptions' },
  { id: 3, categoryCode: 'CAT-OFFICE', name: 'Office Ergonomics & Facilities', description: 'Motorized standing desks, ergonomic chairs, and workplace acoustics' },
  { id: 4, categoryCode: 'CAT-POWER', name: 'Power & Data Center Equipment', description: 'Industrial UPS batteries, server racks, and cooling components' }
];

export const INITIAL_SUPPLIERS = [
  { 
    id: 1, 
    code: 'SUP-DELL', 
    name: 'Dell Technologies India Pvt Ltd', 
    contactPerson: 'Anand Kulkarni', 
    email: 'enterprise-sales@dell.co.in', 
    phone: '+91-80-6789-1000', 
    address: 'Divyasree Greens, Ground Floor, Outer Ring Road, Varthur Hobli, Bengaluru 560071', 
    taxId: '29AAACD1234E1Z5', 
    paymentTerms: 'Net 30', 
    rating: 4.8, 
    complianceStatus: 'COMPLIANT' 
  },
  { 
    id: 2, 
    code: 'SUP-AWS', 
    name: 'Amazon Web Services India Pvt Ltd', 
    contactPerson: 'Meera Iyer', 
    email: 'aws-enterprise-india@amazon.com', 
    phone: '+91-22-6890-5000', 
    address: 'One BKC, 14th Floor, G Block, Bandra Kurla Complex, Mumbai 400051', 
    taxId: '27AABCA5678F1ZQ', 
    paymentTerms: 'Net 15', 
    rating: 4.9, 
    complianceStatus: 'COMPLIANT' 
  },
  { 
    id: 3, 
    code: 'SUP-GODREJ', 
    name: 'Godrej & Boyce Ergonomic Solutions', 
    contactPerson: 'Rajesh Nair', 
    email: 'interio.corporate@godrej.com', 
    phone: '+91-22-6796-1500', 
    address: 'Plant 13, Pirojshanagar, Eastern Express Highway, Vikhroli East, Mumbai 400079', 
    taxId: '27AAACG9012H1ZY', 
    paymentTerms: 'Net 45', 
    rating: 4.6, 
    complianceStatus: 'COMPLIANT' 
  },
  { 
    id: 4, 
    code: 'SUP-EXIDE', 
    name: 'Exide Industries Industrial Power Div', 
    contactPerson: 'Vikram Sengupta', 
    email: 'industrial-sales@exide.co.in', 
    phone: '+91-33-2283-2120', 
    address: 'Exide House, 59E Chowringhee Road, Kolkata 700020', 
    taxId: '19AAACE4567K1ZX', 
    paymentTerms: 'Net 30', 
    rating: 4.5, 
    complianceStatus: 'COMPLIANT' 
  },
  { 
    id: 5, 
    code: 'SUP-BLUEDART', 
    name: 'Blue Dart Express Logistics Pvt Ltd', 
    contactPerson: 'Karthik Subramanian', 
    email: 'b2b-support@bluedart.com', 
    phone: '+91-44-2256-8000', 
    address: 'Blue Dart Centre, Sahar Airport Road, Andheri East, Mumbai 400099', 
    taxId: '27AAACB3456J1ZR', 
    paymentTerms: 'Net 30', 
    rating: 3.8, 
    complianceStatus: 'UNDER_REVIEW' 
  }
];

export const INITIAL_REQUISITIONS = [
  {
    id: 1,
    prNumber: 'PR-202610-0001',
    title: 'Enterprise Engineering Workstations (M3 Max)',
    justification: 'Hardware refresh for core platform development team to support AI compiler pipelines.',
    priority: 'HIGH',
    status: 'PO_GENERATED',
    totalAmount: 1080000,
    department: { id: 1, code: 'DEPT-IT', name: 'Information Technology' },
    requester: { id: 3, username: 'requester.arun', fullName: 'Arun', role: 'ROLE_REQUESTER' },
    currentApprovalLevel: 3,
    requiredDate: '2026-10-25',
    createdAt: '2026-10-01T10:15:00',
    approvalSteps: [
      { id: 1, level: 1, stepName: 'Department Manager Review', requiredRole: 'ROLE_APPROVER', status: 'APPROVED', actionBy: { fullName: 'Ramesh' }, actionTimestamp: '2026-10-01T14:30:00', comments: 'Approved. Essential for AI compiler performance.' },
      { id: 2, level: 2, stepName: 'Finance Controller Approval', requiredRole: 'ROLE_PROCUREMENT_OFFICER', status: 'APPROVED', actionBy: { fullName: 'Suresh' }, actionTimestamp: '2026-10-02T11:20:00', comments: 'Budget verified under Q4 IT CapEx allocation.' },
      { id: 3, level: 3, stepName: 'Executive Board Authorization', requiredRole: 'ROLE_ADMIN', status: 'APPROVED', actionBy: { fullName: 'Executive Director' }, actionTimestamp: '2026-10-02T16:45:00', comments: 'Executive signoff granted. Convert to formal PO.' }
    ],
    items: [
      { id: 1, itemDescription: 'Apple MacBook Pro 16-inch M3 Max (64GB RAM, 1TB SSD)', quantity: 4, estimatedUnitPrice: 225000, estimatedTotal: 900000 },
      { id: 2, itemDescription: 'Dell UltraSharp 32-inch 4K Thunderbolt Hub Displays', quantity: 4, estimatedUnitPrice: 45000, estimatedTotal: 180000 }
    ]
  },
  {
    id: 2,
    prNumber: 'PR-202610-0002',
    title: 'AWS Cloud Compute Reserved Instances (Annual)',
    justification: 'Annual reservation of cluster compute nodes yielding 42% operational cost savings.',
    priority: 'URGENT',
    status: 'PO_GENERATED',
    totalAmount: 850000,
    department: { id: 1, code: 'DEPT-IT', name: 'Information Technology' },
    requester: { id: 3, username: 'requester.arun', fullName: 'Arun', role: 'ROLE_REQUESTER' },
    currentApprovalLevel: 3,
    requiredDate: '2026-10-18',
    createdAt: '2026-10-02T09:40:00',
    approvalSteps: [
      { id: 4, level: 1, stepName: 'Department Manager Review', requiredRole: 'ROLE_APPROVER', status: 'APPROVED', actionBy: { fullName: 'Ramesh' }, actionTimestamp: '2026-10-02T10:15:00', comments: 'Approved. Critical for infrastructure cost reduction.' },
      { id: 5, level: 2, stepName: 'Finance Controller Approval', requiredRole: 'ROLE_PROCUREMENT_OFFICER', status: 'APPROVED', actionBy: { fullName: 'Suresh' }, actionTimestamp: '2026-10-02T13:00:00', comments: 'Verified ROI model. 42% cost reduction validated.' },
      { id: 6, level: 3, stepName: 'Executive Board Authorization', requiredRole: 'ROLE_ADMIN', status: 'APPROVED', actionBy: { fullName: 'Executive Director' }, actionTimestamp: '2026-10-02T15:10:00', comments: 'Annual cloud contract sanctioned.' }
    ],
    items: [
      { id: 3, itemDescription: 'AWS EC2 r6i.4xlarge 1-Year All-Upfront Reserved Nodes', quantity: 10, estimatedUnitPrice: 85000, estimatedTotal: 850000 }
    ]
  },
  {
    id: 3,
    prNumber: 'PR-202610-0003',
    title: 'Operations Floor Ergonomic Standing Desks',
    justification: 'Facility health & ergonomic upgrade for 24/7 Operations Command Center floor.',
    priority: 'MEDIUM',
    status: 'PO_GENERATED',
    totalAmount: 150000,
    department: { id: 2, code: 'DEPT-OPS', name: 'Operations & Supply Chain' },
    requester: { id: 4, username: 'requester.alex', fullName: 'Alex Vance', role: 'ROLE_REQUESTER' },
    currentApprovalLevel: 3,
    requiredDate: '2026-10-10',
    createdAt: '2026-09-25T11:00:00',
    approvalSteps: [
      { id: 7, level: 1, stepName: 'Department Manager Review', requiredRole: 'ROLE_APPROVER', status: 'APPROVED', actionBy: { fullName: 'Ramesh' }, actionTimestamp: '2026-09-26T09:30:00', comments: 'Facility ergonomic upgrade approved.' },
      { id: 8, level: 2, stepName: 'Finance Controller Approval', requiredRole: 'ROLE_PROCUREMENT_OFFICER', status: 'APPROVED', actionBy: { fullName: 'Suresh' }, actionTimestamp: '2026-09-26T14:40:00', comments: 'Workplace safety budget approved.' },
      { id: 9, level: 3, stepName: 'Executive Board Authorization', requiredRole: 'ROLE_ADMIN', status: 'APPROVED', actionBy: { fullName: 'Executive Director' }, actionTimestamp: '2026-09-27T10:15:00', comments: 'Authorized.' }
    ],
    items: [
      { id: 4, itemDescription: 'Godrej Motorized Height-Adjustable Executive Desk (60x30 inch)', quantity: 6, estimatedUnitPrice: 25000, estimatedTotal: 150000 }
    ]
  },
  {
    id: 4,
    prNumber: 'PR-202610-0004',
    title: 'Data Center Industrial UPS Replacement Batteries',
    justification: 'Scheduled battery rack overhaul for primary data center backup power compliance.',
    priority: 'URGENT',
    status: 'PENDING_APPROVAL',
    totalAmount: 96000,
    department: { id: 1, code: 'DEPT-IT', name: 'Information Technology' },
    requester: { id: 3, username: 'requester.arun', fullName: 'Arun', role: 'ROLE_REQUESTER' },
    currentApprovalLevel: 2,
    requiredDate: '2026-10-20',
    createdAt: '2026-10-05T09:15:00',
    approvalSteps: [
      { id: 10, level: 1, stepName: 'Department Manager Review', requiredRole: 'ROLE_APPROVER', status: 'APPROVED', actionBy: { fullName: 'Ramesh' }, actionTimestamp: '2026-10-05T11:30:00', comments: 'Mandatory preventive maintenance for uptime assurance.' },
      { id: 11, level: 2, stepName: 'Finance Controller Approval', requiredRole: 'ROLE_PROCUREMENT_OFFICER', status: 'PENDING' },
      { id: 12, level: 3, stepName: 'Executive Board Authorization', requiredRole: 'ROLE_ADMIN', status: 'PENDING' }
    ],
    items: [
      { id: 5, itemDescription: 'Exide 12V 150Ah Sealed Maintenance-Free UPS Batteries', quantity: 8, estimatedUnitPrice: 12000, estimatedTotal: 96000 }
    ]
  },
  {
    id: 5,
    prNumber: 'PR-202610-0005',
    title: 'High-Back Ergonomic Lumbar Mesh Office Chairs',
    justification: 'Replacement of worn seating across Engineering wing meeting hubs.',
    priority: 'HIGH',
    status: 'PENDING_APPROVAL',
    totalAmount: 85000,
    department: { id: 1, code: 'DEPT-IT', name: 'Information Technology' },
    requester: { id: 3, username: 'requester.arun', fullName: 'Arun', role: 'ROLE_REQUESTER' },
    currentApprovalLevel: 1,
    requiredDate: '2026-10-24',
    createdAt: '2026-10-06T14:20:00',
    approvalSteps: [
      { id: 13, level: 1, stepName: 'Department Manager Review', requiredRole: 'ROLE_APPROVER', status: 'PENDING' },
      { id: 14, level: 2, stepName: 'Finance Controller Approval', requiredRole: 'ROLE_PROCUREMENT_OFFICER', status: 'PENDING' },
      { id: 15, level: 3, stepName: 'Executive Board Authorization', requiredRole: 'ROLE_ADMIN', status: 'PENDING' }
    ],
    items: [
      { id: 6, itemDescription: 'Godrej Motion Ergonomic Mesh Chair with 3D Armrests', quantity: 10, estimatedUnitPrice: 8500, estimatedTotal: 85000 }
    ]
  },
  {
    id: 6,
    prNumber: 'PR-202610-0006',
    title: 'Developer Ergonomic Peripherals & Noise-Canceling Headsets',
    justification: 'Equipping senior distributed engineering leads with ergonomic wireless input kits and active noise-canceling headsets for focused programming.',
    priority: 'MEDIUM',
    status: 'APPROVED',
    totalAmount: 44000,
    department: { id: 1, code: 'DEPT-IT', name: 'Information Technology' },
    requester: { id: 3, username: 'requester.arun', fullName: 'Arun', role: 'ROLE_REQUESTER' },
    currentApprovalLevel: 2,
    requiredDate: '2026-10-28',
    createdAt: '2026-10-08T11:20:00',
    approvalSteps: [
      { id: 16, level: 1, stepName: 'Department Manager Review', requiredRole: 'ROLE_APPROVER', status: 'APPROVED', actionBy: { fullName: 'Ramesh' }, actionTimestamp: '2026-10-08T14:15:00', comments: 'Approved under team peripheral welfare allowance.' },
      { id: 17, level: 2, stepName: 'Finance Controller Approval', requiredRole: 'ROLE_PROCUREMENT_OFFICER', status: 'APPROVED', actionBy: { fullName: 'Suresh' }, actionTimestamp: '2026-10-09T10:00:00', comments: 'Tier 2 signoff verified within operational threshold.' }
    ],
    items: [
      { id: 7, itemDescription: 'Logitech MX Master 3S Wireless Mouse & Mechanical Keyboard Kit', quantity: 1, estimatedUnitPrice: 18000, estimatedTotal: 18000 },
      { id: 8, itemDescription: 'Jabra Evolve2 85 Wireless Active Noise-Canceling Headset', quantity: 1, estimatedUnitPrice: 26000, estimatedTotal: 26000 }
    ]
  },
  {
    id: 7,
    prNumber: 'PR-202610-0007',
    title: 'GitHub Enterprise Cloud Team Developer Licenses (50 Seats)',
    justification: 'Annual renewal of GitHub Enterprise Cloud with Advanced Security code scanning, automated CI/CD pipelines, and secret detection.',
    priority: 'URGENT',
    status: 'PENDING_APPROVAL',
    totalAmount: 95000,
    department: { id: 1, code: 'DEPT-IT', name: 'Information Technology' },
    requester: { id: 3, username: 'requester.arun', fullName: 'Arun', role: 'ROLE_REQUESTER' },
    currentApprovalLevel: 1,
    requiredDate: '2026-10-30',
    createdAt: '2026-10-10T09:30:00',
    approvalSteps: [
      { id: 18, level: 1, stepName: 'Department Manager Review', requiredRole: 'ROLE_APPROVER', status: 'PENDING' },
      { id: 19, level: 2, stepName: 'Finance Controller Approval', requiredRole: 'ROLE_PROCUREMENT_OFFICER', status: 'PENDING' },
      { id: 20, level: 3, stepName: 'Executive Board Authorization', requiredRole: 'ROLE_ADMIN', status: 'PENDING' }
    ],
    items: [
      { id: 9, itemDescription: 'GitHub Enterprise Cloud Team Subscription (50 Developer Seats)', quantity: 1, estimatedUnitPrice: 95000, estimatedTotal: 95000 }
    ]
  },
  {
    id: 8,
    prNumber: 'PR-202610-0008',
    title: 'Samsung 990 Pro 2TB High-Speed NVMe PCIe 4.0 Storage Drives',
    justification: 'High-IOPS local NVMe cache expansion for staging servers and continuous performance regression testing.',
    priority: 'LOW',
    status: 'APPROVED',
    totalAmount: 33000,
    department: { id: 1, code: 'DEPT-IT', name: 'Information Technology' },
    requester: { id: 3, username: 'requester.arun', fullName: 'Arun', role: 'ROLE_REQUESTER' },
    currentApprovalLevel: 2,
    requiredDate: '2026-11-05',
    createdAt: '2026-10-11T16:45:00',
    approvalSteps: [
      { id: 21, level: 1, stepName: 'Department Manager Review', requiredRole: 'ROLE_APPROVER', status: 'APPROVED', actionBy: { fullName: 'Ramesh' }, actionTimestamp: '2026-10-12T11:00:00', comments: 'Approved for test server cluster.' },
      { id: 22, level: 2, stepName: 'Finance Controller Approval', requiredRole: 'ROLE_PROCUREMENT_OFFICER', status: 'APPROVED', actionBy: { fullName: 'Suresh' }, actionTimestamp: '2026-10-12T15:20:00', comments: 'Verified and authorized.' }
    ],
    items: [
      { id: 10, itemDescription: 'Samsung 990 Pro 2TB NVMe PCIe 4.0 Internal M.2 SSD', quantity: 2, estimatedUnitPrice: 16500, estimatedTotal: 33000 }
    ]
  }
];

export const ENTERPRISE_CATALOG_ITEMS = [
  // 1. IT Hardware & Computing
  { id: 'cat-1', name: 'Apple MacBook Pro 16" M3 Max (64GB RAM, 1TB SSD)', categoryId: 1, categoryName: 'IT Hardware & Infrastructure', estimatedUnitPrice: 225000, supplierId: 1, supplierName: 'Dell Technologies India Pvt Ltd' },
  { id: 'cat-2', name: 'Dell PowerEdge R750 2U Rack Server (2x Intel Xeon 64C)', categoryId: 1, categoryName: 'IT Hardware & Infrastructure', estimatedUnitPrice: 350000, supplierId: 1, supplierName: 'Dell Technologies India Pvt Ltd' },
  { id: 'cat-3', name: 'Lenovo ThinkPad X1 Carbon Gen 12 (32GB RAM, 1TB SSD)', categoryId: 1, categoryName: 'IT Hardware & Infrastructure', estimatedUnitPrice: 165000, supplierId: 1, supplierName: 'Dell Technologies India Pvt Ltd' },
  { id: 'cat-4', name: 'Dell UltraSharp 32" 4K Thunderbolt Hub Monitor (U3224KB)', categoryId: 1, categoryName: 'IT Hardware & Infrastructure', estimatedUnitPrice: 45000, supplierId: 1, supplierName: 'Dell Technologies India Pvt Ltd' },
  { id: 'cat-5', name: 'Apple Mac Studio M2 Ultra (128GB Unified Memory)', categoryId: 1, categoryName: 'IT Hardware & Infrastructure', estimatedUnitPrice: 399000, supplierId: 1, supplierName: 'Dell Technologies India Pvt Ltd' },
  { id: 'cat-6', name: 'Samsung 34" Curved UltraWide Ergonomic HDR Display', categoryId: 1, categoryName: 'IT Hardware & Infrastructure', estimatedUnitPrice: 55000, supplierId: 1, supplierName: 'Dell Technologies India Pvt Ltd' },
  { id: 'cat-7', name: 'HP ZBook Studio G10 Mobile Workstation (RTX 4000)', categoryId: 1, categoryName: 'IT Hardware & Infrastructure', estimatedUnitPrice: 240000, supplierId: 1, supplierName: 'Dell Technologies India Pvt Ltd' },

  // 2. Peripherals, Storage & Networking
  { id: 'cat-8', name: 'Logitech MX Master 3S Wireless Mouse & Mechanical Keyboard Kit', categoryId: 1, categoryName: 'IT Hardware & Infrastructure', estimatedUnitPrice: 18000, supplierId: 1, supplierName: 'Dell Technologies India Pvt Ltd' },
  { id: 'cat-9', name: 'Jabra Evolve2 85 Wireless Active Noise-Canceling Headset', categoryId: 1, categoryName: 'IT Hardware & Infrastructure', estimatedUnitPrice: 26000, supplierId: 1, supplierName: 'Dell Technologies India Pvt Ltd' },
  { id: 'cat-10', name: 'Anker 778 Thunderbolt 4 Docking Station (12-in-1 Dual Display)', categoryId: 1, categoryName: 'IT Hardware & Infrastructure', estimatedUnitPrice: 24000, supplierId: 1, supplierName: 'Dell Technologies India Pvt Ltd' },
  { id: 'cat-11', name: 'Samsung 990 Pro 2TB NVMe PCIe 4.0 Internal M.2 SSD', categoryId: 1, categoryName: 'IT Hardware & Infrastructure', estimatedUnitPrice: 16500, supplierId: 1, supplierName: 'Dell Technologies India Pvt Ltd' },
  { id: 'cat-12', name: 'Crucial 64GB DDR5-5600MHz ECC Server Memory Kit (2x32GB)', categoryId: 1, categoryName: 'IT Hardware & Infrastructure', estimatedUnitPrice: 22000, supplierId: 1, supplierName: 'Dell Technologies India Pvt Ltd' },
  { id: 'cat-13', name: 'Cisco Catalyst 9300 48-Port Gigabit Managed PoE+ Network Switch', categoryId: 1, categoryName: 'IT Hardware & Infrastructure', estimatedUnitPrice: 145000, supplierId: 1, supplierName: 'Dell Technologies India Pvt Ltd' },

  // 3. Cloud Infrastructure, Software & SaaS
  { id: 'cat-14', name: 'AWS EC2 r6i.4xlarge 1-Year All-Upfront Reserved Compute Nodes', categoryId: 2, categoryName: 'Cloud Infrastructure & SaaS', estimatedUnitPrice: 85000, supplierId: 2, supplierName: 'Amazon Web Services India Pvt Ltd' },
  { id: 'cat-15', name: 'AWS Production S3 Enterprise Glacier & Vault Storage Tier (10TB)', categoryId: 2, categoryName: 'Cloud Infrastructure & SaaS', estimatedUnitPrice: 45000, supplierId: 2, supplierName: 'Amazon Web Services India Pvt Ltd' },
  { id: 'cat-16', name: 'GitHub Enterprise Cloud Team Subscription (50 Developer Seats)', categoryId: 2, categoryName: 'Cloud Infrastructure & SaaS', estimatedUnitPrice: 95000, supplierId: 2, supplierName: 'Amazon Web Services India Pvt Ltd' },
  { id: 'cat-17', name: 'JetBrains All Products Pack Corporate Team Licenses (20 Seats)', categoryId: 2, categoryName: 'Cloud Infrastructure & SaaS', estimatedUnitPrice: 88000, supplierId: 2, supplierName: 'Amazon Web Services India Pvt Ltd' },
  { id: 'cat-18', name: 'Datadog APM & Cloud Infrastructure Real-Time Monitoring Suite', categoryId: 2, categoryName: 'Cloud Infrastructure & SaaS', estimatedUnitPrice: 110000, supplierId: 2, supplierName: 'Amazon Web Services India Pvt Ltd' },
  { id: 'cat-19', name: 'Palo Alto Networks Prisma Cloud AI Security License Shield', categoryId: 2, categoryName: 'Cloud Infrastructure & SaaS', estimatedUnitPrice: 220000, supplierId: 2, supplierName: 'Amazon Web Services India Pvt Ltd' },

  // 4. Office Ergonomics, Facilities & AV
  { id: 'cat-20', name: 'Godrej Motorized Height-Adjustable Dual-Motor Standing Desk (60x30")', categoryId: 3, categoryName: 'Office Ergonomics & Facilities', estimatedUnitPrice: 28000, supplierId: 3, supplierName: 'Godrej & Boyce Ergonomic Solutions' },
  { id: 'cat-21', name: 'Godrej Motion Ergonomic Lumbar Mesh Executive Chair (3D Armrests)', categoryId: 3, categoryName: 'Office Ergonomics & Facilities', estimatedUnitPrice: 8500, supplierId: 3, supplierName: 'Godrej & Boyce Ergonomic Solutions' },
  { id: 'cat-22', name: 'Herman Miller Aeron Ergonomic Mesh Executive Task Chair (Size B)', categoryId: 3, categoryName: 'Office Ergonomics & Facilities', estimatedUnitPrice: 85000, supplierId: 3, supplierName: 'Godrej & Boyce Ergonomic Solutions' },
  { id: 'cat-23', name: 'Poly Studio X50 4K All-in-One Video Conferencing Room Bar', categoryId: 3, categoryName: 'Office Ergonomics & Facilities', estimatedUnitPrice: 120000, supplierId: 3, supplierName: 'Godrej & Boyce Ergonomic Solutions' },
  { id: 'cat-24', name: 'Dyson Purifier Cool Formaldehyde Air Cleaning System', categoryId: 3, categoryName: 'Office Ergonomics & Facilities', estimatedUnitPrice: 42000, supplierId: 3, supplierName: 'Godrej & Boyce Ergonomic Solutions' },

  // 5. Power & Data Center Equipment
  { id: 'cat-25', name: 'Exide 12V 150Ah Sealed Maintenance-Free Industrial UPS Batteries', categoryId: 4, categoryName: 'Power & Data Center Equipment', estimatedUnitPrice: 12000, supplierId: 4, supplierName: 'Exide Industries Industrial Power Div' },
  { id: 'cat-26', name: 'Schneider Electric APC Smart-UPS RT 3000VA LCD On-Line Battery', categoryId: 4, categoryName: 'Power & Data Center Equipment', estimatedUnitPrice: 72000, supplierId: 4, supplierName: 'Exide Industries Industrial Power Div' },
  { id: 'cat-27', name: 'Vertiv Liebert GXT5 6000VA 230V Online Double-Conversion UPS', categoryId: 4, categoryName: 'Power & Data Center Equipment', estimatedUnitPrice: 165000, supplierId: 4, supplierName: 'Exide Industries Industrial Power Div' },
  { id: 'cat-28', name: 'Rittal TS IT 42U Heavy-Duty Server Enclosure Rack with Cooling', categoryId: 4, categoryName: 'Power & Data Center Equipment', estimatedUnitPrice: 85000, supplierId: 4, supplierName: 'Exide Industries Industrial Power Div' }
];

export const INITIAL_PURCHASE_ORDERS = [
  {
    id: 1,
    poNumber: 'PO-202610-0001',
    requisition: INITIAL_REQUISITIONS[0],
    supplier: INITIAL_SUPPLIERS[0],
    totalAmount: 1080000,
    status: 'ISSUED',
    issueDate: '2026-10-03',
    expectedDeliveryDate: '2026-10-18',
    issuedBy: { fullName: 'Suresh' },
    items: [
      { id: 1, itemDescription: 'Apple MacBook Pro 16-inch M3 Max (64GB RAM, 1TB SSD)', orderedQuantity: 4, receivedQuantity: 0, unitPrice: 225000, lineTotal: 900000 },
      { id: 2, itemDescription: 'Dell UltraSharp 32-inch 4K Thunderbolt Hub Displays', orderedQuantity: 4, receivedQuantity: 0, unitPrice: 45000, lineTotal: 180000 }
    ]
  },
  {
    id: 2,
    poNumber: 'PO-202610-0002',
    requisition: INITIAL_REQUISITIONS[1],
    supplier: INITIAL_SUPPLIERS[1],
    totalAmount: 850000,
    status: 'FULFILLED',
    issueDate: '2026-10-02',
    expectedDeliveryDate: '2026-10-04',
    issuedBy: { fullName: 'Suresh' },
    items: [
      { id: 3, itemDescription: 'AWS EC2 r6i.4xlarge 1-Year All-Upfront Reserved Nodes', orderedQuantity: 10, receivedQuantity: 10, unitPrice: 85000, lineTotal: 850000 }
    ]
  },
  {
    id: 3,
    poNumber: 'PO-202610-0003',
    requisition: INITIAL_REQUISITIONS[2],
    supplier: INITIAL_SUPPLIERS[2],
    totalAmount: 150000,
    status: 'FULFILLED',
    issueDate: '2026-09-28',
    expectedDeliveryDate: '2026-10-05',
    issuedBy: { fullName: 'Suresh' },
    items: [
      { id: 4, itemDescription: 'Godrej Motorized Height-Adjustable Executive Desk (60x30 inch)', orderedQuantity: 6, receivedQuantity: 6, unitPrice: 25000, lineTotal: 150000 }
    ]
  }
];

export const INITIAL_AUDIT_LOGS = [
  { id: 1, timestamp: '2026-10-01 10:15:00', action: 'PR_CREATED', entityType: 'REQUISITION', entityId: 1, performedBy: 'requester.arun', userRole: 'ROLE_REQUESTER', details: 'Submitted Requisition PR-202610-0001 for ₹10,80,000' },
  { id: 2, timestamp: '2026-10-01 14:30:00', action: 'PR_APPROVED', entityType: 'REQUISITION', entityId: 1, performedBy: 'manager.ramesh', userRole: 'ROLE_APPROVER', details: 'Authorized Tier 1 approval for PR-202610-0001' },
  { id: 3, timestamp: '2026-10-02 11:20:00', action: 'PR_APPROVED', entityType: 'REQUISITION', entityId: 1, performedBy: 'procure.suresh', userRole: 'ROLE_PROCUREMENT_OFFICER', details: 'Authorized Tier 2 finance approval for PR-202610-0001' },
  { id: 4, timestamp: '2026-10-02 16:45:00', action: 'PR_APPROVED', entityType: 'REQUISITION', entityId: 1, performedBy: 'admin', userRole: 'ROLE_ADMIN', details: 'Authorized final Tier 3 approval. Automated PO triggered.' },
  { id: 5, timestamp: '2026-10-03 09:30:00', action: 'PO_ISSUED', entityType: 'PURCHASE_ORDER', entityId: 1, performedBy: 'procure.suresh', userRole: 'ROLE_PROCUREMENT_OFFICER', details: 'Issued PO-202610-0001 to Dell Technologies India Pvt Ltd for ₹10,80,000' },
  { id: 6, timestamp: '2026-10-05 09:15:00', action: 'PR_CREATED', entityType: 'REQUISITION', entityId: 4, performedBy: 'requester.arun', userRole: 'ROLE_REQUESTER', details: 'Submitted Requisition PR-202610-0004 for ₹96,000' },
  { id: 7, timestamp: '2026-10-05 11:30:00', action: 'PR_APPROVED', entityType: 'REQUISITION', entityId: 4, performedBy: 'manager.ramesh', userRole: 'ROLE_APPROVER', details: 'Authorized Tier 1 approval for PR-202610-0004' },
  { id: 8, timestamp: '2026-10-06 14:20:00', action: 'PR_CREATED', entityType: 'REQUISITION', entityId: 5, performedBy: 'requester.arun', userRole: 'ROLE_REQUESTER', details: 'Submitted Requisition PR-202610-0005 for ₹85,000' }
];

export const INITIAL_METRICS = {
  totalSpendYtd: 2080000,
  pendingApprovalsSpend: 181000,
  pendingApprovalsCount: 2,
  activePurchaseOrdersCount: 3,
  activeSuppliersCount: 5,
  avgApprovalCycleDays: 2.1,
  spendByCategory: [
    { name: 'IT Hardware & Infrastructure', value: 1080000 },
    { name: 'Cloud Infrastructure & SaaS', value: 850000 },
    { name: 'Office Ergonomics & Facilities', value: 150000 }
  ],
  spendByDepartment: [
    { name: 'Information Technology', value: 1930000 },
    { name: 'Operations & Supply Chain', value: 150000 }
  ],
  monthlySpendTrend: [
    { name: 'May', value: 240000 },
    { name: 'Jun', value: 310000 },
    { name: 'Jul', value: 280000 },
    { name: 'Aug', value: 450000 },
    { name: 'Sep', value: 380000 },
    { name: 'Oct', value: 2080000 }
  ]
};
