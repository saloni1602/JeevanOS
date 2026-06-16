import { useState, useEffect } from 'react';

// ==========================================
// DATABASE INTERFACES
// ==========================================

export interface CitizenDNA {
  strengths: string[];
  risks: string[];
  growthOpportunities: string[];
  supportNetwork: string[];
  documentationStatus: { [key: string]: 'Verified' | 'Missing' | 'In Progress' };
  economicMobility: 'High' | 'Medium' | 'Low';
  mobilityExplanation: string;
}

export interface Citizen {
  id: string;
  jeevanId: string;
  name: string;
  age: number;
  gender: string;
  originLocation: string;
  currentLocation: string;
  district: string;
  state: string;
  familyId: string;
  skills: string[];
  employmentStatus: 'Unemployed' | 'Underemployed' | 'Employed' | 'Self-Employed' | 'Student';
  currentJob?: string;
  educationLevel: string;
  healthStatus: 'Good' | 'Chronic' | 'Critical' | 'Poor';
  monthlyIncome: number;
  governmentBenefits: string[];
  
  // Passport Indices
  trustIndex: number;
  reliabilityScore: number;
  skillConfidence: number;
  communityVerification: number;
  economicStability: number;
  
  opportunityScore: number;
  riskScore: number;
  avatarUrl?: string;
  bio: string;
  
  risks: {
    jobLoss: number;
    schoolDropout: number;
    healthcareRisk: number;
    financialDistress: number;
    migrationVulnerability: number;
  };
  
  references: { name: string; role: string; contact: string; status: 'Verified' | 'Pending' }[];
  workHistory: { company: string; role: string; duration: string; verified: boolean }[];
  dna: CitizenDNA;

  // V4 Organization Isolation & Explainable AI details
  assignedNgo: string;
  assignedEmployer: string;
  assignedSchool: string;
  assignedHospital: string;
  riskBreakdown: { label: string; value: number }[];
  trustBreakdown: { label: string; value: number }[];
  schemeStatuses: { schemeId: string; status: 'Eligible' | 'Applied' | 'Approved' | 'Disbursed'; lastUpdated: string }[];
}

export interface Family {
  id: string;
  name: string;
  membersCount: number;
  monthlyIncome: number;
  stabilityScore: number;
  povertyStatus: 'Below Poverty Line (BPL)' | 'Above Poverty Line (APL)';
  benefitsUnlockedCount: number;
  educationRisk: number;
  healthRisk: number;
  district: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  state: string;
  salary: string;
  monthlyValue: number;
  requiredSkills: string[];
  description: string;
  openings: number;
  matchScore?: number;
  matchReason?: string;
}

export interface Scheme {
  id: string;
  name: string;
  ministry: string;
  benefits: string;
  requiredDocuments: string[];
  eligibilityCriteria: {
    maxIncome?: number;
    states?: string[];
    occupations?: string[];
    minAge?: number;
    maxAge?: number;
  };
  matchScore?: number;
  matchReason?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  timestamp: string;
  priority: 'High' | 'Medium' | 'Low';
  category: 'Risk' | 'Opportunity' | 'System' | 'Verification';
  read: boolean;
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  action: string;
  role: string;
  details: string;
}

// ==========================================
// GEOGRAPHIC BOUNDARIES (STRICT AUTHENTICITY)
// ==========================================
export const STATES_DISTRICTS: { [key: string]: string[] } = {
  'Bihar': ['Gaya', 'Patna', 'Darbhanga', 'Muzaffarpur', 'Bhagalpur'],
  'Uttar Pradesh': ['Bahraich', 'Lucknow', 'Kanpur', 'Varanasi', 'Gorakhpur'],
  'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Gandhinagar'],
  'Manipur': ['Imphal', 'Thoubal', 'Churachandpur'],
  'Meghalaya': ['Shillong', 'Tura', 'Jowai'],
  'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota'],
  'Karnataka': ['Bengaluru', 'Mysuru', 'Hubballi', 'Mangaluru'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Salem']
};

const SCHEMES_LIST: Scheme[] = [
  {
    id: 'pm-svanidhi',
    name: 'PM SVANidhi',
    ministry: 'Ministry of Housing and Urban Affairs',
    benefits: 'Special Working Capital loans to urban vendors and informal operators.',
    requiredDocuments: ['Aadhaar Card', 'Voter ID Card', 'Certificate of Vending'],
    eligibilityCriteria: { maxIncome: 15000, occupations: ['Vendor', 'Construction Worker', 'Laborer', 'Entrepreneur'] }
  },
  {
    id: 'ayushman-bharat',
    name: 'Ayushman Bharat (PM-JAY)',
    ministry: 'Ministry of Health and Family Welfare',
    benefits: 'Secondary and tertiary health coverage up to ₹5 Lakhs per family per year.',
    requiredDocuments: ['Aadhaar Card', 'Ration Card (BPL)', 'Income Certificate'],
    eligibilityCriteria: { maxIncome: 12000 }
  },
  {
    id: 'pm-kisan',
    name: 'PM-KISAN',
    ministry: 'Ministry of Agriculture and Farmers Welfare',
    benefits: 'Direct income support of ₹6,000 per year in three installments for landholding farmers.',
    requiredDocuments: ['Aadhaar Card', 'Land ownership papers', 'Bank details'],
    eligibilityCriteria: { occupations: ['Farmer', 'Agriculture'] }
  },
  {
    id: 'pm-shram-yogi',
    name: 'PM Shram Yogi Maan-dhan',
    ministry: 'Ministry of Labour & Employment',
    benefits: 'Voluntary monthly pension of ₹3,000 after reaching age 60 for unorganized workers.',
    requiredDocuments: ['Aadhaar Card', 'Savings Bank Account'],
    eligibilityCriteria: { maxIncome: 15000, minAge: 18, maxAge: 40 }
  },
  {
    id: 'ladli-laxmi',
    name: 'Ladli Laxmi Scholarship',
    ministry: 'Ministry of Women and Child Development',
    benefits: 'Educational financial support for girls to prevent dropout and promote school retention.',
    requiredDocuments: ['School Enrollment Certificate', 'Aadhaar Card', 'Parent Income Certificate'],
    eligibilityCriteria: { maxIncome: 10000, maxAge: 20 }
  }
];

