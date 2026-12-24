import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "seratek",
    role: "Software Engineer Intern",
    company: "Seratek System Private Limited",
    period: "Present",
    description: [
      "Built the backend of an ERP platform with NestJS and Next.js APIs, owning the data layer end to end: database schema design, REST APIs and query optimization behind the core modules.",
      "Engineered the backend for LLM-driven AI agents that take a task a user adds and help them work on, assist with and complete it, using FastAPI and NestJS services and RAG pipelines that ground every response in live application data instead of model memory.",
      "Designed and managed the databases and APIs the agents and the ERP screens share, so both read from the same consistent, production data.",
      "Worked across the stack in React, TypeScript and Next.js, tracing bugs from the UI to the API and database to keep frontend and backend behavior consistent.",
    ],
    type: "internship",
  },
  {
    id: "suprmentr",
    role: "Full Stack Developer intern",
    company: "Suprmentr",
    period: "Jan 2026 - April 2026",
    description:
      "Worked as a Full Stack Developer building modern web applications. Developed and maintained features across the full stack using React, Next.js and TypeScript. Collaborated on scalable architecture and delivered responsive, performant user interfaces.",
    type: "internship",
  },
  {
    id: "prodigy",
    role: "Web Development Intern",
    company: "Prodigy Infotech",
    period: "Aug 2024 – Oct 2024",
    description:
      "Worked on frontend and backend web development tasks, focusing on responsive UI development and JavaScript-based applications. Developed multiple full-stack projects using modern frameworks and best practices.",
    type: "internship",
  },
  {
    id: "spacecon",
    role: "CNC Programmer",
    company: "Spacecon",
    period: "2024",
    description:
      "Worked as a CNC programmer handling precision manufacturing operations. Gained practical experience with industrial workflows, quality standards, and automation systems in a manufacturing environment.",
    type: "job",
  },
  {
    id: "eyesec",
    role: "Cloud Security Intern",
    company: "Eyesec Cyber Security Solutions Pvt. Ltd.",
    period: "Mar 2023 – May 2023",
    description:
      "Gained hands-on experience with AWS and Azure cloud platforms. Worked on securing cloud infrastructure, implementing security best practices, and understanding real-world cybersecurity challenges in cloud environments.",
    type: "internship",
  },
];