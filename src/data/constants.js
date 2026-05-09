export const FACULTIES = [
  'Faculty of Business Management & Globalization',
  'Faculty of Communication, Media & Broadcasting',
  'Faculty of Architecture & Built Environment',
  'Faculty of Design, Innovation & Technology',
  'Faculty of Information & Communication Technology',
  'Faculty of Modern Music & Sound',
  'Faculty of Hospitality & Tourism Management',
]

export const SEMESTERS = [
  'Semester 1','Semester 2','Semester 3','Semester 4',
  'Semester 5','Semester 6','Semester 7','Semester 8',
]

export const FACULTY_SHORT = {
  'Faculty of Business Management & Globalization': 'FBMG',
  'Faculty of Communication, Media & Broadcasting': 'FCMB',
  'Faculty of Architecture & Built Environment': 'FABE',
  'Faculty of Design, Innovation & Technology': 'FDIT',
  'Faculty of Information & Communication Technology': 'FICT',
  'Faculty of Modern Music & Sound': 'FMMS',
  'Faculty of Hospitality & Tourism Management': 'FHTM',
}

export const DAYS = ['Mon','Tue','Wed','Thu','Fri']

export const TIMETABLE = {
  Mon: [
    { time:'08:00', subject:'Business Mathematics', lecturer:'Dr. Johnson', room:'B-201' },
    { time:'10:00', subject:'Principles of Management', lecturer:'Mr. Koroma', room:'A-105' },
    { time:'13:00', subject:'Computer Applications', lecturer:'Ms. Williams', room:'Lab-3' },
  ],
  Tue: [
    { time:'09:00', subject:'Marketing Fundamentals', lecturer:'Dr. Johnson', room:'C-301' },
    { time:'11:00', subject:'Financial Accounting', lecturer:'Mr. Bangura', room:'B-102' },
    { time:'14:00', subject:'Business Communication', lecturer:'Ms. Thomas', room:'A-201' },
  ],
  Wed: [
    { time:'08:00', subject:'Organizational Behavior', lecturer:'Dr. Kamara', room:'B-203' },
    { time:'12:00', subject:'Entrepreneurship', lecturer:'Mr. Koroma', room:'A-105' },
  ],
  Thu: [
    { time:'10:00', subject:'Business Law', lecturer:'Ms. Conteh', room:'B-301' },
    { time:'14:00', subject:'Research Methods', lecturer:'Dr. Mansaray', room:'Lab-2' },
  ],
  Fri: [
    { time:'09:00', subject:'Strategic Management', lecturer:'Dr. Johnson', room:'C-201' },
    { time:'11:00', subject:'Human Resource Management', lecturer:'Mr. Bangura', room:'A-103' },
  ],
}

export const MATERIALS = [
  { id:1, name:'Principles of Management Ch. 1-4', course:'MGT101', type:'pdf', size:'2.4 MB', uploaded:'Apr 22', by:'Dr. Johnson' },
  { id:2, name:'Financial Accounting Slides Week 6', course:'FIN201', type:'ppt', size:'5.1 MB', uploaded:'Apr 20', by:'Mr. Bangura' },
  { id:3, name:'Marketing Past Papers 2023', course:'MKT301', type:'pdf', size:'1.8 MB', uploaded:'Apr 18', by:'Dr. Johnson' },
  { id:4, name:'Business Law Case Studies', course:'LAW102', type:'doc', size:'890 KB', uploaded:'Apr 15', by:'Ms. Conteh' },
  { id:5, name:'Globalization Study Guide', course:'GLB102', type:'pdf', size:'3.2 MB', uploaded:'Apr 23', by:'Mr. Koroma' },
]

