import type {
  Trainee,
  TrainingProgram,
  TrainingProvider,
  Employer,
  VerificationRequest,
  OutcomeMetric,
  FunnelStage,
  DistrictPerformance,
  CourseAnalytics,
  SkillGap,
  NonPlacementBreakdown,
  RetentionPoint,
  AIInsight,
  JourneyStage,
  JourneyStageKey,
  StageState,
} from '@/lib/types'

// NOTE: All records below are synthetic demo data for a hackathon prototype.
// No real individuals are represented. When wiring real REST APIs, replace the
// consumers in /services with fetch calls; these arrays can be removed.

export const DISTRICTS = [
  'Pune',
  'Nagpur',
  'Nashik',
  'Thane',
  'Aurangabad',
  'Mumbai Suburban',
  'Solapur',
  'Kolhapur',
]

export const PROGRAMS: TrainingProgram[] = [
  { id: 'prog-elec', name: 'Advanced Electrician', sector: 'Construction & Infra' },
  { id: 'prog-weld', name: 'Welding Technician', sector: 'Manufacturing' },
  { id: 'prog-health', name: 'Healthcare Assistant', sector: 'Healthcare' },
  { id: 'prog-cnc', name: 'CNC Machine Operator', sector: 'Manufacturing' },
  { id: 'prog-solar', name: 'Solar PV Installer', sector: 'Green Energy' },
  { id: 'prog-retail', name: 'Retail Sales Associate', sector: 'Retail' },
]

export const PROVIDERS: TrainingProvider[] = [
  { id: 'prov-msdc', name: 'Maharashtra Skill Development Centre', district: 'Pune' },
  { id: 'prov-nvti', name: 'National Vocational Training Institute', district: 'Nagpur' },
  { id: 'prov-godavari', name: 'Godavari Technical Academy', district: 'Nashik' },
  { id: 'prov-konkan', name: 'Konkan Skills Foundation', district: 'Thane' },
  { id: 'prov-deccan', name: 'Deccan Industrial Training Institute', district: 'Aurangabad' },
]

export const COHORTS = ['2024-A', '2024-B', '2025-A', '2025-B']

const STAGE_LABELS: Record<JourneyStageKey, string> = {
  enrolled: 'Enrolled',
  training_completed: 'Training Completed',
  certified: 'Certified',
  placement: 'Placement',
  employed: 'Employed',
  followup_3m: '3-Month Follow-up',
  retention_6m: '6-Month Retention',
}

const STAGE_ORDER: JourneyStageKey[] = [
  'enrolled',
  'training_completed',
  'certified',
  'placement',
  'employed',
  'followup_3m',
  'retention_6m',
]

// Build a journey where the first `completed` stages are done, one is current,
// and the rest are pending. `dates` maps stage keys to display dates.
function buildJourney(
  completedThrough: JourneyStageKey,
  dates: Partial<Record<JourneyStageKey, string>> = {},
): JourneyStage[] {
  const idx = STAGE_ORDER.indexOf(completedThrough)
  return STAGE_ORDER.map((key, i) => {
    let state: StageState = 'pending'
    if (i < idx) state = 'completed'
    else if (i === idx) state = 'current'
    return { key, label: STAGE_LABELS[key], state, date: dates[key] }
  })
}

// ---------------------------------------------------------------------------
// Featured trainee: Rahul Patil (used across the demo flow)
// ---------------------------------------------------------------------------

export const FEATURED_TRAINEE_ID = 'MH-SKILL-001248'

const featuredWageProgression = [
  { label: 'At certification', amount: 14000 },
  { label: '3 months', amount: 15500 },
  { label: '6 months', amount: 17000 },
  { label: 'Current', amount: 18500 },
]

