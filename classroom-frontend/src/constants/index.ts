import { Subject } from "@/types";

export const DEPARTMENT =[
    'CS',
    'Math',
    'English'
]

export const DEPARTMENT_OPTIONS = DEPARTMENT.map((dept)=>({
    value: dept,
    label: dept
}))



export const mockSubjects: Subject[] = [
  {
    id: 1,
    code: "CS101",
    name: "Introduction to Computer Science",
    department: "CS",
    description:
      "An introduction to programming, computational thinking, and the foundations of computer science.",
    createdAt: "2026-01-15T00:00:00.000Z",
  },
  {
    id: 2,
    code: "MATH201",
    name: "Calculus II",
    department: "Math",
    description:
      "A study of integration techniques, infinite series, and applications of calculus.",
    createdAt: "2026-01-15T00:00:00.000Z",
  },
  {
    id: 3,
    code: "ENG110",
    name: "Academic Writing",
    department: "English",
    description:
      "Develops skills in research, clear argumentation, and writing for academic audiences.",
    createdAt: "2026-01-15T00:00:00.000Z",
  },
];