export interface User {
  _id: string;
  name: string;
  email: string;
}

export type JobStatus = "Applied" | "Interview" | "Offer" | "Rejected";
export type JobType = "Full-time" | "Part-time" | "Contract" | "Internship" | "Remote";

export interface Job {
  _id: string;
  company: string;
  position: string;
  status: JobStatus;
  location: string;
  jobType: JobType;
  appliedDate: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface JobFormData {
  company: string;
  position: string;
  status: JobStatus;
  location: string;
  jobType: JobType;
  appliedDate: string;
  notes: string;
}