const rahul: Trainee = {
  id: 'MH-SKILL-001248',
  name: 'Rahul Patil',
  district: 'Pune',
  programId: 'prog-elec',
  programName: 'Advanced Electrician',
  providerId: 'prov-msdc',
  providerName: 'Maharashtra Skill Development Centre',
  gender: 'M',
  age: 24,
  cohort: '2025-A',
  consentGiven: true,
  trainingStatus: 'certified',
  journey: buildJourney('retention_6m', {
    enrolled: '2025-08-10',
    training_completed: '2025-12-15',
    certified: '2026-01-20',
    placement: '2026-03-01',
    employed: '2026-03-12',
    followup_3m: '2026-06-12',
  }),
  employment: {
    status: 'employed',
    employerName: 'ABC Electrical Services',
    jobRole: 'Electrical Technician',
    startDate: '2026-03-12',
    monthlyWage: 18500,
    workLocation: 'Pune, Maharashtra',
    trainingRelevance: 'highly_relevant',
    verification: 'verified',
    wageProgression: featuredWageProgression,
  },
  followUps: [
    { id: 'f1', milestone: '30_day', label: '30 Day Follow-up', status: 'completed', completedOn: '2026-04-11' },
    { id: 'f2', milestone: '90_day', label: '90 Day Follow-up', status: 'completed', completedOn: '2026-06-12' },
    { id: 'f3', milestone: '180_day', label: '180 Day Follow-up', status: 'pending' },
  ],
  lastFollowUp: '2026-06-12',
  retentionMonths: 6,
}

// ---------------------------------------------------------------------------
// Additional synthetic trainees for tables & search
// ---------------------------------------------------------------------------