const JOBS_LIST: Job[] = [
  {
    id: 'job-1',
    title: 'Assistant Site Supervisor',
    company: 'L&T Construction',
    location: 'Delhi',
    state: 'Delhi',
    salary: '₹18,000 / month',
    monthlyValue: 18000,
    requiredSkills: ['Masonry', 'Carpentry', 'Basic Computing', 'Site Safety Management'],
    description: 'Coordinate masonry crews on infrastructure projects. Perform daily logging on tablet apps.',
    openings: 5
  },
  {
    id: 'job-2',
    title: 'Digital Shop Coordinator',
    company: 'Gujarat Handloom Coop',
    location: 'Ahmedabad',
    state: 'Gujarat',
    salary: '₹17,000 / month',
    monthlyValue: 17000,
    requiredSkills: ['Tailoring', 'Basic Computing', 'Digital Commerce', 'Online Payments'],
    description: 'Onboard regional artisans, photograph textile inventories, and upload products to direct commerce apps.',
    openings: 4
  },
  {
    id: 'job-3',
    title: 'Community Clinic Assistant',
    company: 'Care India Health NGO',
    location: 'Darbhanga',
    state: 'Bihar',
    salary: '₹12,000 / month',
    monthlyValue: 12000,
    requiredSkills: ['First Aid', 'Mentorship', 'Basic Computing'],
    description: 'Coordinate child-health checkup records and direct eligible mothers to government maternity benefits.',
    openings: 3
  }
];

