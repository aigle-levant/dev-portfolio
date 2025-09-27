import {
  About,
  Blog,
  Gallery,
  Home,
  Newsletter,
  Person,
  Social,
  Work,
} from "@/types";
import { Line, Logo, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Prajanya",
  lastName: "Subramanian",
  name: `Prajanya Subramanian`,
  role: "Full-Stack Developer",
  avatar: "/images/avatar.jpeg",
  email: "officialprajanya@gmail.com",
  location: "Asia/Kolkata", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Tamil", "Hindi"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/aigle-levant",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/prajanya-subramanian/",
  },
  {
    name: "Substack",
    icon: "substack",
    link: "https://substack.com/@aiglelevant",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Building modern UIs with scalable back-ends.</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Voile</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/voile",
  },
  subline: (
    <>
      Hey, I'm Prajanya, a full-stack developer based in India.
      <br /> I ship modern MVPs fast and make them scalable.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://calendly.com/officialprajanya/30min",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Prajanya is a Chennai-based full-stack developer as well as a final-year
        student, who transforms ideas into scalable solutions, with a knack of
        shipping products fast and communicating with clients.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "Mindor Tech",
        timeframe: "June 2025 - September 2025",
        role: "Developer Intern",
        achievements: [
          <>Redesigned the UI/UX for Mindor Tech's landing page using Figma.</>,
          <>
            Spearheaded the integration of AI tools into design workflows,
            enabling designers to iterate 50% faster.
          </>,
        ],
        images: [],
      },
      {
        company: "Edunet Foundation",
        timeframe: "January 2025 - March 2025",
        role: "Data Analyst Intern",
        achievements: [
          <>
            Developed an interactive dashboard to showcase various data procured
            on Indian agriculture using Power BI, improving data analysis by
            40%.
          </>,
          <>
            Performed data collection, data cleaning, ETL pipeline to process
            data and used DAX queries to finalize its structure in the
            dashboard.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "Vels University",
        description: (
          <>
            Pursuing Bachelors' Degree in Computer Applications, graduating in
            May 2026.
          </>
        ),
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Front-end",
        description: (
          <>Building accessible and responsive UIs using Next.js + Tailwind.</>
        ),
        tags: [
          {
            name: "TypeScript",
            icon: "typescript",
          },
          {
            name: "JavaScript",
            icon: "javascript",
          },
          {
            name: "React",
            icon: "react",
          },
          {
            name: "Next.js",
            icon: "nextjs",
          },
          {
            name: "Tailwind CSS",
            icon: "tailwindcss",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/voile.png",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Back-end",
        description: (
          <>
            Building scalable back-end infrastructure using MERN, FastAPI, SSR,
            or Supabase, CI/CD using Vercel CRON jobs and edge functions,
            validating data using zod, and interacting with APIs.
          </>
        ),
        tags: [
          {
            name: "Node.js",
            icon: "nodejs",
          },
          {
            name: "Express.js",
            icon: "expressjs",
          },
          {
            name: "Python",
            icon: "python",
          },
          {
            name: "Zod",
            icon: "zod",
          },
          {
            name: "FastAPI",
            icon: "fastapi",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [],
      },
      {
        title: "Databases",
        description: (
          <>
            Able to create and maintain scalable databases with RLS policies,
            authentication. Also handle pagination, data transformation.
          </>
        ),
        tags: [
          {
            name: "PostgreSQL",
            icon: "postgresql",
          },
          {
            name: "OAuth",
            icon: "oauth",
          },
          {
            name: "Prisma ORM",
            icon: "prisma",
          },
          {
            name: "supabase",
            icon: "supabase",
          },
          {
            name: "MongoDB",
            icon: "mongodb",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [],
      },
      {
        title: "Designing",
        description: (
          <>Able to prototype in Figma with respect to designing principles.</>
        ),
        tags: [
          {
            name: "Figma",
            icon: "figma",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/mindor.png",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
    ],
  },
  achievements: {
    display: true, // set to false to hide this section
    title: "Achievements",
    experiences: [
      {
        title: "Hackathon Finalist",
        description: [
          {
            awarder: "Airothon 2025",
            details: "Top 5% of 220+ teams.",
            project: "Hirehunter",
          },
        ],
      },
      {
        title: "Hackathon Winner",
        description: [
          {
            awarder: "NiralVerse 2k25",
            details: "Gold medalist out of 20+ individuals who participated.",
            project: "Voile",
          },
        ],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