const roster: Trainee[] = [
  {
    id: 'MH-SKILL-001312',
    name: 'Sneha Deshmukh',
    district: 'Nagpur',
    programId: 'prog-health',
    programName: 'Healthcare Assistant',
    providerId: 'prov-nvti',
    providerName: 'National Vocational Training Institute',
    gender: 'F',
    age: 22,
    cohort: '2025-A',
    consentGiven: true,
    trainingStatus: 'certified',
    journey: buildJourney('retention_6m'),
    employment: {
      status: 'employed',
      employerName: 'Sunrise Multispeciality Hospital',
      jobRole: 'Nursing Aide',
      startDate: '2026-02-18',
      monthlyWage: 19400,
      workLocation: 'Nagpur',
      trainingRelevance: 'highly_relevant',
      verification: 'verified',
      wageProgression: [
        { label: 'At certification', amount: 15000 },
        { label: '3 months', amount: 17200 },
        { label: '6 months', amount: 19400 },
      ],
    },
    followUps: [
      { id: 'f1', milestone: '30_day', label: '30 Day Follow-up', status: 'completed' },
      { id: 'f2', milestone: '90_day', label: '90 Day Follow-up', status: 'completed' },
      { id: 'f3', milestone: '180_day', label: '180 Day Follow-up', status: 'completed' },
    ],
    lastFollowUp: '2026-05-20',
    retentionMonths: 7,
  },
  {
    id: 'MH-SKILL-001355',
    name: 'Imran Shaikh',
    district: 'Aurangabad',
    programId: 'prog-weld',
    programName: 'Welding Technician',
    providerId: 'prov-deccan',
    providerName: 'Deccan Industrial Training Institute',
    gender: 'M',
    age: 26,
    cohort: '2024-B',
    consentGiven: true,
    trainingStatus: 'certified',
    journey: buildJourney('employed'),
    employment: {
      status: 'employed',
      employerName: 'Marathwada Fabrication Works',
      jobRole: 'Welder',
      startDate: '2026-04-02',
      monthlyWage: 16800,
      workLocation: 'Aurangabad',
      trainingRelevance: 'somewhat_relevant',
      verification: 'pending',
      wageProgression: [
        { label: 'At certification', amount: 14500 },
        { label: '3 months', amount: 16800 },
      ],
    },
    followUps: [
      { id: 'f1', milestone: '30_day', label: '30 Day Follow-up', status: 'completed' },
      { id: 'f2', milestone: '90_day', label: '90 Day Follow-up', status: 'pending' },
    ],
    lastFollowUp: '2026-05-02',
    retentionMonths: 3,
  },
  {
    id: 'MH-SKILL-001401',
    name: 'Priya Jadhav',
    district: 'Nashik',
    programId: 'prog-solar',
    programName: 'Solar PV Installer',
    providerId: 'prov-godavari',
    providerName: 'Godavari Technical Academy',
    gender: 'F',
    age: 23,
    cohort: '2025-A',
    consentGiven: true,
    trainingStatus: 'certified',
    journey: buildJourney('placement'),
    employment: {
      status: 'looking',
      verification: 'not_applicable',
      nonPlacementReason: 'lack_of_opportunities',
    },
    followUps: [
      { id: 'f1', milestone: '30_day', label: '30 Day Follow-up', status: 'completed' },
      { id: 'f2', milestone: '90_day', label: '90 Day Follow-up', status: 'overdue' },
    ],
    lastFollowUp: '2026-04-15',
    retentionMonths: 0,
  },
  {
    id: 'MH-SKILL-001478',
    name: 'Amit Kulkarni',
    district: 'Pune',
    programId: 'prog-cnc',
    programName: 'CNC Machine Operator',
    providerId: 'prov-msdc',
    providerName: 'Maharashtra Skill Development Centre',
    gender: 'M',
    age: 25,
    cohort: '2025-B',
    consentGiven: false,
    trainingStatus: 'completed',
    journey: buildJourney('certified'),
    employment: {
      status: 'apprenticeship',
      employerName: 'Precision Auto Components',
      jobRole: 'CNC Apprentice',
      startDate: '2026-05-10',
      monthlyWage: 12000,
      workLocation: 'Pune',
      trainingRelevance: 'highly_relevant',
      verification: 'pending',
    },
    followUps: [
      { id: 'f1', milestone: '30_day', label: '30 Day Follow-up', status: 'pending' },
    ],
    lastFollowUp: '2026-06-01',
    retentionMonths: 1,
  },
  {
    id: 'MH-SKILL-001502',
    name: 'Rekha More',
    district: 'Thane',
    programId: 'prog-retail',
    programName: 'Retail Sales Associate',
    providerId: 'prov-konkan',
    providerName: 'Konkan Skills Foundation',
    gender: 'F',
    age: 21,
    cohort: '2025-B',
    consentGiven: true,
    trainingStatus: 'certified',
    journey: buildJourney('retention_6m'),
    employment: {
      status: 'employed',
      employerName: 'BigBazaar Retail Pvt Ltd',
      jobRole: 'Sales Associate',
      startDate: '2026-01-15',
      monthlyWage: 15500,
      workLocation: 'Thane',
      trainingRelevance: 'highly_relevant',
      verification: 'verified',
      wageProgression: [
        { label: 'At certification', amount: 13000 },
        { label: '3 months', amount: 14200 },
        { label: '6 months', amount: 15500 },
      ],
    },
    followUps: [
      { id: 'f1', milestone: '30_day', label: '30 Day Follow-up', status: 'completed' },
      { id: 'f2', milestone: '90_day', label: '90 Day Follow-up', status: 'completed' },
      { id: 'f3', milestone: '180_day', label: '180 Day Follow-up', status: 'completed' },
    ],
    lastFollowUp: '2026-06-15',
    retentionMonths: 8,
  },
  {
    id: 'MH-SKILL-001566',
    name: 'Ganesh Pawar',
    district: 'Solapur',
    programId: 'prog-elec',
    programName: 'Advanced Electrician',
    providerId: 'prov-msdc',
    providerName: 'Maharashtra Skill Development Centre',
    gender: 'M',
    age: 27,
    cohort: '2024-B',
    consentGiven: true,
    trainingStatus: 'certified',
    journey: buildJourney('placement'),
    employment: {
      status: 'looking',
      verification: 'not_applicable',
      nonPlacementReason: 'skill_mismatch',
    },
    followUps: [
      { id: 'f1', milestone: '30_day', label: '30 Day Follow-up', status: 'completed' },
      { id: 'f2', milestone: '90_day', label: '90 Day Follow-up', status: 'completed' },
    ],
    lastFollowUp: '2026-05-28',
    retentionMonths: 0,
  },
  {
    id: 'MH-SKILL-001604',
    name: 'Fatima Ansari',
    district: 'Mumbai Suburban',
    programId: 'prog-health',
    programName: 'Healthcare Assistant',
    providerId: 'prov-konkan',
    providerName: 'Konkan Skills Foundation',
    gender: 'F',
    age: 24,
    cohort: '2025-A',
    consentGiven: true,
    trainingStatus: 'certified',
    journey: buildJourney('employed'),
    employment: {
      status: 'self_employed',
      businessType: 'Home care services',
      businessStartDate: '2026-03-20',
      incomeRange: '₹16,000 – ₹20,000',
      numberOfWorkers: 2,
      verification: 'not_applicable',
    },
    followUps: [
      { id: 'f1', milestone: '30_day', label: '30 Day Follow-up', status: 'completed' },
      { id: 'f2', milestone: '90_day', label: '90 Day Follow-up', status: 'completed' },
    ],
    lastFollowUp: '2026-06-20',
    retentionMonths: 3,
  },
  {
    id: 'MH-SKILL-001689',
    name: 'Vishal Gaikwad',
    district: 'Kolhapur',
    programId: 'prog-weld',
    programName: 'Welding Technician',
    providerId: 'prov-deccan',
    providerName: 'Deccan Industrial Training Institute',
    gender: 'M',
    age: 23,
    cohort: '2025-B',
    consentGiven: true,
    trainingStatus: 'completed',
    journey: buildJourney('certified'),
    employment: {
      status: 'studying',
      verification: 'not_applicable',
    },
    followUps: [
      { id: 'f1', milestone: '30_day', label: '30 Day Follow-up', status: 'pending' },
    ],
    lastFollowUp: '2026-05-30',
    retentionMonths: 0,
  },
  {
    id: 'MH-SKILL-001725',
    name: 'Anjali Sawant',
    district: 'Pune',
    programId: 'prog-solar',
    programName: 'Solar PV Installer',
    providerId: 'prov-msdc',
    providerName: 'Maharashtra Skill Development Centre',
    gender: 'F',
    age: 22,
    cohort: '2025-A',
    consentGiven: true,
    trainingStatus: 'certified',
    journey: buildJourney('retention_6m'),
    employment: {
      status: 'employed',
      employerName: 'GreenVolt Solar Solutions',
      jobRole: 'Solar Installation Technician',
      startDate: '2025-12-01',
      monthlyWage: 21000,
      workLocation: 'Pune',
      trainingRelevance: 'highly_relevant',
      verification: 'verified',
      wageProgression: [
        { label: 'At certification', amount: 16000 },
        { label: '3 months', amount: 18500 },
        { label: '6 months', amount: 21000 },
      ],
    },
    followUps: [
      { id: 'f1', milestone: '30_day', label: '30 Day Follow-up', status: 'completed' },
      { id: 'f2', milestone: '90_day', label: '90 Day Follow-up', status: 'completed' },
      { id: 'f3', milestone: '180_day', label: '180 Day Follow-up', status: 'completed' },
    ],
    lastFollowUp: '2026-06-01',
    retentionMonths: 7,
  },
  {
    id: 'MH-SKILL-001790',
    name: 'Sachin Chavan',
    district: 'Nashik',
    programId: 'prog-cnc',
    programName: 'CNC Machine Operator',
    providerId: 'prov-godavari',
    providerName: 'Godavari Technical Academy',
    gender: 'M',
    age: 28,
    cohort: '2024-B',
    consentGiven: true,
    trainingStatus: 'certified',
    journey: buildJourney('employed'),
    employment: {
      status: 'employed',
      employerName: 'Nashik Engineering Works',
      jobRole: 'CNC Operator',
      startDate: '2026-04-20',
      monthlyWage: 17500,
      workLocation: 'Nashik',
      trainingRelevance: 'somewhat_relevant',
      verification: 'pending',
      wageProgression: [
        { label: 'At certification', amount: 15500 },
        { label: '3 months', amount: 17500 },
      ],
    },
    followUps: [
      { id: 'f1', milestone: '30_day', label: '30 Day Follow-up', status: 'completed' },
      { id: 'f2', milestone: '90_day', label: '90 Day Follow-up', status: 'pending' },
    ],
    lastFollowUp: '2026-05-20',
    retentionMonths: 2,
  },
  {
    id: 'MH-SKILL-001834',
    name: 'Pooja Bhosale',
    district: 'Thane',
    programId: 'prog-retail',
    programName: 'Retail Sales Associate',
    providerId: 'prov-konkan',
    providerName: 'Konkan Skills Foundation',
    gender: 'F',
    age: 20,
    cohort: '2025-B',
    consentGiven: false,
    trainingStatus: 'completed',
    journey: buildJourney('training_completed'),
    employment: {
      status: 'looking',
      verification: 'not_applicable',
      nonPlacementReason: 'location_transport',
    },
    followUps: [],
    lastFollowUp: undefined,
    retentionMonths: 0,
  },
  {
    id: 'MH-SKILL-001902',
    name: 'Nilesh Jadhav',
    district: 'Nagpur',
    programId: 'prog-elec',
    programName: 'Advanced Electrician',
    providerId: 'prov-nvti',
    providerName: 'National Vocational Training Institute',
    gender: 'M',
    age: 25,
    cohort: '2025-A',
    consentGiven: true,
    trainingStatus: 'certified',
    journey: buildJourney('retention_6m'),
    employment: {
      status: 'employed',
      employerName: 'Vidarbha Power Contractors',
      jobRole: 'Electrical Technician',
      startDate: '2025-11-10',
      monthlyWage: 20000,
      workLocation: 'Nagpur',
      trainingRelevance: 'highly_relevant',
      verification: 'verified',
      wageProgression: [
        { label: 'At certification', amount: 14500 },
        { label: '3 months', amount: 16500 },
        { label: '6 months', amount: 20000 },
      ],
    },
    followUps: [
      { id: 'f1', milestone: '30_day', label: '30 Day Follow-up', status: 'completed' },
      { id: 'f2', milestone: '90_day', label: '90 Day Follow-up', status: 'completed' },
      { id: 'f3', milestone: '180_day', label: '180 Day Follow-up', status: 'completed' },
    ],
    lastFollowUp: '2026-06-10',
    retentionMonths: 9,
  },
]

