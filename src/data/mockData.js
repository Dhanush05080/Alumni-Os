const INDIAN_ALUMNI_NAMES = [
  "Rahul Sharma", "Priya Nair", "Amit Kulkarni", "Sneha Reddy", "Vikram Desai",
  "Ananya Iyer", "Karthik Hegde", "Meera Joshi", "Rohit Patil", "Divya Murthy",
  "Arun Shetty", "Pooja Rao", "Siddharth Verma", "Kavitha Bhat", "Nikhil Gowda"
];

const COMPANIES = [
  "Google", "Microsoft", "Amazon", "Infosys", "TCS",
  "Wipro", "Flipkart", "Razorpay", "PhonePe", "Deloitte",
  "Accenture", "IBM", "Adobe", "Goldman Sachs", "Capgemini"
];

const DESIGNATIONS = [
  "Software Engineer", "Senior SDE", "Data Scientist", "Product Manager", "Cloud Engineer",
  "ML Engineer", "Full Stack Developer", "DevOps Engineer", "Systems Architect", "Tech Lead",
  "Frontend Engineer", "Backend Engineer", "Business Analyst", "Data Analyst", "Security Engineer"
];

const DOMAINS = [
  "Software Engineering", "Data Science", "Product Management", "Cloud Computing", "Machine Learning",
  "Web Development", "DevOps", "Cybersecurity", "Mobile Development", "Consulting"
];

const SKILLS_POOL = [
  ["React", "Node.js", "TypeScript"], ["Python", "TensorFlow", "SQL"], ["Java", "Spring Boot", "Microservices"],
  ["AWS", "Docker", "Kubernetes"], ["Go", "Distributed Systems", "gRPC"], ["Flutter", "Dart", "Firebase"],
  ["System Design", "DSA", "C++"], ["Figma", "UI/UX", "CSS"], ["Scala", "Spark", "Kafka"],
  ["React Native", "Redux", "GraphQL"], ["Django", "PostgreSQL", "Redis"], ["Rust", "WebAssembly", "WASM"],
  ["Angular", "RxJS", "NgRx"], ["Swift", "iOS", "Core ML"], ["MongoDB", "Express", "Next.js"]
];

export const MOCK_ALUMNI = INDIAN_ALUMNI_NAMES.map((name, i) => ({
  id: i + 1,
  name,
  company: COMPANIES[i],
  designation: DESIGNATIONS[i],
  domain: DOMAINS[i % DOMAINS.length],
  skills: SKILLS_POOL[i],
  location: ["Bangalore", "Hyderabad", "Mumbai", "Pune", "Chennai", "Delhi", "Mysore"][i % 7],
  graduationYear: 2018 + (i % 5),
  branch: ["Computer Science", "Information Science", "Electronics", "AI & ML", "Mechanical"][i % 5],
  batch: `${2014 + (i % 5)}-${2018 + (i % 5)}`,
  mentorRating: (4.2 + (i % 8) * 0.1).toFixed(1),
  responseRate: 85 + (i % 15),
  achievements: [
    ["FAANG Achiever", "Open Source Contributor"],
    ["Patent Holder", "Hackathon Winner"],
    ["Research Published", "Dean's List"],
    ["Best Employee Award", "Speaker at Conference"],
    ["Startup Founder", "Community Leader"]
  ][i % 5],
  isVerified: i % 3 !== 2,
  profilePhoto: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${['E8F0FE','E6F4EA','FCE8E6','FEF7E0','F3E8FD'][i%5]}&color=${['1A73E8','34A853','EA4335','E37400','9334E6'][i%5]}`
}));

const STUDENT_NAMES = [
  "Dhanush Naik", "Anusha Reddy", "Varun Shetty", "Keerthi Rao", "Arjun Mishra",
  "Nandini Sharma", "Pavan Hegde", "Shreya Pai", "Akash Jain", "Bhavana Murthy"
];

export const MOCK_STUDENTS = STUDENT_NAMES.map((name, i) => ({
  id: i + 1,
  name,
  rollNumber: `MIT${2022}${String(i + 1).padStart(3, '0')}`,
  branch: ["Computer Science", "Information Science", "Electronics", "AI & ML", "Mechanical"][i % 5],
  currentYear: ["2nd Year", "3rd Year", "4th Year"][i % 3],
  careerGoal: ["Software Engineer", "Data Scientist", "Product Manager", "ML Engineer", "Cloud Architect"][i % 5],
  skillGaps: [
    ["System Design", "React"], ["SQL", "Machine Learning"], ["Microservices", "Docker"],
    ["DSA", "Cloud"], ["Python", "TensorFlow"], ["TypeScript", "Node.js"],
    ["AWS", "DevOps"], ["UI/UX", "Figma"], ["Java", "Spring Boot"], ["Go", "Kubernetes"]
  ][i],
  email: `${name.toLowerCase().replace(/\s/g, '.')}@mit.edu`
}));

const OPP_DATA = [
  { title: "SDE Intern", company: "Google", location: "Bangalore" },
  { title: "Data Analyst", company: "Flipkart", location: "Remote" },
  { title: "Frontend Developer", company: "Razorpay", location: "Bangalore" },
  { title: "ML Engineer Intern", company: "Amazon", location: "Hyderabad" },
  { title: "Backend Developer", company: "PhonePe", location: "Pune" },
  { title: "DevOps Intern", company: "Microsoft", location: "Hyderabad" },
  { title: "Product Analyst", company: "Flipkart", location: "Bangalore" },
  { title: "Cloud Engineer", company: "TCS", location: "Mumbai" }
];

export const MOCK_OPPORTUNITIES = OPP_DATA.map((opp, i) => ({
  id: i + 1,
  title: opp.title,
  company: opp.company,
  location: opp.location,
  type: i % 2 === 0 ? "Internship" : "Job",
  domain: DOMAINS[i % DOMAINS.length],
  skills: SKILLS_POOL[i],
  postedBy: (i % MOCK_ALUMNI.length) + 1
}));

export const MOCK_SESSIONS = [
  { id: 1, mentorId: 1, mentorName: "Rahul Sharma", menteeId: 1, menteeName: "Dhanush Naik", status: "completed", date: "2025-05-01", topic: "System Design Basics" },
  { id: 2, mentorId: 3, mentorName: "Amit Kulkarni", menteeId: 2, menteeName: "Anusha Reddy", status: "accepted", date: "2025-05-10", topic: "DSA Practice Strategy" },
  { id: 3, mentorId: 5, mentorName: "Vikram Desai", menteeId: 3, menteeName: "Varun Shetty", status: "pending", date: "2025-05-15", topic: "Cloud Architecture" },
  { id: 4, mentorId: 2, mentorName: "Priya Nair", menteeId: 4, menteeName: "Keerthi Rao", status: "completed", date: "2025-04-28", topic: "Resume Review" },
  { id: 5, mentorId: 6, mentorName: "Ananya Iyer", menteeId: 5, menteeName: "Arjun Mishra", status: "accepted", date: "2025-05-12", topic: "FAANG Interview Prep" },
  { id: 6, mentorId: 4, mentorName: "Sneha Reddy", menteeId: 6, menteeName: "Nandini Sharma", status: "pending", date: "2025-05-20", topic: "Career Path Discussion" }
];
