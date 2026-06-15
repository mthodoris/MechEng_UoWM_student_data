// ============================================================
//  EDIT THIS FILE to add/remove semesters, courses, and files
// ============================================================
//
//  HOW TO ADD A FILE:
//  1. Drop the PDF or image into the correct folder under files/
//     e.g.  files/semester-1/math-101/final-exam-2023.pdf
//  2. Add an entry in the "files" array for that course below.
//
//  FILE TYPES:  "pdf" | "image"
// ============================================================

const SCHOOL_NAME = "My University";
const DEPARTMENT  = "Department of Computer Science";

const SEMESTERS = [
  {
    id: 1,
    label: "Semester 1",
    courses: [
      {
        code: "MATH101",
        name: "Mathematics I",
        folder: "semester-1/math101",
        files: [
          { name: "Final Exam 2023", filename: "final-2023.pdf",    type: "pdf"   },
          { name: "Final Exam 2022", filename: "final-2022.pdf",    type: "pdf"   },
          { name: "Midterm 2023",    filename: "midterm-2023.jpg",  type: "image" },
        ],
      },
      {
        code: "CS101",
        name: "Introduction to Programming",
        folder: "semester-1/cs101",
        files: [
          { name: "Final Exam 2023", filename: "final-2023.pdf", type: "pdf" },
        ],
      },
    ],
  },
  {
    id: 2,
    label: "Semester 2",
    courses: [
      {
        code: "MATH201",
        name: "Mathematics II",
        folder: "semester-2/math201",
        files: [
          { name: "Final Exam 2023", filename: "final-2023.pdf", type: "pdf" },
          { name: "Midterm 2022",    filename: "midterm-2022.pdf", type: "pdf" },
        ],
      },
      {
        code: "CS201",
        name: "Data Structures",
        folder: "semester-2/cs201",
        files: [
          { name: "Final Exam 2023", filename: "final-2023.pdf",  type: "pdf"   },
          { name: "Lab Exercise 1",  filename: "lab1.jpg",        type: "image" },
        ],
      },
    ],
  },
  // Add more semesters following the same pattern...
];
