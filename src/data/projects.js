// Central project data — used by the Home preview grid,
// Projects listing page, and individual ProjectDetail pages.

import weatherAppImg from '../assets/weatherapp.png';
import skyMartImg from '../assets/skyMart.png';
import jobFindImg from '../assets/jobfind.png';
import productivityImg from '../assets/productivitydashboard.png';
import codeRetainImg from '../assets/coderetain.png';
import finTrackImg from '../assets/fintrack.png';

const projects = [
  {
    slug: 'weather-app',
    tag: 'Web App',
    title: 'Weather App',
    desc: 'A real-time weather application with city search, current conditions, air quality, hourly forecasts, and upcoming weather forecasts.',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'WeatherAPI'],
    image: weatherAppImg,
    thumb: 'thumb--1',
    year: '2025',
    role: 'Frontend Developer',

    overview:
      'A responsive weather dashboard built to present real-time weather information through a clean and intuitive interface.',

    problem:
      'Users need to quickly understand current weather conditions along with upcoming forecasts without navigating through multiple screens.',

    solution:
      'Built a weather dashboard with city search, current conditions, air-quality information, hourly forecasts, and upcoming-day forecasts using WeatherAPI.',

    features: [
      'City-based weather search',
      'Real-time weather conditions',
      'Hourly weather forecast',
      'Upcoming days forecast',
      'Air quality information',
      'Responsive dashboard interface',
    ],

    results: [
      { value: 'Real-Time', label: 'Weather Data' },
      { value: '7-Day', label: 'Forecast' },
      { value: 'API', label: 'Weather Integration' },
    ],

    liveUrl: 'https://ravsahebdev.github.io/Weather-App/',
    githubUrl: 'https://github.com/ravsahebdev/Weather-App',
  },

  {
    slug: 'sky-mart',
    tag: 'Web App',
    title: 'SkyMart',
    desc: 'A modern e-commerce web application built with React and Tailwind CSS, featuring product browsing, categories, cart management, and a responsive shopping interface.',
    stack: ['React', 'Tailwind CSS', 'JavaScript'],
    image: skyMartImg,
    thumb: 'thumb--2',
    year: '2026',
    role: 'Frontend Developer',

    overview:
      'SkyMart is a modern e-commerce web application focused on delivering a clean, responsive, and interactive shopping experience.',

    problem:
      'The goal was to build a practical shopping interface where users could browse products, explore categories, manage their cart, and move through the shopping experience with minimal friction.',

    solution:
      'Built the application with React and Tailwind CSS using reusable components, responsive layouts, product-focused UI, category navigation, and cart interactions.',

    features: [
      'Responsive e-commerce interface',
      'Product browsing and categories',
      'Shopping cart functionality',
      'Interactive navigation',
      'Reusable React components',
      'Modern responsive UI with Tailwind CSS',
    ],

    results: [
      { value: 'React', label: 'Frontend Framework' },
      { value: 'Tailwind', label: 'UI Styling' },
      { value: '2026', label: 'Built & Deployed' },
    ],

    liveUrl: 'https://sky-mart-opal.vercel.app/',
    githubUrl: 'https://github.com/ravsahebdev/SkyMart',
  },

  {
    slug: 'job-application-tracker',
    tag: 'Web App',
    title: 'Job Application Tracker',
    desc: 'A responsive job application tracking web app designed to help users organize, monitor, and manage their job applications in one place.',
    stack: ['React', 'Tailwind CSS', 'JavaScript'],
    image: jobFindImg,
    thumb: 'thumb--3',
    year: '2026',
    role: 'Frontend Developer',

    overview:
      'A modern job application tracker built to provide a simple and organized interface for managing the job search process.',

    problem:
      'Managing multiple job applications across different companies can become difficult when application details, statuses, and progress are scattered across different places.',

    solution:
      'Built a centralized React interface that organizes job application information into a clear and interactive workflow, making it easier to track application progress.',

    features: [
      'Job application tracking',
      'Organized application workflow',
      'Status-based management',
      'Responsive interface',
      'Reusable React components',
      'Modern UI with Tailwind CSS',
    ],

    results: [
      { value: 'React', label: 'Frontend Framework' },
      { value: 'Tailwind', label: 'UI Styling' },
      { value: '2026', label: 'Built & Deployed' },
    ],

    liveUrl: 'https://job-tracker-tawny-beta.vercel.app/',
    githubUrl: 'https://github.com/ravsahebdev/Job-Tracker',
  },

  {
    slug: 'productivity-dashboard',
    tag: 'Web App',
    title: 'Productivity Dashboard',
    desc: 'A modern productivity dashboard built with HTML, CSS, and Vanilla JavaScript featuring task management, daily planning, Pomodoro timer, goals, weather, and dynamic themes.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    image: productivityImg,
    thumb: 'thumb--1',
    year: '2026',
    role: 'Frontend Developer',

    overview:
      'A productivity-focused dashboard that brings everyday planning and useful productivity tools together in a single interactive interface.',

    problem:
      'Daily tasks, goals, planning, and productivity tools are often scattered across different applications, making it harder to maintain a focused workflow.',

    solution:
      'Built a centralized dashboard with Vanilla JavaScript that combines task management, daily planning, focused work sessions, goals, motivation, weather information, and dynamic themes.',

    features: [
      'Todo List',
      'Daily Planner',
      'Pomodoro Timer',
      'Daily Goals',
      'Motivation Quotes',
      'Weather Information',
      'Dynamic Themes',
      'LocalStorage Support',
    ],

    results: [
      { value: 'Todo', label: 'Task Management' },
      { value: 'Pomodoro', label: 'Focus Sessions' },
      { value: 'LocalStorage', label: 'Data Persistence' },
    ],

    liveUrl: 'https://ravsahebdev.github.io/productivity-dashboard/',
    githubUrl: 'https://github.com/ravsahebdev/productivity-dashboard',
  },

  {
    slug: 'code-retain',
    tag: 'Web App',
    title: 'Code Retain',
    desc: 'A frontend web application built with HTML, CSS, and JavaScript with a focus on a clean and interactive user experience.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    image: codeRetainImg,
    thumb: 'thumb--3',
    year: '2026',
    role: 'Frontend Developer',

    overview:
      'Code Retain is a frontend project built with vanilla web technologies to practice creating a structured, interactive, and responsive web experience.',

    problem:
      'The project focuses on creating a practical interface while keeping the implementation lightweight and based on core web technologies.',

    solution:
      'Built the interface using semantic HTML, custom CSS styling, and JavaScript-driven interactions without relying on a frontend framework.',

    features: [
      'Interactive web interface',
      'Responsive layout',
      'Vanilla JavaScript functionality',
      'Custom CSS styling',
      'Clean frontend structure',
      'Lightweight implementation',
    ],

    results: [
      { value: 'HTML', label: 'Structure' },
      { value: 'CSS', label: 'UI & Styling' },
      { value: 'JavaScript', label: 'Interactivity' },
    ],

    liveUrl: 'https://ravsahebdev.github.io/code-retain/',
    githubUrl: 'https://github.com/ravsahebdev/code-retain',
  },

  {
    slug: 'fintrack-pro',
    tag: 'Web App',
    title: 'FinTrack Pro',
    desc: 'A frontend finance tracking web application built with HTML, CSS, and JavaScript.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    image: finTrackImg,
    thumb: 'thumb--2',
    year: '2026',
    role: 'Frontend Developer',

    overview:
      'A finance-focused frontend web application built with vanilla web technologies to provide a structured interface for tracking and managing financial information.',

    problem:
      'Financial information can become difficult to organize when it is spread across different places and lacks a clear visual overview.',

    solution:
      'Built a focused finance interface using HTML, CSS, and JavaScript with an emphasis on clear information presentation and interactive frontend behavior.',

    features: [
      'Finance tracking interface',
      'Interactive frontend functionality',
      'Responsive layout',
      'Custom CSS styling',
      'Vanilla JavaScript implementation',
      'Clean and structured UI',
    ],

    results: [
      { value: 'HTML', label: 'Structure' },
      { value: 'CSS', label: 'UI & Styling' },
      { value: 'JavaScript', label: 'Interactivity' },
    ],

    liveUrl: 'https://ravsahebdev.github.io/fintrack-pro/',
    githubUrl: 'https://github.com/ravsahebdev/fintrack-pro',
  },
];

export default projects;

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}