export const INITIAL_STUDENTS = [
  { id:'LUC-10021', name:'Philomena Cole', dob:'2002-03-14', faculty:'Faculty of Business Management & Globalization', course:'Diploma in International Business', semester:'Semester 2', email:'p.cole@limkokwing.edu.sl', gpa:3.5, status:'Active' },
  { id:'LUC-10034', name:'James Bangura', dob:'2001-07-22', faculty:'Faculty of Business Management & Globalization', course:'BBA', semester:'Semester 3', email:'j.bangura@limkokwing.edu.sl', gpa:2.8, status:'Active' },
  { id:'LUC-10041', name:'Fatmata Koroma', dob:'2000-11-05', faculty:'Faculty of Information & Communication Technology', course:'BSc IT', semester:'Semester 4', email:'f.koroma@limkokwing.edu.sl', gpa:3.7, status:'Active' },
  { id:'LUC-10055', name:'Mohamed Sesay', dob:'2003-01-30', faculty:'Faculty of Communication, Media & Broadcasting', course:'BA Communications', semester:'Semester 2', email:'m.sesay@limkokwing.edu.sl', gpa:1.8, status:'At Risk' },
  { id:'LUC-10063', name:'Aminata Kamara', dob:'1999-06-18', faculty:'Faculty of Business Management & Globalization', course:'MBA', semester:'Semester 1', email:'a.kamara@limkokwing.edu.sl', gpa:4.0, status:'Active' },
  { id:'LUC-10072', name:'Ibrahim Conteh', dob:'2000-09-12', faculty:'Faculty of Design, Innovation & Technology', course:'BSc Design', semester:'Semester 5', email:'i.conteh@limkokwing.edu.sl', gpa:3.1, status:'Active' },
  { id:'LUC-10081', name:'Mariama Bah', dob:'2002-04-08', faculty:'Faculty of Business Management & Globalization', course:'BBA', semester:'Semester 3', email:'m.bah@limkokwing.edu.sl', gpa:2.4, status:'Inactive' },
]

export const INITIAL_ASSIGNMENTS = [
  {
    id:1,
    title:'Marketing Strategy Report',
    category:'Assignment',
    course:'MKT301',
    due:'2025-05-02',
    priority:'high',
    progress:45,
    done:false,
    submittedBy:'LUC-10021',
    score:null,
    briefFileName:'marketing-strategy-report-brief.pdf',
    briefContent:'Prepare a marketing strategy report covering market segmentation, competitor positioning, and a 90-day campaign rollout for a Sierra Leonean brand.',
    submission:null,
  },
  {
    id:2,
    title:'Financial Analysis Case Study',
    category:'Assignment',
    course:'FIN201',
    due:'2025-05-05',
    priority:'med',
    progress:80,
    done:false,
    submittedBy:'LUC-10034',
    score:null,
    briefFileName:'financial-analysis-case-study.docx',
    briefContent:'Analyse the attached business case and provide a cash flow review, profitability summary, and investment recommendation.',
    submission:null,
  },
  {
    id:3,
    title:'Presentation: Globalization',
    category:'Presentation',
    course:'GLB102',
    due:'2025-05-10',
    priority:'low',
    progress:20,
    done:false,
    submittedBy:'LUC-10041',
    score:null,
    briefFileName:'globalization-presentation-brief.pptx',
    briefContent:'Create a presentation on the effects of globalization on African startups, including opportunities, risks, and one practical case study.',
    submission:null,
  },
  {
    id:4,
    title:'Business Ethics Essay',
    category:'Assignment',
    course:'MGT101',
    due:'2025-04-30',
    priority:'high',
    progress:100,
    done:true,
    submittedBy:'LUC-10055',
    score:72,
    briefFileName:'business-ethics-essay-brief.pdf',
    briefContent:'Write a 1,500-word essay on ethical decision-making in modern organisations, using at least three academic sources.',
    submission:{
      fileName:'mohamed-sesay-business-ethics-essay.pdf',
      fileType:'application/pdf',
      fileSize:'842 KB',
      url:'#',
      submittedAt:'2025-04-28 14:10',
    },
  },
  {
    id:5,
    title:'HRM Assignment',
    category:'Assignment',
    course:'HRM202',
    due:'2025-05-08',
    priority:'med',
    progress:60,
    done:false,
    submittedBy:'LUC-10063',
    score:null,
    briefFileName:'hrm-assignment-brief.docx',
    briefContent:'Develop a human resource plan for a growing company, covering recruitment, onboarding, and staff retention strategies.',
    submission:null,
  },
]

