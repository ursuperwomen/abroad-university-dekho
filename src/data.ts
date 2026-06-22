/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { University, BlogPost, Testimonial } from "./types";

export const UNIVERSITIES: University[] = [
  {
    id: "tsinghua",
    name: "Tsinghua University",
    chineseName: "清华大学",
    englishLocation: "Beijing",
    province: "Beijing",
    worldRanking: 12,
    chinaRanking: 1,
    established: 1911,
    keyStats: {
      students: "59,000+",
      internationalStudents: "3,800+",
      faculty: "4,000+"
    },
    tuitionRange: "RMB 26,000 - 40,000/year",
    popularCourses: ["Computer Science", "Engineering", "Business Administration", "Artificial Intelligence", "Architecture"],
    imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    description: "Renowned as China's premier engineering and technology institution, Tsinghua consistently ranks among the top universities worldwide. Located on the former imperial gardens of the Qing Dynasty in northwest Beijing.",
    scholarshipAvailable: true,
    scholarshipDetails: "Chinese Government Scholarship (CSC), Beijing Government Scholarship, and Tsinghua University Tuition Scholarship are available covering full/partial tution and stipend."
  },
  {
    id: "peking",
    name: "Peking University",
    chineseName: "北京大学",
    englishLocation: "Beijing",
    province: "Beijing",
    worldRanking: 14,
    chinaRanking: 2,
    established: 1898,
    keyStats: {
      students: "48,000+",
      internationalStudents: "4,200+",
      faculty: "3,800+"
    },
    tuitionRange: "RMB 26,000 - 33,000/year",
    popularCourses: ["Chinese Language & Culture", "Medicine & Public Health", "Economics & Finance", "International Relations", "Law"],
    imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    description: "Peking University (PKU) is famous for its outstanding campus landscape (Boyu Lake & Weiming Pagoda) and its historic role in China's modern intellectual movements. It is the leading comprehensive research seat in humanities, social sciences, and basic sciences.",
    scholarshipAvailable: true,
    scholarshipDetails: "PKU President Scholarship and Chinese Government Scholarships are widely rewarded to outstanding English-taught program students."
  },
  {
    id: "zhejiang",
    name: "Zhejiang University",
    chineseName: "浙江大学",
    englishLocation: "Hangzhou",
    province: "Zhejiang",
    worldRanking: 44,
    chinaRanking: 3,
    established: 1897,
    keyStats: {
      students: "60,000+",
      internationalStudents: "5,500+",
      faculty: "4,100+"
    },
    tuitionRange: "RMB 19,800 - 36,000/year",
    popularCourses: ["Biotechnology", "Agriculture & Life Sciences", "Software Engineering", "Automation", "E-Commerce Management"],
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    description: "Nestled in the picturesque historic city of Hangzhou, near the famed West Lake, Zhejiang University (ZJU) is colloquially termed 'The East Cambridge'. It leads in tech transfer, smart manufacturing, and software engineering fields in China.",
    scholarshipAvailable: true,
    scholarshipDetails: "Zhejiang Provincial Government International Student Scholarship, ZJU Academic Excellence Scholarship."
  },
  {
    id: "fudan",
    name: "Fudan University",
    chineseName: "复旦大学",
    englishLocation: "Shanghai",
    province: "Shanghai",
    worldRanking: 50,
    chinaRanking: 4,
    established: 1905,
    keyStats: {
      students: "41,000+",
      internationalStudents: "3,000+",
      faculty: "3,500+"
    },
    tuitionRange: "RMB 23,000 - 43,000/year",
    popularCourses: ["MBBS / Clinical Medicine", "Microfinance & Business", "Journalism & Mass Media", "Software Systems", "Data Science"],
    imageUrl: "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=800&q=80",
    description: "Fudan University is situated in Shanghai, China's financial capital. It offers highly acclaimed English-taught MBBS programs and robust exchange terms with global Ivy League networks. Fudan is famed for its cosmopolitan lifestyle and liberal academic environment.",
    scholarshipAvailable: true,
    scholarshipDetails: "Shanghai Government Scholarship (SGS Class A/B), Chinese Government CSC plans for postgraduate fields."
  },
  {
    id: "sjtu",
    name: "Shanghai Jiao Tong University",
    chineseName: "上海交通大学",
    englishLocation: "Shanghai",
    province: "Shanghai",
    worldRanking: 46,
    chinaRanking: 5,
    established: 1896,
    keyStats: {
      students: "47,000+",
      internationalStudents: "3,400+",
      faculty: "3,700+"
    },
    tuitionRange: "RMB 24,800 - 45,000/year",
    popularCourses: ["Mechanical Engineering", "Naval Architecture", "Electrical & Information Tech", "Biomedical Studies", "Double-Degree MBA"],
    imageUrl: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5c?auto=format&fit=crop&w=800&q=80",
    description: "As one of China's absolute titans in industrial engineering and executive business training, SJTU combines a long-standing history of strict academic systems with direct links to Shanghai's highest-tech zones.",
    scholarshipAvailable: true,
    scholarshipDetails: "SJTU Presidential Scholarship (combining living stipends and fully-exempt tutions)."
  },
  {
    id: "hust",
    name: "Huazhong University of Science and Technology",
    chineseName: "华中科技大学",
    englishLocation: "Wuhan",
    province: "Hubei",
    worldRanking: 91,
    chinaRanking: 8,
    established: 1952,
    keyStats: {
      students: "55,000+",
      internationalStudents: "2,000+",
      faculty: "3,400+"
    },
    tuitionRange: "RMB 18,000 - 32,000/year",
    popularCourses: ["MBBS (English-Medium Medicine)", "Telecommunications", "Optoelectronics", "Civil Engineering", "Public Health"],
    imageUrl: "https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?auto=format&fit=crop&w=800&q=80",
    description: "HUST is highly esteemed globally for its MOE-approved English-medium Clinical Medicine (MBBS) degree, making it an absolute hotspot for students from South Asia, Middle East, and Africa. Its campuses are incredibly green, earning the moniker 'Forest University'.",
    scholarshipAvailable: true,
    scholarshipDetails: "HUST Excellent Student Scholarship, CSC Silk Road Scholarship program, Hubei Provincial Government Scholarship."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    studentName: "Rohan Sharma",
    country: "India",
    university: "Huazhong University of Science and Technology",
    course: "Clinical Medicine (MBBS)",
    batch: "Class of 2025",
    avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80",
    quote: "Securing an MBBS seat in HUST through Abroad University Dekho was a seamless experience. Modern labs, intensive clinical rotations, and affordable fees made China my perfect study destination.",
    rating: 5,
    story: "Studying MBBS in English medium was my primary target. The teaching hospital at HUST is humongous, giving us practical exposure to over 4,000 patients a day! Culturally, I'm loving the food in Wuhan, and learning basic Mandarin has opened huge doors for clinical interactions. Highly suggest students to go for it!"
  },
  {
    id: "2",
    studentName: "Amina Al-Ansari",
    country: "Pakistan",
    university: "Tsinghua University",
    course: "M.S. in Computer Science & AI",
    batch: "Class of 2024",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    quote: "Tsinghua's computational power and AI research are mind-blowing. Doing my master's in Beijing has connected me to giants like Tencent, Baidu, and Xiaomi.",
    rating: 5,
    story: "Abroad University Dekho guided me step-by-step with the Chinese Government Scholarship (CSC). From securing the professor's acceptance letter to submitting the correct physical exams, their checklist was flawless. Now, I am publishing neural network papers in world-class conferences with zero educational debt."
  },
  {
    id: "3",
    studentName: "Dexter Vance",
    country: "Canada",
    university: "Fudan University",
    course: "International Business Administration",
    batch: "Class of 2026",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    quote: "Shanghai is the future, and Fudan represents the best of intellectual exchange. Business is moving east, and understanding Chinese markets is an unparalleled asset.",
    rating: 5,
    story: "My counselors helped me compare options between Hong Kong, Singapore, and Shanghai. Fudan emerged as the supreme choice due to their unique focus on China's massive state-backed fintech sectors. Living on Daxue Road is vibrant, with student cafés and lively discussion spaces everywhere."
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "visa-x1-x2-comprehensive-guide",
    title: "China Student Visa (X1 & X2) Step-by-Step Guidance (2026 Version)",
    category: "Visa Guidance",
    summary: "A breakdown of differences between X1 and X2 visas, essential paperwork (JW202, Physical Exam), and timeline expectations for trouble-free approval.",
    content: `Study Visas in China are divided into two primary types based on your duration of stay:
1. **X1 Visa:** For students intending to study in China for more than 180 days (standard degree students).
2. **X2 Visa:** For short-term students intending to study for less than 180 days (often language programs or exchange semesters).

### Essential Timeline & Milestone Checklist
Before booking your flight, you must systematically secure the following official documents:

- **JW201 / JW202 Form:** Standardised ministerial form issued by the Ministry of Education in China confirming your eligibility for foreign student status. Without this, no Chinese Embassy will issue a study visa.
- **Official Admission Notice:** The formal letter printed on university stationery, embossed with the institution's red seals, verifying your intake year, major, and class registration.
- **Foreigner Physical Examination Form (Health Cert):** Needed for X1 visa applicants. It must cover general physicals, chest X-rays, blood tests (HIV, Syphilis, Hepatitis), and ECGs. Secure this from a government-recognized hospital with official stamps.
- **Valid Passport:** Must have at least 12 months validity remaining and at least 2 blank pages.

### Steps to Apply at the Chinese Visa Application Service Centre (CVASC) or Embassy
1. **Fill Online COVA Visa Form:** Complete the China Online Visa Application form, and upload a sleek passport photo matching specific biometric background requirements.
2. **Book Appointment:** Schedule a slot for biometric collection (fingerprint capture).
3. **Submit Documents:** Take your original Admission Letter, JW202/JW201 Form, Physical Exam printout, and parent guarantee letter.
4. **Visa Processing Time:** Standard processing is 4 working days. Express is available in 2 days.
5. **Convert X1 to Residence Permit:** Very Important! Once you land in China on an X1 Visa, you have exactly **30 days** to go to the local Exit-Entry Administration Bureau to convert your X1 visa into a multi-entry **Foreigner's Residence Permit**!`,
    date: "June 15, 2026",
    readTime: "7 min read",
    author: {
      name: "Guo Ruining",
      role: "Senior Visa Counsel at Abroad University Dekho",
      avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80"
    }
  },
  {
    id: "why-china-for-international-studies",
    title: "Why Pursue Higher Ed in China: Infrastructure, Affordability & Tech Integration",
    category: "Campus Life",
    summary: "Discover why over 490,000 international students choose China. From state-of-the-art supercomputer nodes to affordable living budgets.",
    content: `Over the past decade, Chinese universities have climbed aggressively up world rankings. Why are top students from all continents skipping classical Western hubs to choose China?

### 1. Superior Modern Infrastructure & R&D Funding
Many Western campuses are working with decades-old laboratories. In contrast, Chinese state initiatives like 'Project 211', 'Project 985', and the 'Double First-Class Project' have funded billions of dollars into constructing stunning, futuristic campuses, fully equipped research wind tunnels, supercomputer clusters, and pristine, expansive medical wards.

### 2. High Affordability & High Scholarship Density
Tuition fees at major Chinese institutions average around $3,000 to $6,000 USD per year, a fraction of the cost in North America or the UK. Additionally:
- **Fully-funded Chinese Government Scholarship (CSC)** covers tuition, premium dormitory lodging, and provides a monthly living allowance of up to RMB 3,000 ($420 USD) for undergraduates, and RMB 3,500 for PhD students.

### 3. Hyper-connected Digital Society
Living in China is an educational experience in itself. From hailing driverless cabs, using zero-cash WeChat Pay/Alipay networks, ordering food via Meituan inside your classroom block, to seeing green energy-driven high-speed rail lines connecting major metropolises. It is a live laboratory of future technological integrations.`,
    date: "May 28, 2026",
    readTime: "5 min read",
    author: {
      name: "Prof. Li Wei",
      role: "Academic Adviser",
      avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80"
    }
  },
  {
    id: "how-to-secure-csc-scholarship",
    title: "The Ultimate Guide to Securing a Fully-Funded Chinese Government Scholarship (CSC)",
    category: "Academic Guidelines",
    summary: "Stand out from ten thousand international applicants. Learn how to draft your study plan, coordinate recommendation letters, and approach professors.",
    content: `Securing a fully funded Ministry of Education CSC program is the holy grail of international studies in China. Here is our insider 4-stage playbook to boost your acceptance probability to over 85%:

### Stage 1: The Professor Acceptance Letter (The Game-Changer)
Having an academic host at your target university willing to supervise your work bypasses standard committee filters. Check target faculty directories, inspect their Google Scholar or Baidu Scholar research profiles, and write a high-value email:
- Point out a mutual publication overlap.
- Politely request a brief Zoom or WeChat meeting.
- Ask if they can issue an **Acceptance Letter for CSC Candidates**.

### Stage 2: Drafting a Pristine 800-Word Study Plan or Research Proposal
Generic study plans like 'I like China and want to learn' are instantly rejected. Ensure your research proposal incorporates:
- Clearly declared target research questions.
- A well-thought-out research methodology.
- Why *this* specific university and laboratory are uniquely built to support your scientific exploration.

### Stage 3: Two English Recommendations from Professors
Ensure you ask professors from your high school or baccalaureate node who know your academic rigor. The letters must carry official institutional stamps, email addresses, and phone numbers. The Chinese Embassy reserves the right to call recommenders to audit authenticity.`,
    date: "April 11, 2026",
    readTime: "8 min read",
    author: {
      name: "Guo Ruining",
      role: "Senior Visa Counsel at Abroad University Dekho",
      avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80"
    }
  }
];

export const PREFERRED_COURSES = [
  "Clinical Medicine (MBBS)",
  "Computer Science & Software Engineering",
  "Artificial Intelligence & Robotic Engineering",
  "Business Administration & International Trade",
  "Chinese Language & Intensive Cultural Studies",
  "Civil & Structural Engineering",
  "Biotechnology & Pharmaceutical Sciences"
];

export const ACADEMIC_QUALIFICATIONS = [
  "High School Diploma (Grade 12 / A-Levels / IB)",
  "Bachelor's Degree Graduate",
  "Master's Degree Graduate",
  "Others"
];

export const ESTIMATED_BUDGETS = [
  "RMB 15,000 - 25,000 / year",
  "RMB 25,000 - 40,000 / year",
  "RMB 40,000 - 60,000 / year",
  "Full Scholarship Seeker only"
];