export const TRAINEES: Trainee[] = [rahul, ...roster]

// ---------------------------------------------------------------------------
// Employers & verification queue
// ---------------------------------------------------------------------------

export const EMPLOYERS: Employer[] = [
  { id: 'emp-abc', name: 'ABC Electrical Services', sector: 'Construction & Infra', district: 'Pune', verifiedCount: 12 },
  { id: 'emp-sunrise', name: 'Sunrise Multispeciality Hospital', sector: 'Healthcare', district: 'Nagpur', verifiedCount: 8 },
  { id: 'emp-greenvolt', name: 'GreenVolt Solar Solutions', sector: 'Green Energy', district: 'Pune', verifiedCount: 5 },
]

export const VERIFICATION_REQUESTS: VerificationRequest[] = [
  {
    id: 'vr-1',
    traineeId: 'MH-SKILL-001248',
    traineeName: 'Rahul Patil',
    jobRole: 'Electrical Technician',
    reportedEmployer: 'ABC Electrical Services',
    joiningDate: '2026-03-12',
    monthlyWage: 18500,
    status: 'pending',
  },
  {
    id: 'vr-2',
    traineeId: 'MH-SKILL-001355',
    traineeName: 'Imran Shaikh',
    jobRole: 'Welder',
    reportedEmployer: 'ABC Electrical Services',
    joiningDate: '2026-04-02',
    monthlyWage: 16800,
    status: 'pending',
  },
  {
    id: 'vr-3',
    traineeId: 'MH-SKILL-001478',
    traineeName: 'Amit Kulkarni',
    jobRole: 'CNC Apprentice',
    reportedEmployer: 'ABC Electrical Services',
    joiningDate: '2026-05-10',
    monthlyWage: 12000,
    status: 'pending',
  },
]