// ==========================================
// 4 HIGH-FIDELITY DEMO CITIZENS (JOURNEYS)
// ==========================================
export const DEMO_CITIZENS: { [key: string]: Citizen } = {
  'ramesh-kumar': {
    id: 'ramesh-kumar',
    jeevanId: 'JVN-BR-GAYA-000143',
    name: 'Ramesh Kumar',
    age: 32,
    gender: 'Male',
    originLocation: 'Gaya, Bihar',
    currentLocation: 'Delhi Slums',
    district: 'Gaya',
    state: 'Bihar',
    familyId: 'family-ramesh',
    skills: ['Masonry', 'Plumbing'],
    employmentStatus: 'Underemployed',
    currentJob: 'Day Wage Construction Helper',
    educationLevel: 'Primary Education',
    healthStatus: 'Poor',
    monthlyIncome: 8000,
    governmentBenefits: ['Ration Card'],
    trustIndex: 48,
    reliabilityScore: 52,
    skillConfidence: 45,
    communityVerification: 50,
    economicStability: 40,
    opportunityScore: 35,
    riskScore: 78,
    bio: 'Migrant construction worker struggling with irregular work terms, lack of official resume records, and unstable financial assets to support his family.',
    risks: {
      jobLoss: 82,
      schoolDropout: 65,
      healthcareRisk: 70,
      financialDistress: 88,
      migrationVulnerability: 90
    },
    references: [
      { name: 'Kanti Lal', role: 'Local Mason Foreman', contact: '+91 9835X XXXXX', status: 'Pending' },
      { name: 'Dr. R. K. Sinha', role: 'Community Clinic Volunteer', contact: '+91 7654X XXXXX', status: 'Verified' }
    ],
    workHistory: [
      { company: 'Metro Site Day Labor', role: 'Unskilled Mason helper', duration: '6 months', verified: false },
      { company: 'Local Housing Brickwork', role: 'Plumbing assistant', duration: '3 months', verified: true }
    ],
    dna: {
      strengths: ['Physical stamina', 'Concrete mixing', 'Basic pipe-fitting'],
      risks: ['Daily wage volatility', 'Zero digital banking footprint', 'Worksite hazard exposure'],
      growthOpportunities: ['Safety certification', 'Supervisor upskilling', 'Digital payment setup'],
      supportNetwork: ['Regional Bihari Migrant Union', 'Clinic volunteer group'],
      documentationStatus: { 'Aadhaar': 'Verified', 'Pan Card': 'Missing', 'Skill Cert': 'Missing', 'Bank Passbook': 'Verified' },
      economicMobility: 'High',
      mobilityExplanation: 'High potential to transition from unstable helper roles to supervisor positions if masonry skills are certified.'
    },
    assignedNgo: 'Care India NGO',
    assignedEmployer: 'L&T Construction',
    assignedSchool: 'N/A',
    assignedHospital: 'Delhi Primary Health Clinic',
    riskBreakdown: [
      { label: 'Income Volatility', value: 32 },
      { label: 'No Skill Certification', value: 18 },
      { label: 'Seasonal Employment', value: 15 },
      { label: 'No Insurance Coverage', value: 13 }
    ],
    trustBreakdown: [
      { label: 'Aadhaar Verification', value: 20 },
      { label: 'Bank Account Linked', value: 15 },
      { label: 'Cooperative Recommendation', value: 10 },
      { label: 'Community Reference Checks', value: 3 }
    ],
    schemeStatuses: [
      { schemeId: 'pm-svanidhi', status: 'Eligible', lastUpdated: '2026-06-05' },
      { schemeId: 'ayushman-bharat', status: 'Eligible', lastUpdated: '2026-06-08' },
      { schemeId: 'pm-shram-yogi', status: 'Applied', lastUpdated: '2026-06-09' }
    ]
  },
  'sunita-devi': {
    id: 'sunita-devi',
    jeevanId: 'JVN-BR-DBG-000289',
    name: 'Sunita Devi',
    age: 19,
    gender: 'Female',
    originLocation: 'Darbhanga, Bihar',
    currentLocation: 'Darbhanga, Bihar',
    district: 'Darbhanga',
    state: 'Bihar',
    familyId: 'family-sunita',
    skills: ['Handicrafts', 'Basic English', 'Local Tutoring'],
    employmentStatus: 'Unemployed',
    currentJob: 'Helping household, occasional stitching',
    educationLevel: 'Senior Secondary',
    healthStatus: 'Good',
    monthlyIncome: 0,
    governmentBenefits: ['Ration Card'],
    trustIndex: 55,
    reliabilityScore: 60,
    skillConfidence: 50,
    communityVerification: 55,
    economicStability: 20,
    opportunityScore: 40,
    riskScore: 82,
    bio: 'Bright high school graduate. Faces high risk of school dropout/college withdrawal due to family pressure for marriage and lack of study funds.',
    risks: {
      jobLoss: 10,
      schoolDropout: 85,
      healthcareRisk: 30,
      financialDistress: 75,
      migrationVulnerability: 40
    },
    references: [
      { name: 'Shri Ram Dev', role: 'Village School Principal', contact: '+91 8871X XXXXX', status: 'Verified' },
      { name: 'Smt. Kamla Bai', role: 'Asha Health Worker', contact: '+91 6201X XXXXX', status: 'Verified' }
    ],
    workHistory: [
      { company: 'Home Tuitions', role: 'Primary Class Tutor', duration: '4 months', verified: false }
    ],
    dna: {
      strengths: ['Mathematics proficiency', 'Local dialect tutoring', 'Active community voice'],
      risks: ['Early marriage custom', 'Distance to college clusters', 'Zero independent income'],
      growthOpportunities: ['Vocational nursing training', 'Higher education scholarships', 'Handloom digital marketing'],
      supportNetwork: ['District Girls Education Initiative', 'Local Asha clinic network'],
      documentationStatus: { 'Aadhaar': 'Verified', 'School Marksheet': 'Verified', 'Income Certificate': 'In Progress' },
      economicMobility: 'High',
      mobilityExplanation: 'High mobility if educational funding is secured, preventing dropouts and enabling vocational jobs.'
    },
    assignedNgo: 'Bihar Education Foundation',
    assignedEmployer: 'N/A',
    assignedSchool: 'Darbhanga Senior Secondary School',
    assignedHospital: 'Darbhanga Community Clinic',
    riskBreakdown: [
      { label: 'College Tuition Gap', value: 35 },
      { label: 'Distance to College', value: 20 },
      { label: 'Customary Early Marriage', value: 15 },
      { label: 'Unorganized Family Income', value: 12 }
    ],
    trustBreakdown: [
      { label: 'Aadhaar Verification', value: 20 },
      { label: 'Secondary School Marksheet', value: 25 },
      { label: 'ASHA Worker Validation', value: 10 }
    ],
    schemeStatuses: [
      { schemeId: 'ladli-laxmi', status: 'Eligible', lastUpdated: '2026-06-02' },
      { schemeId: 'ayushman-bharat', status: 'Applied', lastUpdated: '2026-06-09' }
    ]
  },
  'rahim-ansari': {
    id: 'rahim-ansari',
    jeevanId: 'JVN-UP-BRH-000512',
    name: 'Rahim Ansari',
    age: 41,
    gender: 'Male',
    originLocation: 'Bahraich, Uttar Pradesh',
    currentLocation: 'Bahraich, Uttar Pradesh',
    district: 'Bahraich',
    state: 'Uttar Pradesh',
    familyId: 'family-rahim',
    skills: ['Rice Cultivation', 'Compost Making', 'Tractor Driving'],
    employmentStatus: 'Self-Employed',
    currentJob: 'Marginal Farmer (1.2 acres)',
    educationLevel: 'Primary Education',
    healthStatus: 'Chronic',
    monthlyIncome: 7000,
    governmentBenefits: ['Ration Card'],
    trustIndex: 60,
    reliabilityScore: 65,
    skillConfidence: 55,
    communityVerification: 70,
    economicStability: 30,
    opportunityScore: 30,
    riskScore: 75,
    bio: 'Traditional small farmer experiencing yield collapses due to unpredictable monsoons and high debt from private seed lenders.',
    risks: {
      jobLoss: 25,
      schoolDropout: 45,
      healthcareRisk: 68,
      financialDistress: 85,
      migrationVulnerability: 70
    },
    references: [
      { name: 'Pradhan Shiv Kumar', role: 'Gram Panchayat Leader', contact: '+91 9122X XXXXX', status: 'Verified' },
      { name: 'Ram Asrey', role: 'Local Agri Cooperative Lead', contact: '+91 7004X XXXXX', status: 'Pending' }
    ],
    workHistory: [
      { company: 'Self farming', role: 'Cereal Harvester', duration: '20 years', verified: true }
    ],
    dna: {
      strengths: ['Traditional soil wisdom', 'Organic manure setup', 'Tractor mechanical repairs'],
      risks: ['Monsoon weather volatility', 'High interest local loans', 'Chronic respiratory symptoms'],
      growthOpportunities: ['Climate resilient seeds', 'PM-KISAN registration', 'Organic cluster cooperative'],
      supportNetwork: ['District Agri Cooperative Office', 'Panchayat Farmers Club'],
      documentationStatus: { 'Aadhaar': 'Verified', 'Land Patta (Ownership)': 'Verified', 'Crop Insurance': 'Missing' },
      economicMobility: 'Medium',
      mobilityExplanation: 'Medium mobility focused on stabilizing farm yields and preventing distress migration to urban brick kilns.'
    },
    assignedNgo: 'Bahraich Farmers Co-op',
    assignedEmployer: 'N/A',
    assignedSchool: 'N/A',
    assignedHospital: 'UP Rural Health Mission',
    riskBreakdown: [
      { label: 'Monsoon Weather Volatility', value: 40 },
      { label: 'High Seed-Lender Interest', value: 15 },
      { label: 'Chronic Respiratory Risk', value: 10 },
      { label: 'Lack of Crop Insurance', value: 10 }
    ],
    trustBreakdown: [
      { label: 'Aadhaar Verification', value: 20 },
      { label: 'Land Registry Patta', value: 20 },
      { label: 'Gram Pradhan Verification', value: 20 }
    ],
    schemeStatuses: [
      { schemeId: 'pm-kisan', status: 'Approved', lastUpdated: '2026-06-01' },
      { schemeId: 'ayushman-bharat', status: 'Eligible', lastUpdated: '2026-06-04' }
    ]
  },
  'meera-patel': {
    id: 'meera-patel',
    jeevanId: 'JVN-GJ-AMD-000076',
    name: 'Meera Patel',
    age: 28,
    gender: 'Female',
    originLocation: 'Ahmedabad, Gujarat',
    currentLocation: 'Ahmedabad, Gujarat',
    district: 'Ahmedabad',
    state: 'Gujarat',
    familyId: 'family-meera',
    skills: ['Embroidery', 'Stitching', 'Gujarati Folk Art'],
    employmentStatus: 'Underemployed',
    currentJob: 'Home-based Garment Stitcher',
    educationLevel: 'Secondary Education',
    healthStatus: 'Good',
    monthlyIncome: 9000,
    governmentBenefits: ['Ration Card'],
    trustIndex: 52,
    reliabilityScore: 58,
    skillConfidence: 62,
    communityVerification: 50,
    economicStability: 42,
    opportunityScore: 45,
    riskScore: 60,
    bio: 'Talented textile artisan sewing garments for middleman traders. Receives only 10% of final retail pricing due to market locks.',
    risks: {
      jobLoss: 45,
      schoolDropout: 20,
      healthcareRisk: 25,
      financialDistress: 65,
      migrationVulnerability: 20
    },
    references: [
      { name: 'Nila Ben', role: 'Artisan Cooperative Supervisor', contact: '+91 9426X XXXXX', status: 'Verified' }
    ],
    workHistory: [
      { company: 'Local trader supplies', role: 'Contract Embroiderer', duration: '5 years', verified: false }
    ],
    dna: {
      strengths: ['Traditional Kutch embroidery', 'Product stitching speed', 'Digital smartphone native'],
      risks: ['Middleman cartel pricing', 'Lack of digital commercial tools', 'Unpredictable merchant orders'],
      growthOpportunities: ['Online merchant onboarding', 'Direct UPI business banking', 'Artisan trade fair access'],
      supportNetwork: ['Gujarat Self-Employed Womens Assoc (SEWA)', 'Ahmedabad Craft Club'],
      documentationStatus: { 'Aadhaar': 'Verified', 'Artisan Card': 'In Progress', 'UPI Merchant ID': 'Missing' },
      economicMobility: 'High',
      mobilityExplanation: 'High potential to double income if bypasses traders and sells directly to retail platforms via e-commerce portals.'
    },
    assignedNgo: 'Gujarat SEWA Cooperative',
    assignedEmployer: 'Gujarat Handloom Cooperative',
    assignedSchool: 'N/A',
    assignedHospital: 'Ahmedabad Women Clinic',
    riskBreakdown: [
      { label: 'Middleman Cartel Margins', value: 30 },
      { label: 'Lack of Digital UPI Tools', value: 15 },
      { label: 'Order Flow Volatility', value: 10 },
      { label: 'No Primary Insurance', value: 5 }
    ],
    trustBreakdown: [
      { label: 'Aadhaar Verification', value: 20 },
      { label: 'Artisan Card Registered', value: 15 },
      { label: 'Cooperative Board Reference', value: 17 }
    ],
    schemeStatuses: [
      { schemeId: 'pm-svanidhi', status: 'Eligible', lastUpdated: '2026-06-03' },
      { schemeId: 'ayushman-bharat', status: 'Eligible', lastUpdated: '2026-06-05' }
    ]
  }
};

