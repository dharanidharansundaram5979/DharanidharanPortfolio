import employee from "../assets/projects/Employee.png";
import arivu from "../assets/projects/Arivu.png";
import ecommerce from "../assets/projects/E-Commerce.png";
import coffee from "../assets/projects/Coffee.png";

export const projectsData = [
  {
    title: "Employee Management System",

    subtitle: "Full Stack HR Management Platform",

    description:
      "A modern Employee Management System built using React, TypeScript, Express.js and PostgreSQL. It enables organizations to efficiently manage employees, departments, and organizational records through a clean, responsive interface.",

    tech: [
      "React",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Tailwind CSS",
    ],

    status: "Completed",

    deployed: "Render + Vercel",

    github: "https://github.com/YOUR_GITHUB_LINK",

    demo: "https://YOUR_LIVE_DEMO",

    challenges:
      "Designed secure REST APIs, implemented authentication, connected PostgreSQL database, and built a responsive admin dashboard.",

    images: [employee],
  },

  {
    title: "Arivu",

    subtitle: "AI Powered Learning Platform",

    description:
      "Arivu is an AI-powered educational platform that helps users learn efficiently using intelligent recommendations and interactive learning modules.",

    tech: [
      "React",
      "Spring Boot",
      "PostgreSQL",
      "Tailwind CSS",
    ],

    status: "Completed",

    deployed: "Render + Vercel",

    github: "https://github.com/Nbharathvishal/Arivu.git",

    demo: "https://arivu-aop5.vercel.app/",

    challenges:
      "Integrated Spring Boot APIs with React, managed backend services, and optimized database communication for better performance.",

    images: [arivu],
  },

  {
    title: "Mini E-Commerce",

    subtitle: "Full Stack Shopping Platform",

    description:
      "A responsive e-commerce application that allows users to browse products, manage shopping carts, authenticate securely, and complete purchases through an intuitive interface.",

    tech: [
      "React",
      "Spring Boot",
      "MongoDB",
      "Tailwind CSS",
    ],

    status: "Completed",

    deployed: "Render + Vercel",

    github: "https://github.com/Nbharathvishal/Mini-Ecommerce.git",

    demo: "https://mini-ecommerce-bice.vercel.app/",

    challenges:
      "Implemented authentication, product management, shopping cart functionality, and integrated MongoDB with Spring Boot backend.",

    images: [ecommerce],
  },

  {
    title: "Coffee Shop Website",

    subtitle: "Modern Responsive Landing Page",

    description:
      "A modern coffee shop website designed with React and Tailwind CSS featuring smooth scrolling, responsive layouts, attractive UI components, and clean user experience.",

    tech: [
      "React",
      "Tailwind CSS",
    ],

    status: "Completed",

    deployed: "Vercel",

    github: "https://github.com/Nbharathvishal/Coffee-Website.git",

    demo: "https://coffee-website-dxx1.vercel.app/",

    challenges:
      "Focused on creating a visually appealing, mobile-friendly interface with reusable React components and modern responsive design.",

    images: [coffee],
  },
];