export const VERIFIED_EMPLOYEES: VerificationRequest[] = [
  {
    id: 've-1',
    traineeId: 'MH-SKILL-001312',
    traineeName: 'Sneha Deshmukh',
    jobRole: 'Nursing Aide',
    reportedEmployer: 'ABC Electrical Services',
    joiningDate: '2026-02-18',
    monthlyWage: 19400,
    status: 'verified',
  },
  {
    id: 've-2',
    traineeId: 'MH-SKILL-001902',
    traineeName: 'Nilesh Jadhav',
    jobRole: 'Electrical Technician',
    reportedEmployer: 'ABC Electrical Services',
    joiningDate: '2025-11-10',
    monthlyWage: 20000,
    status: 'verified',
  },
]

// ---------------------------------------------------------------------------
// Admin analytics
// ---------------------------------------------------------------------------

export const KPI_METRICS: OutcomeMetric[] = [
  { key: 'total', label: 'Total Trainees', value: '24,820', helpText: 'Across all active programmes', intent: 'primary', trend: 4.2 },
  { key: 'completion', label: 'Training Completion', value: '84%', helpText: '20,850 completed', intent: 'info', trend: 1.8 },
  { key: 'certified', label: 'Certified', value: '71%', helpText: '17,600 certified', intent: 'info', trend: 2.1 },
  { key: 'employment', label: 'Employment Rate', value: '68%', helpText: '11,970 employed', intent: 'success', trend: 3.4 },
  { key: 'retention', label: '6-Month Retention', value: '81%', helpText: 'Of those placed', intent: 'success', trend: -1.2 },
  { key: 'wage', label: 'Avg Monthly Wage', value: '₹18,400', helpText: 'Post-placement', intent: 'primary', trend: 5.6 },
]