// ==========================================
// SEED NOTIFICATIONS DATA
// ==========================================
let memoizedNotifications: NotificationItem[] = [
  { id: 'not-1', title: "High employment risk detected for 12 citizens.", timestamp: "2026-06-10 01:45", priority: 'High', category: 'Risk', read: false },
  { id: 'not-2', title: "New scholarship eligibility identified for Darbhanga cluster.", timestamp: "2026-06-10 01:10", priority: 'Medium', category: 'Opportunity', read: false },
  { id: 'not-3', title: "District healthcare risk in Bahraich increased by 4%.", timestamp: "2026-06-09 23:30", priority: 'High', category: 'Risk', read: false },
  { id: 'not-4', title: "Government intervention completed: L&T placement verified.", timestamp: "2026-06-09 21:05", priority: 'Low', category: 'System', read: false },
  { id: 'not-5', title: "New community verification request from Gaya Panchayat.", timestamp: "2026-06-09 18:22", priority: 'Medium', category: 'Verification', read: false }
];

// ==========================================
// SEED AUDIT LOGS DATA
// ==========================================
let memoizedAuditLogs: AuditLogItem[] = [
  { id: 'log-1', timestamp: "2026-06-10 02:00:10", action: "GATEWAY_AUTH", role: "GOVT_OFFICER", details: "Secure cryptographic session initialized for officer@jeevanos.gov.in" },
  { id: 'log-2', timestamp: "2026-06-10 02:01:45", action: "PROFILE_INSPECT", role: "GOVT_OFFICER", details: "Viewed Citizen DNA portfolio index for sunita-devi" },
  { id: 'log-3', timestamp: "2026-06-10 02:04:12", action: "SIMULATE_RUN", role: "GOVT_OFFICER", details: "Ran What-If intervention model (Scholarship + Mentorship) on sunita-devi" }
];

// ==========================================
// MOCK DATABASE INITIALIZER
// ==========================================
let memoizedCitizens: Citizen[] = [];

export function initializeDatabase() {
  if (memoizedCitizens.length > 0) return;

  Object.keys(DEMO_CITIZENS).forEach(key => {
    memoizedCitizens.push({ ...DEMO_CITIZENS[key] });
  });

  const states = Object.keys(STATES_DISTRICTS);
  for (let i = 5; i <= 10000; i++) {
    const state = states[i % states.length];
    const district = STATES_DISTRICTS[state][i % STATES_DISTRICTS[state].length];
    
    // State / District codes for Jeevan ID
    const stateCode = state.substring(0, 2).toUpperCase();
    const distCode = district.substring(0, 3).toUpperCase();
    const jeevanId = `JVN-${stateCode}-${distCode}-${String(i).padStart(6, '0')}`;

    memoizedCitizens.push({
      id: `citizen-${i}`,
      jeevanId,
      name: `Citizen ${i}`,
      age: 20 + (i % 45),
      gender: i % 2 === 0 ? 'Male' : 'Female',
      originLocation: `${district}, ${state}`,
      currentLocation: `${district}, ${state}`,
      district,
      state,
      familyId: `family-${100 + (i % 2000)}`,
      skills: ['Agriculture', 'Labor'],
      employmentStatus: i % 3 === 0 ? 'Employed' : 'Underemployed',
      educationLevel: 'Secondary Education',
      healthStatus: 'Good',
      monthlyIncome: 6000 + (i % 12000),
      governmentBenefits: ['Ration Card'],
      trustIndex: 40 + (i % 45),
      reliabilityScore: 40 + (i % 45),
      skillConfidence: 35 + (i % 45),
      communityVerification: 50 + (i % 30),
      economicStability: 30 + (i % 55),
      opportunityScore: 30 + (i % 50),
      riskScore: 25 + (i % 60),
      bio: 'Procedurally generated citizen profile for analytical indexing.',
      risks: {
        jobLoss: 20 + (i % 60),
        schoolDropout: 10 + (i % 70),
        healthcareRisk: 15 + (i % 65),
        financialDistress: 25 + (i % 65),
        migrationVulnerability: 20 + (i % 70)
      },
      references: [],
      workHistory: [],
      dna: {
        strengths: ['Manual labor'],
        risks: ['Irregular wage cycles'],
        growthOpportunities: ['Welfare coverage'],
        supportNetwork: ['Local Panchayat'],
        documentationStatus: {},
        economicMobility: 'Medium',
        mobilityExplanation: 'Standard worker.'
      },
      assignedNgo: i % 2 === 0 ? 'Care India NGO' : 'Bihar Education Foundation',
      assignedEmployer: i % 3 === 0 ? 'L&T Construction' : 'Gujarat Handloom Cooperative',
      assignedSchool: i % 2 === 0 ? 'Darbhanga Senior Secondary School' : 'N/A',
      assignedHospital: i % 2 === 0 ? 'Delhi Primary Health Clinic' : 'UP Rural Health Mission',
      riskBreakdown: [
        { label: 'Unskilled Labor Exposure', value: 45 },
        { label: 'Asset Volatility', value: 30 },
        { label: 'Healthcare Gap Risk', value: 25 }
      ],
      trustBreakdown: [
        { label: 'Aadhaar Verification', value: 20 },
        { label: 'Panchayat Verification', value: 15 }
      ],
      schemeStatuses: []
    });
  }
}

