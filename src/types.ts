/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface University {
  id: string;
  name: string;
  chineseName: string;
  englishLocation: string;
  province: string;
  worldRanking: number;
  chinaRanking: number;
  established: number;
  keyStats: {
    students: string;
    internationalStudents: string;
    faculty: string;
  };
  tuitionRange: string; // e.g. "RMB 20,000 - 45,000/year"
  popularCourses: string[];
  imageUrl: string;
  description: string;
  scholarshipAvailable: boolean;
  scholarshipDetails: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: "Visa Guidance" | "Tips & Hacks" | "Campus Life" | "Academic Guidelines";
  summary: string;
  content: string;
  date: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatarUrl: string;
  };
}

export interface Testimonial {
  id: string;
  studentName: string;
  country: string;
  university: string;
  course: string;
  batch: string;
  avatarUrl: string;
  quote: string;
  rating: number; // 1-5
  story: string;
}

export interface Enquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  preferredCourse: string;
  preferredUniversityId: string;
  preferredUniversityName: string;
  academicQualification: string;
  scoreGPA: string;
  budgetRange: string;
  intakeYear: string;
  additionalComments?: string;
  status: "Received" | "Under Review" | "Counselor Shortlisted" | "Visa Draft Sent";
  createdAt: string;
}

export type ActiveTab = "home" | "universities" | "visa-guidance" | "testimonials" | "enquiry" | "dashboard";
