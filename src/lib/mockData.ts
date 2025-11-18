export type UserRole = "student" | "mentor" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  semester?: number;
  avatar?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "review" | "submitted" | "done";
  assignees: string[];
  dueDate: string;
  semester: number;
  groupId: string;
  files?: string[];
}

export interface Submission {
  id: string;
  taskId: string;
  studentId: string;
  groupId: string;
  studentName?: string;
  fileUrl: string;
  submittedAt: string;
  grade?: number;
  feedback?: string;
  rubric?: {
    design?: string;
    clarity?: string;
  };
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  createdBy: string;
  isPinned: boolean;
  groupId?: string;
  fileUrl?: string;
}

export interface Group {
  id: string;
  name: string;
  semester: number;
  students: string[];
  mentors: string[];
  progress: number;
  isOverdue: boolean;
}

export interface Message {
  id: string;
  groupId: string;
  senderId: string;
  content: string;
  timestamp: string;
  fileUrl?: string;
}

// TODO: Replace with real API data when authentication is implemented
// All mock data is for UI/UX purposes only - no real user credentials or authentication
export const mockUsers: User[] = [
  {
    id: "s1",
    name: "Sample Student",
    email: "student@example.com",
    role: "student",
    semester: 5,
    avatar: "SS"
  },
  {
    id: "m1",
    name: "Sample Mentor",
    email: "mentor@example.com",
    role: "mentor",
    avatar: "SM"
  },
  {
    id: "a1",
    name: "Sample Admin",
    email: "admin@example.com",
    role: "admin",
    avatar: "SA"
  }
];

export const mockGroups: Group[] = [
  {
    id: "g1",
    name: "Sample Project",
    semester: 5,
    students: ["s1"],
    mentors: ["m1"],
    progress: 0,
    isOverdue: false
  }
];

export const mockTasks: Task[] = [
  {
    id: "t1",
    title: "Sample Task",
    description: "This is a sample task",
    status: "todo",
    assignees: ["s1"],
    dueDate: "2025-12-31",
    semester: 5,
    groupId: "g1"
  }
];

export const mockSubmissions: Submission[] = [];
export const mockNotices: Notice[] = [];
export const mockMessages: Message[] = [];

export const studentProgress = {
  completed: 0,
  pending: 1,
  overdue: 0,
  semesterProgress: [0],
  tasksByStatus: {
    todo: 1,
    submitted: 0,
    graded: 0
  }
};