// ==========================================
// V3 USER ROLE & SESSION STATE TRACKERS
// ==========================================

const ROLE_STORAGE_KEY = 'jeevanos_active_user_role';
const ORG_STORAGE_KEY = 'jeevanos_active_user_org';
const PERSONA_STORAGE_KEY = 'jeevanos_active_persona_id';
const INTERVENTIONS_STORE_KEY = 'jeevanos_v3_active_interventions';

export type UserRole = 'citizen' | 'employer' | 'government' | 'ngo' | 'school' | 'healthcare';

export function getActiveUserRole(): UserRole | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(ROLE_STORAGE_KEY) as UserRole | null;
}

export function getActiveUserOrg(): string {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem(ORG_STORAGE_KEY) || '';
}

export function setActiveUserOrg(org: string | null) {
  if (typeof window !== 'undefined') {
    if (org === null) {
      localStorage.removeItem(ORG_STORAGE_KEY);
    } else {
      localStorage.setItem(ORG_STORAGE_KEY, org);
    }
    window.dispatchEvent(new Event('storage'));
  }
}

export function setActiveUserRole(role: UserRole | null) {
  if (typeof window !== 'undefined') {
    if (role === null) {
      localStorage.removeItem(ROLE_STORAGE_KEY);
      setActiveUserOrg(null);
    } else {
      localStorage.setItem(ROLE_STORAGE_KEY, role);
      // Determine default organization for each role
      let org = 'Self-Managed';
      if (role === 'government') org = 'Ministry of Social Justice, India';
      else if (role === 'ngo') org = 'Care India NGO';
      else if (role === 'employer') org = 'L&T Construction';
      else if (role === 'school') org = 'Darbhanga Senior Secondary School';
      else if (role === 'healthcare') org = 'Delhi Primary Health Clinic';
      
      setActiveUserOrg(org);
      
      // Append an audit log
      addAuditLog("GATEWAY_AUTH", role.toUpperCase(), `Session active for credentials role ${role} at ${org}`);
    }
    window.dispatchEvent(new Event('storage'));
  }
}

export function getActiveCitizenId(): string {
  if (typeof window === 'undefined') return 'ramesh-kumar';
  return localStorage.getItem(PERSONA_STORAGE_KEY) || 'ramesh-kumar';
}

export function setActiveCitizenId(id: string) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(PERSONA_STORAGE_KEY, id);
    window.dispatchEvent(new Event('storage'));
  }
}

export function getActiveInterventions(): { [citizenId: string]: string[] } {
  if (typeof window === 'undefined') return {};
  const data = localStorage.getItem(INTERVENTIONS_STORE_KEY);
  return data ? JSON.parse(data) : {};
}

export function saveActiveInterventions(interventions: { [citizenId: string]: string[] }) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(INTERVENTIONS_STORE_KEY, JSON.stringify(interventions));
    window.dispatchEvent(new Event('storage'));
  }
}

// ==========================================
// NOTIFICATIONS CONTROLS
// ==========================================

export function getNotifications(): NotificationItem[] {
  return memoizedNotifications;
}

export function markNotificationAsRead(id: string) {
  memoizedNotifications = memoizedNotifications.map(n => 
    n.id === id ? { ...n, read: true } : n
  );
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('storage'));
  }
}

export function markAllNotificationsAsRead() {
  memoizedNotifications = memoizedNotifications.map(n => ({ ...n, read: true }));
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('storage'));
  }
}

// ==========================================
// AUDIT LOG CONTROLS
// ==========================================

export function getAuditLogs(): AuditLogItem[] {
  return memoizedAuditLogs;
}

export function addAuditLog(action: string, role: string, details: string) {
  const d = new Date();
  const timestamp = d.toISOString().replace('T', ' ').substring(0, 19);
  memoizedAuditLogs.unshift({
    id: `log-${Date.now()}`,
    timestamp,
    action,
    role,
    details
  });
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('storage'));
  }
}