export const OUTCOME_FUNNEL: FunnelStage[] = [
  { key: 'enrolled', label: 'Enrolled', value: 24820 },
  { key: 'completed', label: 'Completed', value: 20850 },
  { key: 'certified', label: 'Certified', value: 17600 },
  { key: 'employed', label: 'Employed', value: 11970 },
  { key: 'retained', label: 'Retained 6+ Months', value: 9700 },
]

export const DISTRICT_PERFORMANCE: DistrictPerformance[] = [
  { district: 'Pune', employmentRate: 82, trainees: 4820, retention: 85 },
  { district: 'Nagpur', employmentRate: 74, trainees: 3210, retention: 79 },
  { district: 'Nashik', employmentRate: 68, trainees: 2740, retention: 72 },
  { district: 'Thane', employmentRate: 71, trainees: 3980, retention: 77 },
  { district: 'Aurangabad', employmentRate: 62, trainees: 2180, retention: 68 },
  { district: 'Solapur', employmentRate: 59, trainees: 1640, retention: 64 },
  { district: 'Kolhapur', employmentRate: 66, trainees: 1450, retention: 70 },
]

export const COURSE_ANALYTICS: CourseAnalytics[] = [
  { course: 'Advanced Electrician', trainees: 2450, completion: 86, employment: 72, retention: 79, averageWage: 18200 },
  { course: 'Welding Technician', trainees: 1820, completion: 81, employment: 61, retention: 70, averageWage: 16800 },
  { course: 'Healthcare Assistant', trainees: 2120, completion: 89, employment: 76, retention: 84, averageWage: 19400 },
  { course: 'CNC Machine Operator', trainees: 1560, completion: 83, employment: 64, retention: 71, averageWage: 17500 },
  { course: 'Solar PV Installer', trainees: 1340, completion: 78, employment: 69, retention: 74, averageWage: 20100 },
  { course: 'Retail Sales Associate', trainees: 2980, completion: 88, employment: 66, retention: 68, averageWage: 15200 },
]

