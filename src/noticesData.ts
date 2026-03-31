export interface Notice {
  id: string;
  title: string;
  description: string;
  category: 'Academic' | 'Placement' | 'Events' | 'Scholarships' | 'Sports' | 'Hostel' | 'General';
  urgency: 'Normal' | 'Important' | 'Urgent';
  date: string;
  expiryDate: string;
  isPinned: boolean;
  author: string;
  attachmentUrl?: string;
  viewCount?: number;
}

export const mockNotices: Notice[] = [
  {
    id: "n1",
    title: "End Semester Examination Schedule - Autumn 2026",
    description: "The end semester examination for all undergraduate courses will commence from November 15, 2026. Detailed schedule is attached. Please ensure all dues are cleared by November 5.",
    category: "Academic",
    urgency: "Urgent",
    date: "2026-10-15",
    expiryDate: "2026-11-30",
    isPinned: true,
    author: "Controller of Examinations",
    viewCount: 245
  },
  {
    id: "n2",
    title: "Mega Placement Drive - TCS and Infosys",
    description: "TCS and Infosys are visiting the campus for a joint placement drive on October 25, 2026. Open for final year B.Tech/MCA students. Register by October 20.",
    category: "Placement",
    urgency: "Urgent",
    date: "2026-10-10",
    expiryDate: "2026-10-25",
    isPinned: true,
    author: "Training & Placement Cell",
    viewCount: 512
  },
  {
    id: "n3",
    title: "Annual Cultural Fest 'Sanskriti 2026' Registrations",
    description: "Registrations are open for various competitions in Sanskriti 2026. Join the cultural extravaganza! Deadline for registration is October 20.",
    category: "Events",
    urgency: "Normal",
    date: "2026-10-05",
    expiryDate: "2026-10-21",
    isPinned: true,
    author: "Cultural Committee",
    viewCount: 189
  },
  {
    id: "n4",
    title: "Merit-cum-Means Scholarship Applications Open",
    description: "Applications are invited for the MCM Scholarship for the academic year 2026-27. Submit your family income certificate and grade sheets by October 30.",
    category: "Scholarships",
    urgency: "Important",
    date: "2026-10-01",
    expiryDate: "2026-11-01",
    isPinned: false,
    author: "Dean of Student Affairs"
  },
  {
    id: "n5",
    title: "Inter-College Cricket Tournament Trials",
    description: "Trials for the college cricket team for the upcoming inter-college tournament will be held on October 18 at the Main Ground.",
    category: "Sports",
    urgency: "Normal",
    date: "2026-10-12",
    expiryDate: "2026-10-19",
    isPinned: false,
    author: "Sports Officer"
  },
  {
    id: "n6",
    title: "Hostel Wi-Fi Maintenance Downtime",
    description: "The Wi-Fi services in Boys Hostel 1 and Girls Hostel 2 will be down for maintenance on Sunday, October 19 between 10:00 AM and 4:00 PM.",
    category: "Hostel",
    urgency: "Normal",
    date: "2026-10-17",
    expiryDate: "2026-10-20",
    isPinned: false,
    author: "IT Support"
  },
  {
    id: "n7",
    title: "Mandatory Anti-Ragging Affidavit Submission",
    description: "All first-year students are required to submit their anti-ragging affidavits online via the UGC portal and submit a hard copy to the office.",
    category: "General",
    urgency: "Important",
    date: "2026-10-02",
    expiryDate: "2026-10-31",
    isPinned: false,
    author: "Registrar Office"
  },
  {
    id: "n8",
    title: "Guest Lecture on Artificial Intelligence and Ethics",
    description: "Dr. Amitabh Sharma from IIT Delhi will be delivering a guest lecture on AI and Ethics on October 22 at 2:30 PM in the Seminar Hall.",
    category: "Academic",
    urgency: "Normal",
    date: "2026-10-14",
    expiryDate: "2026-10-23",
    isPinned: false,
    author: "CSE Department"
  },
  {
    id: "n9",
    title: "Amazon SDE-1 Hiring Result Announced",
    description: "Congratulations to the 12 students selected for Amazon SDE-1 roles. Check the attached list for the names of the selected candidates.",
    category: "Placement",
    urgency: "Normal",
    date: "2026-10-11",
    expiryDate: "2026-11-11",
    isPinned: false,
    author: "T&P Cell"
  },
  {
    id: "n10",
    title: "Diwali Holidays and Hostel Mess Timings",
    description: "The college will remain closed for Diwali from October 29 to November 2. Hostel mess will operate with reduced staff and adjusted timings.",
    category: "Hostel",
    urgency: "Important",
    date: "2026-10-18",
    expiryDate: "2026-11-03",
    isPinned: false,
    author: "Chief Warden"
  },
  {
    id: "n11",
    title: "Hackathon 2026 Problem Statements Released",
    description: "The problem statements for standard Hackathon 2026 are live on the website. Teams must finalize their submissions by October 25.",
    category: "Events",
    urgency: "Important",
    date: "2026-10-12",
    expiryDate: "2026-10-26",
    isPinned: false,
    author: "Coding Club"
  },
  {
    id: "n12",
    title: "National Scholarship Portal (NSP) Biometric Verification",
    description: "Students who applied for Fresh/Renewal scholarships on NSP must complete biometric verification at the Dean's office by October 25.",
    category: "Scholarships",
    urgency: "Urgent",
    date: "2026-10-10",
    expiryDate: "2026-10-26",
    isPinned: false,
    author: "Scholarship Cell"
  },
  {
    id: "n13",
    title: "Annual Sports Meet 'Aaveg' 2026 Schedule",
    description: "The annual sports meet 'Aaveg' will take place from November 5 to November 8. List of events and registration forms are available in the Sports Room.",
    category: "Sports",
    urgency: "Normal",
    date: "2026-10-10",
    expiryDate: "2026-11-09",
    isPinned: false,
    author: "Sports Council"
  },
  {
    id: "n14",
    title: "Blood Donation Camp on Campus",
    description: "A blood donation camp is being organized by the Red Cross Youth Wing on October 24 in the Student Activity Center from 10:00 AM to 5:00 PM.",
    category: "General",
    urgency: "Normal",
    date: "2026-10-15",
    expiryDate: "2026-10-25",
    isPinned: false,
    author: "NSS Unit"
  },
  {
    id: "n15",
    title: "Pre-Placement Talk by Google",
    description: "Google India will conduct a virtual pre-placement talk for third and final year students on October 20 at 6:00 PM. Link will be sent via email.",
    category: "Placement",
    urgency: "Urgent",
    date: "2026-10-16",
    expiryDate: "2026-10-21",
    isPinned: false,
    author: "T&P Cell"
  },
  {
    id: "n16",
    title: "Revised Odd Semester Academic Calendar",
    description: "The academic calendar for the current semester has been revised. The mid-term break has been pushed by one week. See attached PDF.",
    category: "Academic",
    urgency: "Important",
    date: "2026-10-08",
    expiryDate: "2026-12-31",
    isPinned: false,
    author: "Dean Academics"
  },
  {
    id: "n17",
    title: "Internal Complaints Committee (ICC) Elections",
    description: "Nominations are invited for the student representatives of the ICC. Interested students can fill out the form at the Main Office.",
    category: "General",
    urgency: "Normal",
    date: "2026-10-04",
    expiryDate: "2026-10-20",
    isPinned: false,
    author: "Election Officer"
  },
  {
    id: "n18",
    title: "Badminton Court Re-flooring Notice",
    description: "The indoor badminton courts will be closed for re-flooring from October 15 to October 25. Students can use the outdoor courts instead.",
    category: "Sports",
    urgency: "Normal",
    date: "2026-10-13",
    expiryDate: "2026-10-26",
    isPinned: false,
    author: "Sports Secretary"
  },
  {
    id: "n19",
    title: "Security Advisory - Keep Your Valuables Safe",
    description: "In light of a recent incident, all hostellers are advised to lock their doors and avoid leaving valuables like laptops unattended.",
    category: "Hostel",
    urgency: "Important",
    date: "2026-10-14",
    expiryDate: "2026-11-14",
    isPinned: false,
    author: "Chief Security Officer"
  },
  {
    id: "n20",
    title: "Pradhan Mantri Scholarship Scheme Renewal",
    description: "Students who are beneficiaries of the PMSS are requested to submit their renewal application with the previous year mark sheets.",
    category: "Scholarships",
    urgency: "Important",
    date: "2026-10-09",
    expiryDate: "2026-10-29",
    isPinned: false,
    author: "Nodal Officer"
  },
  // Past / Expired Notices for Archive
  {
    id: "n21",
    title: "Freshers Party 2026 - Orientation",
    description: "Orientation program for freshers batch 2026 will take place in the auditorium on September 1, 2026. Attire is semi-formal.",
    category: "Events",
    urgency: "Normal",
    date: "2026-08-25",
    expiryDate: "2026-09-02",
    isPinned: false,
    author: "Student Union"
  },
  {
    id: "n22",
    title: "TATA Steel Internship Results (Summer 2026)",
    description: "The list of selected candidates for TATA Steel Summer Internship 2026 is published on the notice board. Onboarding starts May 15.",
    category: "Placement",
    urgency: "Normal",
    date: "2026-04-15",
    expiryDate: "2026-05-15",
    isPinned: false,
    author: "Placement Unit"
  },
  {
    id: "n23",
    title: "Supplementary Examination Fee Notice",
    description: "Students who failed in any subjects in previous semesters must pay the supplementary fee by September 10, 2026.",
    category: "Academic",
    urgency: "Urgent",
    date: "2026-08-20",
    expiryDate: "2026-09-11",
    isPinned: false,
    author: "Accounts Section"
  },
  {
    id: "n24",
    title: "Hostel Allotment List - Third List Out",
    description: "The third list for hostel room allotments for second-year students has been released. Occupy by July 30, 2026.",
    category: "Hostel",
    urgency: "Important",
    date: "2026-07-20",
    expiryDate: "2026-07-31",
    isPinned: false,
    author: "Warden Office"
  },
  {
    id: "n25",
    title: "Independence Day Flag Hoisting Ceremony",
    description: "Flag hoisting on August 15 at 8:00 AM at the Administrative Block. All faculty and students are requested to be present.",
    category: "General",
    urgency: "Normal",
    date: "2026-08-10",
    expiryDate: "2026-08-16",
    isPinned: false,
    author: "Director Office"
  },
  {
    id: "n26",
    title: "State Level Athletics Meet Trials",
    description: "Selection trials for state level athletics meet will be conducted on August 5, 2026, at the Sports Field.",
    category: "Sports",
    urgency: "Normal",
    date: "2026-07-28",
    expiryDate: "2026-08-06",
    isPinned: false,
    author: "Athletics Coach"
  },
  {
    id: "n27",
    title: "Post-Metric Scholarship SC/ST Submission Date Extended",
    description: "The deadline to submit forms for the post-metric SC/ST scholarships has been extended to September 30, 2026.",
    category: "Scholarships",
    urgency: "Important",
    date: "2026-08-30",
    expiryDate: "2026-10-01",
    isPinned: false,
    author: "Social Welfare Dept"
  },
  {
    id: "n28",
    title: "Library Book Bank Scheme for Sem 3 & 5",
    description: "Collect your semester textbooks under the Book Bank scheme between August 20 and August 25, 2026. Bring your ID card.",
    category: "Academic",
    urgency: "Normal",
    date: "2026-08-15",
    expiryDate: "2026-08-26",
    isPinned: false,
    author: "Librarian"
  },
  {
    id: "n29",
    title: "Workshop on Cyber Security by CyberPeace Foundation",
    description: "Two-day workshop on Cyber Security and Ethical Hacking on September 15-16, 2026. Certificates will be provided.",
    category: "Events",
    urgency: "Normal",
    date: "2026-09-01",
    expiryDate: "2026-09-17",
    isPinned: false,
    author: "CSE Society"
  },
  {
    id: "n30",
    title: "Deloitte NLA Registration Last Date",
    description: "The last date for registration for Deloitte National Level Assessment is September 5, 2026. Apply via the link provided.",
    category: "Placement",
    urgency: "Urgent",
    date: "2026-08-25",
    expiryDate: "2026-09-06",
    isPinned: false,
    author: "T&P Cell"
  }
];
