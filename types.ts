export interface SchoolClass {
  id: string;
  name: string;
}

export interface Section {
  id: string;
  classId: string;
  name: string;
}

export interface Student {
  id: string;
  sectionId: string;
  name: string;
  rollNo: string;
  fatherName: string;
  dob: string; // YYYY-MM-DD
  mobileNo: string;
  gender: string;
  address: string;
  admissionNo: string;
  studentId: string; // School assigned Student ID
}

export interface AIParseResult {
  name?: string;
  rollNo?: string;
  fatherName?: string;
  dob?: string;
  mobileNo?: string;
  gender?: string;
  address?: string;
  admissionNo?: string;
  studentId?: string;
}