export const SKILL_GAPS: SkillGap[] = [
  { skill: 'Solar Installation', course: 'Advanced Electrician', employerDemand: 'HIGH', trainingCoverage: 'LOW', demandScore: 88, coverageScore: 28 },
  { skill: 'CNC Operation', course: 'Advanced Electrician', employerDemand: 'MEDIUM', trainingCoverage: 'LOW', demandScore: 62, coverageScore: 30 },
  { skill: 'Industrial Safety', course: 'Advanced Electrician', employerDemand: 'HIGH', trainingCoverage: 'HIGH', demandScore: 84, coverageScore: 80 },
  { skill: 'Smart Metering / IoT', course: 'Advanced Electrician', employerDemand: 'MEDIUM', trainingCoverage: 'LOW', demandScore: 58, coverageScore: 22 },
  { skill: 'Wiring & Circuits', course: 'Advanced Electrician', employerDemand: 'HIGH', trainingCoverage: 'HIGH', demandScore: 90, coverageScore: 88 },
]

export const NON_PLACEMENT: NonPlacementBreakdown[] = [
  { reason: 'skill_mismatch', label: 'Skill mismatch', percentage: 32 },
  { reason: 'lack_of_opportunities', label: 'Lack of opportunities', percentage: 24 },
  { reason: 'location_transport', label: 'Location / transport', percentage: 18 },
  { reason: 'salary_expectations', label: 'Salary expectations', percentage: 13 },
  { reason: 'personal_reasons', label: 'Personal reasons', percentage: 8 },
  { reason: 'other', label: 'Other', percentage: 5 },
]

export const RETENTION_CURVE: RetentionPoint[] = [
  { label: 'At placement', retention: 100 },
  { label: '3 months', retention: 91 },
  { label: '6 months', retention: 81 },
  { label: '12 months', retention: 68 },
]

export const WAGE_PROGRESSION_COHORT = [
  { label: 'At certification', amount: 14000 },
  { label: '3 months', amount: 15500 },
  { label: '6 months', amount: 17000 },
  { label: '12 months', amount: 20500 },
]

export const AI_INSIGHTS: AIInsight[] = [
  {
    id: 'ai-1',
    category: 'skill_gap',
    title: 'Skill Gap Detected',
    description:
      'Solar installation appears frequently in employer requirements and trainee non-placement feedback, but has limited coverage in the current Advanced Electrician curriculum.',
    severity: 'warning',
    evidence: [
      'Employer demand score: 88/100 vs training coverage 28/100',
      'Cited in 41% of "skill mismatch" non-placement responses in Pune',
      'Solar PV Installer graduates show 69% employment and ₹20,100 avg wage',
    ],
  },
  {
    id: 'ai-2',
    category: 'retention',
    title: 'Retention Alert',
    description:
      'Welding Technician trainees show higher-than-average attrition after the 3-month mark compared with other manufacturing-sector programmes.',
    severity: 'warning',
    evidence: [
      'Welding retention drops from 91% to 70% between placement and 6 months',
      'Programme average 6-month retention is 81%',
      'Most common exit reason: salary expectations',
    ],
  },
  {
    id: 'ai-3',
    category: 'provider',
    title: 'Provider Insight',
    description:
      'Deccan Industrial Training Institute shows strong completion rates but below-average employment outcomes relative to peer providers.',
    severity: 'info',
    evidence: [
      'Completion 83% (above median) but employment 61% (below median)',
      'Placement support hours logged are 30% below the state average',
      'Concentrated in Aurangabad, a lower-demand labour market',
    ],
  },
  {
    id: 'ai-4',
    category: 'non_placement',
    title: 'Non-placement Pattern',
    description:
      'Skill mismatch is the leading reported reason for non-placement among Advanced Electrician trainees in Pune this cohort.',
    severity: 'info',
    evidence: [
      '32% of non-placed trainees cite skill mismatch',
      'Strong correlation with the Solar Installation coverage gap',
      'Recommendation flagged for human curriculum review',
    ],
  },
]