export const LECTURERS = [
  { name:'Dr. Johnson', dept:'FBMG', courses:'MGT101, MKT301, GLB102', materials:14, status:'Active' },
  { name:'Mr. Bangura', dept:'FBMG', courses:'FIN201, ACC302', materials:8, status:'Active' },
  { name:'Mr. Koroma', dept:'FBMG', courses:'HRM202, ENT301', materials:11, status:'Active' },
  { name:'Ms. Williams', dept:'FICT', courses:'COM101, LAB201', materials:6, status:'Active' },
  { name:'Ms. Conteh', dept:'FBMG', courses:'LAW102', materials:5, status:'On Leave' },
  { name:'Dr. Kamara', dept:'FCMB', courses:'ORG201', materials:9, status:'Active' },
]

export const DEFAULT_CURRENT_LOCATION = 'Main Gate'

export const CAMPUS_LOCATIONS = {
  'Main Gate': {
    area: 'South Entrance',
    x: '10%',
    y: '78%',
    description: 'Primary campus entrance with security checkpoint and student arrivals.',
    connections: ['Admin Block', 'Student Center'],
  },
  'Admin Block': {
    area: 'Central Campus',
    x: '30%',
    y: '62%',
    description: 'Administrative offices, finance desk, and registry support.',
    connections: ['Main Gate', 'A-101', 'A-105'],
  },
  'Student Center': {
    area: 'Central Campus',
    x: '46%',
    y: '72%',
    description: 'Student lounge, cafeteria access, and advising services.',
    connections: ['Main Gate', 'Library', 'A-201'],
  },
  Library: {
    area: 'North Wing',
    x: '52%',
    y: '48%',
    description: 'Study halls, digital resources, and quiet reading areas.',
    connections: ['Student Center', 'B-201', 'B-203'],
  },
  'Tech Hub': {
    area: 'Innovation Block',
    x: '74%',
    y: '42%',
    description: 'Innovation labs and digital production suites.',
    connections: ['Lab-2', 'Lab-3', 'C-301'],
  },
  'A-101': {
    area: 'Academic Block A',
    x: '22%',
    y: '56%',
    description: 'Ground floor classroom in Academic Block A.',
    connections: ['Admin Block', 'A-105'],
  },
  'A-103': {
    area: 'Academic Block A',
    x: '26%',
    y: '50%',
    description: 'Lower floor classroom in Academic Block A.',
    connections: ['A-101', 'A-105'],
  },
  'A-105': {
    area: 'Academic Block A',
    x: '30%',
    y: '44%',
    description: 'Upper classroom in Academic Block A.',
    connections: ['Admin Block', 'A-101', 'A-103'],
  },
  'A-201': {
    area: 'Academic Block A',
    x: '35%',
    y: '34%',
    description: 'Second floor seminar room in Academic Block A.',
    connections: ['Student Center', 'A-105', 'B-201'],
  },
  'B-102': {
    area: 'Academic Block B',
    x: '46%',
    y: '58%',
    description: 'Ground floor classroom in Academic Block B.',
    connections: ['Library', 'B-201'],
  },
  'B-201': {
    area: 'Academic Block B',
    x: '52%',
    y: '42%',
    description: 'Large lecture room in Academic Block B.',
    connections: ['Library', 'B-102', 'B-203', 'A-201'],
  },
  'B-203': {
    area: 'Academic Block B',
    x: '57%',
    y: '36%',
    description: 'Upper classroom in Academic Block B.',
    connections: ['B-201', 'B-301'],
  },
  'B-301': {
    area: 'Academic Block B',
    x: '61%',
    y: '28%',
    description: 'Top floor classroom in Academic Block B.',
    connections: ['B-203', 'C-201'],
  },
  'C-201': {
    area: 'Academic Block C',
    x: '74%',
    y: '30%',
    description: 'Lecture theatre in Academic Block C.',
    connections: ['B-301', 'C-301'],
  },
  'C-301': {
    area: 'Academic Block C',
    x: '79%',
    y: '22%',
    description: 'Upper lecture room in Academic Block C.',
    connections: ['C-201', 'Tech Hub'],
  },
  'Lab-2': {
    area: 'Innovation Block',
    x: '72%',
    y: '50%',
    description: 'Practical lab for research and technology sessions.',
    connections: ['Tech Hub', 'Lab-3'],
  },
  'Lab-3': {
    area: 'Innovation Block',
    x: '79%',
    y: '56%',
    description: 'Computer laboratory and applications training room.',
    connections: ['Tech Hub', 'Lab-2'],
  },
}