// ==========================================
// UNIFIED V3 SYSTEM STATE HOOK
// ==========================================
export function useJeevanState() {
  const [role, setRole] = useState<UserRole | null>(null);
  const [organization, setOrganization] = useState<string>('');
  const [activeId, setActiveId] = useState<string>('ramesh-kumar');
  const [interventions, setInterventions] = useState<{ [citizenId: string]: string[] }>({});
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);

  useEffect(() => {
    setRole(getActiveUserRole());
    setOrganization(getActiveUserOrg());
    setActiveId(getActiveCitizenId());
    setInterventions(getActiveInterventions());
    setNotifications(getNotifications());
    setAuditLogs(getAuditLogs());

    const handleStorage = () => {
      setRole(getActiveUserRole());
      setOrganization(getActiveUserOrg());
      setActiveId(getActiveCitizenId());
      setInterventions(getActiveInterventions());
      setNotifications(getNotifications());
      setAuditLogs(getAuditLogs());
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const login = (userRole: UserRole, customOrg?: string) => {
    setActiveUserRole(userRole);
    setRole(userRole);
    if (customOrg) {
      setActiveUserOrg(customOrg);
      setOrganization(customOrg);
    } else {
      let org = 'Self-Managed';
      if (userRole === 'government') org = 'Ministry of Social Justice, India';
      else if (userRole === 'ngo') org = 'Care India NGO';
      else if (userRole === 'employer') org = 'L&T Construction';
      else if (userRole === 'school') org = 'Darbhanga Senior Secondary School';
      else if (userRole === 'healthcare') org = 'Delhi Primary Health Clinic';
      setActiveUserOrg(org);
      setOrganization(org);
    }
  };

  const logout = () => {
    setActiveUserRole(null);
    setRole(null);
    setActiveUserOrg(null);
    setOrganization('');
  };

  const selectCitizen = (id: string) => {
    setActiveCitizenId(id);
    setActiveId(id);
    addAuditLog("PERSONA_SWITCH", role?.toUpperCase() || "SYSTEM", `Selected demo target persona ${id}`);
  };

  const toggleIntervention = (citizenId: string, interventionType: string) => {
    const copy = { ...interventions };
    if (!copy[citizenId]) copy[citizenId] = [];
    
    if (copy[citizenId].includes(interventionType)) {
      copy[citizenId] = copy[citizenId].filter(t => t !== interventionType);
      addAuditLog("SIMULATE_DEACTIVATE", role?.toUpperCase() || "SYSTEM", `Deactivated ${interventionType} on ${citizenId}`);
    } else {
      copy[citizenId].push(interventionType);
      addAuditLog("SIMULATE_ACTIVATE", role?.toUpperCase() || "SYSTEM", `Activated ${interventionType} on ${citizenId}`);
    }
    
    saveActiveInterventions(copy);
    setInterventions(copy);
  };

  const clearInterventions = (citizenId: string) => {
    const copy = { ...interventions };
    copy[citizenId] = [];
    saveActiveInterventions(copy);
    setInterventions(copy);
    addAuditLog("SIMULATE_RESET", role?.toUpperCase() || "SYSTEM", `Cleared simulation stack for ${citizenId}`);
  };

  const readNotification = (id: string) => {
    markNotificationAsRead(id);
    setNotifications(getNotifications());
  };

  const readAllNotifications = () => {
    markAllNotificationsAsRead();
    setNotifications(getNotifications());
  };

  return {
    role,
    organization,
    login,
    logout,
    activeId,
    selectCitizen,
    activeInterventions: interventions[activeId] || [],
    allInterventions: interventions,
    toggleIntervention,
    clearInterventions,
    notifications,
    readNotification,
    readAllNotifications,
    auditLogs
  };
}

// ==========================================
// DYNAMIC OUTCOME SIMULATOR ENGINE (WHAT-IF MODEL)
// ==========================================

export function getSimulatedCitizen(id: string, activeInterventions: string[]): Citizen {
  const base = { ...DEMO_CITIZENS[id] || DEMO_CITIZENS['ramesh-kumar'] };

  if (activeInterventions.length === 0) {
    return base;
  }

  let trustDelta = 0;
  let oppDelta = 0;
  let riskDelta = 0;
  let incomeMultiplier = 1.0;
  let fixedIncomeAdd = 0;
  
  let newCurrentJob = base.currentJob;
  let newLocation = base.currentLocation;
  let newEdu = base.educationLevel;
  let newHealth = base.healthStatus;
  
  const benefitsApplied = [...base.governmentBenefits];
  const skillsApplied = [...base.skills];

  if (activeInterventions.includes('skill')) {
    trustDelta += 25;
    oppDelta += 30;
    riskDelta -= 25;
    incomeMultiplier += 0.5;
    
    if (id === 'ramesh-kumar') {
      newCurrentJob = "Assistant Site Supervisor at L&T Construction";
      newLocation = "Smart City Project Site, Noida";
      newEdu = "Vocational Training (Upskilling Completed)";
      skillsApplied.push('Masonry (Level 3 Certified)', 'Site Safety Management', 'Basic Computing');
    } else if (id === 'meera-patel') {
      newCurrentJob = "Digital Artisan Store Owner (E-Commerce Co-op)";
      skillsApplied.push('Digital Commerce', 'Direct E-Merchant Logistics');
      newEdu = "Vocational Training (Digital Marketing)";
    }
  }

  if (activeInterventions.includes('scholarship')) {
    trustDelta += 15;
    oppDelta += 35;
    riskDelta -= 35;
    
    if (id === 'sunita-devi') {
      newCurrentJob = "Vocational College Student (Clinical Nursing Assistant)";
      newEdu = "Graduate Program (Enrolled)";
      fixedIncomeAdd += 2500;
      benefitsApplied.push('Ladli Laxmi Scholarship');
    }
  }

  if (activeInterventions.includes('health')) {
    trustDelta += 10;
    riskDelta -= 20;
    newHealth = "Good";
    benefitsApplied.push('Ayushman Bharat Health Card');
  }

  if (activeInterventions.includes('benefit')) {
    oppDelta += 20;
    riskDelta -= 15;
    
    if (id === 'ramesh-kumar') {
      fixedIncomeAdd += 2000;
      benefitsApplied.push('PM SVANidhi Support', 'PM Shram Yogi Pension');
    } else if (id === 'rahim-ansari') {
      fixedIncomeAdd += 3000;
      benefitsApplied.push('PM-KISAN Yield Cover', 'PM Crop Insurance');
      newCurrentJob = "Climate-Stabilized Micro-Farmer";
    }
  }

  const trustIndex = Math.min(98, Math.max(10, base.trustIndex + trustDelta));
  const opportunityScore = Math.min(98, Math.max(10, base.opportunityScore + oppDelta));
  const riskScore = Math.max(10, Math.min(98, base.riskScore + riskDelta));
  
  const jobLoss = Math.max(10, Math.min(95, base.risks.jobLoss + (activeInterventions.includes('skill') ? -40 : 0)));
  const schoolDropout = Math.max(8, Math.min(95, base.risks.schoolDropout + (activeInterventions.includes('scholarship') ? -65 : 0)));
  const healthcareRisk = Math.max(10, Math.min(95, base.risks.healthcareRisk + (activeInterventions.includes('health') ? -50 : 0)));
  const financialDistress = Math.max(10, Math.min(95, base.risks.financialDistress + (activeInterventions.length * -12)));
  const migrationVulnerability = Math.max(10, Math.min(95, base.risks.migrationVulnerability + (activeInterventions.includes('skill') || activeInterventions.includes('benefit') ? -45 : 0)));

  let monthlyIncome = Math.round(base.monthlyIncome * incomeMultiplier + fixedIncomeAdd);
  if (base.monthlyIncome === 0 && id === 'sunita-devi' && activeInterventions.includes('scholarship')) {
    monthlyIncome = 3500;
  }

  const reliabilityScore = Math.min(98, base.reliabilityScore + (activeInterventions.includes('health') || activeInterventions.includes('benefit') ? 15 : 0));
  const skillConfidence = Math.min(98, base.skillConfidence + (activeInterventions.includes('skill') ? 30 : 0));
  const communityVerification = Math.min(98, base.communityVerification + (activeInterventions.includes('skill') ? 20 : 0));
  const economicStability = Math.min(98, base.economicStability + (activeInterventions.includes('skill') || activeInterventions.includes('benefit') ? 25 : 0));

  // Dynamic breakdowns and statuses based on active interventions
  let riskBreakdown = [...base.riskBreakdown];
  let trustBreakdown = [...base.trustBreakdown];
  let schemeStatuses = [...base.schemeStatuses];

  if (activeInterventions.includes('skill')) {
    if (id === 'ramesh-kumar') {
      riskBreakdown = riskBreakdown.filter(r => r.label !== 'No Skill Certification');
      riskBreakdown.push({ label: 'Basic Tech Literacy Gap', value: 2 });
      schemeStatuses = schemeStatuses.map(s => 
        s.schemeId === 'pmkvy' || s.schemeId === 'pm-svanidhi'
          ? { ...s, status: 'Approved', lastUpdated: '2026-06-10' }
          : s
      );
      if (!schemeStatuses.some(s => s.schemeId === 'pmkvy')) {
        schemeStatuses.push({ schemeId: 'pmkvy', status: 'Approved', lastUpdated: '2026-06-10' });
      }
    }
    if (id === 'meera-patel') {
      riskBreakdown = riskBreakdown.filter(r => r.label !== 'Lack of Digital UPI Tools');
      schemeStatuses.push({ schemeId: 'pm-svanidhi', status: 'Approved', lastUpdated: '2026-06-10' });
    }
  }

  if (activeInterventions.includes('scholarship')) {
    if (id === 'sunita-devi') {
      riskBreakdown = riskBreakdown.filter(r => r.label !== 'College Tuition Gap');
      riskBreakdown.push({ label: 'Advanced Laptop Study Fee', value: 5 });
      schemeStatuses = schemeStatuses.map(s => 
        s.schemeId === 'ladli-laxmi'
          ? { ...s, status: 'Approved', lastUpdated: '2026-06-10' }
          : s
      );
    }
  }

  if (activeInterventions.includes('health')) {
    riskBreakdown = riskBreakdown.filter(r => r.label !== 'No Insurance Coverage' && r.label !== 'Lack of Crop Insurance');
    schemeStatuses = schemeStatuses.map(s => 
      s.schemeId === 'ayushman-bharat'
        ? { ...s, status: 'Approved', lastUpdated: '2026-06-10' }
        : s
    );
    if (!schemeStatuses.some(s => s.schemeId === 'ayushman-bharat')) {
      schemeStatuses.push({ schemeId: 'ayushman-bharat', status: 'Approved', lastUpdated: '2026-06-10' });
    }
  }

  if (activeInterventions.includes('benefit')) {
    if (id === 'rahim-ansari') {
      riskBreakdown = riskBreakdown.filter(r => r.label !== 'High Seed-Lender Interest');
      schemeStatuses = schemeStatuses.map(s => 
        s.schemeId === 'pm-kisan'
          ? { ...s, status: 'Disbursed', lastUpdated: '2026-06-10' }
          : s
      );
    }
  }

  return {
    ...base,
    currentJob: newCurrentJob,
    currentLocation: newLocation,
    monthlyIncome,
    educationLevel: newEdu,
    healthStatus: newHealth,
    governmentBenefits: benefitsApplied,
    skills: skillsApplied,
    trustIndex,
    reliabilityScore,
    skillConfidence,
    communityVerification,
    economicStability,
    opportunityScore,
    riskScore,
    bio: base.bio,
    risks: {
      jobLoss,
      schoolDropout,
      healthcareRisk,
      financialDistress,
      migrationVulnerability
    },
    riskBreakdown,
    trustBreakdown,
    schemeStatuses
  };
}

// ==========================================
// EXTEND SEED/LOOKUP METHODS
// ==========================================

export function getCitizensList(query: string = '', stateFilter: string = '', riskFilter: string = ''): Citizen[] {
  initializeDatabase();
  const allInterventions = getActiveInterventions();

  const activeRole = getActiveUserRole();
  const activeOrg = getActiveUserOrg();
  const activeId = getActiveCitizenId();

  return memoizedCitizens.map(c => {
    if (DEMO_CITIZENS[c.id]) {
      return getSimulatedCitizen(c.id, allInterventions[c.id] || []);
    }
    return c;
  }).filter(c => {
    // 1. Data Isolation Logic based on Role & Organization
    if (activeRole === 'ngo' && activeOrg && c.assignedNgo !== activeOrg) {
      return false;
    }
    if (activeRole === 'employer' && activeOrg && c.assignedEmployer !== activeOrg && c.id !== 'ramesh-kumar') {
      // For Employer role, restrict to candidates assigned to their organization (plus Ramesh for demo flow)
      return false;
    }
    if (activeRole === 'school' && activeOrg && c.assignedSchool !== activeOrg) {
      return false;
    }
    if (activeRole === 'healthcare' && activeOrg && c.assignedHospital !== activeOrg) {
      return false;
    }
    if (activeRole === 'citizen') {
      // Citizens can only view their own record
      if (c.id !== activeId) return false;
    }

    // 2. Query / Filters matching logic
    const matchesQuery = c.name.toLowerCase().includes(query.toLowerCase()) || 
                         c.jeevanId.toLowerCase().includes(query.toLowerCase()) ||
                         c.id.toLowerCase().includes(query.toLowerCase()) ||
                         c.skills.some(s => s.toLowerCase().includes(query.toLowerCase()));
    
    const matchesState = stateFilter === '' || c.state === stateFilter;
    
    let matchesRisk = true;
    if (riskFilter === 'High') matchesRisk = c.riskScore >= 70;
    else if (riskFilter === 'Medium') matchesRisk = c.riskScore >= 40 && c.riskScore < 70;
    else if (riskFilter === 'Low') matchesRisk = c.riskScore < 40;

    return matchesQuery && matchesState && matchesRisk;
  });
}

export function getCitizen(id: string): Citizen | undefined {
  initializeDatabase();
  const allInterventions = getActiveInterventions();
  if (DEMO_CITIZENS[id]) {
    return getSimulatedCitizen(id, allInterventions[id] || []);
  }
  return memoizedCitizens.find(c => c.id === id);
}

export function getFamily(id: string): Family | undefined {
  return {
    id,
    name: 'Household Unit',
    membersCount: 4,
    monthlyIncome: 12000,
    stabilityScore: 65,
    povertyStatus: 'Below Poverty Line (BPL)',
    benefitsUnlockedCount: 1,
    educationRisk: 30,
    healthRisk: 25,
    district: 'Gaya'
  };
}

export function getJobs(skills: string[] = []): Job[] {
  return JOBS_LIST.map(job => {
    const matchedSkills = job.requiredSkills.filter(s => skills.includes(s));
    const matchPercentage = Math.round((matchedSkills.length / job.requiredSkills.length) * 100);
    
    let matchReason = '';
    if (matchPercentage >= 75) {
      matchReason = `Direct match on core skills (${matchedSkills.join(', ')}). Recommended for supervisor placement.`;
    } else if (matchPercentage >= 40) {
      matchReason = `Partial match. Needs upskilling certification in ${job.requiredSkills.filter(s => !skills.includes(s)).join(', ')}.`;
    } else {
      matchReason = `Skills mismatch. Requires specialized training or credentialing first.`;
    }

    return {
      ...job,
      matchScore: matchPercentage,
      matchReason
    };
  }).sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
}

export function getSchemes(citizen?: Citizen): Scheme[] {
  return SCHEMES_LIST.map(scheme => {
    let matchScore = 50;
    let reasons: string[] = [];

    if (citizen) {
      if (scheme.id === 'ladli-laxmi' && citizen.gender === 'Female' && citizen.age < 22) {
        matchScore = 95;
        reasons.push("Household is flagged with high school-dropout risk");
        reasons.push("Targeted demographic (Female, under 22 years)");
      } else if (scheme.id === 'ayushman-bharat' && citizen.healthStatus !== 'Good') {
        matchScore = 90;
        reasons.push("Household income qualifies under healthcare poverty gaps");
        reasons.push("Chronic risk detected");
      } else if (scheme.id === 'pm-svanidhi' && (citizen.employmentStatus === 'Underemployed' || citizen.currentJob?.includes('Helper'))) {
        matchScore = 85;
        reasons.push("Unorganized urban worker profile detected");
        reasons.push("Qualifies for working capital assistance");
      }
    }

    return {
      ...scheme,
      matchScore,
      matchReason: reasons.length > 0 ? reasons.join('. ') : 'Welfare protection scheme'
    };
  }).sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
}

export function getDashboardSummary() {
  initializeDatabase();
  const allInterventions = getActiveInterventions();
  
  let totalInterventions = 88;
  let benefitsUnlockedTotal = 48050000;
  let highRiskTotal = 142;

  Object.keys(allInterventions).forEach(cid => {
    const active = allInterventions[cid];
    if (active.length > 0) {
      totalInterventions += active.length;
      benefitsUnlockedTotal += (active.length * 12000);
      
      const citizen = DEMO_CITIZENS[cid];
      const simulated = getSimulatedCitizen(cid, active);
      if (citizen.riskScore >= 70 && simulated.riskScore < 70) {
        highRiskTotal -= 1;
      }
    }
  });

  return {
    totalCitizens: 10000,
    totalFamilies: 2000,
    benefitsUnlocked: benefitsUnlockedTotal,
    jobsMatched: 1240 + Object.values(allInterventions).filter(v => v.includes('skill')).length,
    activeInterventions: totalInterventions,
    highRiskCases: highRiskTotal
  };
}

export function getDistrictIntelligenceData() {
  return [
    { name: 'Gaya', state: 'Bihar', povertyRate: 48, dropoutRate: 32, healthGap: 45, riskScore: 82, coordinates: [84.9918, 24.7954] },
    { name: 'Patna', state: 'Bihar', povertyRate: 42, dropoutRate: 28, healthGap: 38, riskScore: 75, coordinates: [85.1376, 25.5941] },
    { name: 'Darbhanga', state: 'Bihar', povertyRate: 45, dropoutRate: 35, healthGap: 42, riskScore: 80, coordinates: [85.8956, 26.1542] },
    { name: 'Bahraich', state: 'Uttar Pradesh', povertyRate: 49, dropoutRate: 38, healthGap: 47, riskScore: 84, coordinates: [81.5978, 27.5756] },
    { name: 'Lucknow', state: 'Uttar Pradesh', povertyRate: 22, dropoutRate: 15, healthGap: 20, riskScore: 38, coordinates: [80.9462, 26.8467] },
    { name: 'Ahmedabad', state: 'Gujarat', povertyRate: 18, dropoutRate: 12, healthGap: 15, riskScore: 32, coordinates: [72.5714, 23.0225] },
    { name: 'Jaipur', state: 'Rajasthan', povertyRate: 26, dropoutRate: 19, healthGap: 28, riskScore: 52, coordinates: [75.7873, 26.9124] },
    { name: 'Bengaluru', state: 'Karnataka', povertyRate: 12, dropoutRate: 6, healthGap: 8, riskScore: 18, coordinates: [77.5946, 12.9716] },
    { name: 'Chennai', state: 'Tamil Nadu', povertyRate: 14, dropoutRate: 5, healthGap: 10, riskScore: 19, coordinates: [80.2707, 13.0827] }
  ];
}

export function getInfrastructureCounts() {
  return {
    ngosCount: 200,
    schoolsCount: 500,
    hospitalsCount: 300
  };
}
