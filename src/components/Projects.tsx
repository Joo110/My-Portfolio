import ShopyWearImage from '../assets/projects/shopyWear.png';
import MiniCourseraImage from '../assets/projects/miniCoursera.jpg';
import ScoutsImage from '../assets/projects/scouts.png';
import SupplyLinkImage from '../assets/projects/supplyLink.png';
import DVLDImage from '../assets/projects/DVLD.jpg';
import CodeGeneratorImage from '../assets/projects/codeGenerator.jpg';
import BankImage from '../assets/projects/bank.jpg';
import HealthCheckImage from '../assets/projects/healthCheck.jpg';
import basma from '../assets/projects/متجر بصمه.png';
import erp from '../assets/projects/erp system.png';
import center from '../assets/projects/center.jpg';
import resturant from '../assets/projects/resturant.png';
import Bueaty from '../assets/projects/Bueaty.png';
import topexDashboard from '../assets/projects/topex-Dashboard.png';
import topexERP from '../assets/projects/topex-ERP.png';


interface ProjectItem {
  title: string;
  description: string;
  image: string;
  imageUrl?: string; // New field for actual images
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  githubBackendUrl?: string; // Backend GitHub URL
  videoUrl?: string; // Video demonstration URL
  setupUrl?: string; // Setup/Download URL
  featured?: boolean;
}

function ProjectCard({ title, description, image, imageUrl, technologies, liveUrl, githubUrl, githubBackendUrl, videoUrl, setupUrl, featured }: ProjectItem) {
  return (
    <div className={`bg-white rounded-lg shadow-sm border hover:shadow-xl transition-all duration-500 overflow-hidden transform hover:scale-105 hover:-translate-y-2 animate-fade-in-up h-full flex flex-col ${featured ? 'border-blue-200 ring-2 ring-blue-100' : 'border-gray-100'}`}>
      {/* Project Image */}
      <div className="h-48 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center relative overflow-hidden hover:from-blue-200 hover:to-indigo-200 transition-all duration-300">
        {featured && (
          <div className="absolute top-4 right-4 bg-blue-600 text-white text-xs px-2 py-1 rounded-full animate-bounce">
            Featured
          </div>
        )}
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={title}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="text-6xl opacity-50 hover:scale-110 transition-transform duration-300 hover:rotate-6">{image}</div>
        )}
      </div>
      
      {/* Project Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors duration-300">{title}</h3>
        <p className="text-gray-600 mb-4 leading-relaxed flex-grow">{description}</p>
        
        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech, index) => (
            <span
              key={tech}
              className={`bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full hover:bg-blue-100 transition-all duration-300 hover:scale-110 animate-fade-in-up delay-${100 + index * 50}`}
            >
              {tech}
            </span>
          ))}
        </div>
        
        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg transform"
            >
              <svg className="w-4 h-4 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              <span>Live Demo</span>
            </a>
          )}
          {videoUrl && (
            <a
              href={videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg transform"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293H15a2 2 0 002-2V9a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293L10.293 4.293A1 1 0 009.586 4H8a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Video</span>
            </a>
          )}
          {setupUrl && (
            <a
              href={setupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 bg-green-600 hover:bg-green-700 text-white text-sm px-3 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg transform"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Download</span>
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm px-3 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:border-gray-400 transform"
            >
              <svg className="w-4 h-4 hover:rotate-12 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              <span>{githubBackendUrl ? 'Frontend' : 'GitHub'}</span>
            </a>
          )}
          {githubBackendUrl && (
            <a
              href={githubBackendUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm px-3 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:border-gray-400 transform"
            >
              <svg className="w-4 h-4 hover:rotate-12 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.30.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              <span>Backend</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const projects: ProjectItem[] = [
    {
      title: "TopEx ERP System",
      description: "An ERP system designed to organize and manage business operations in one centralized platform, with a responsive web interface, structured data management, and back-end APIs that support daily workflows.",
      image: "🏢",
      imageUrl: topexERP,
      technologies: ["React.js", "ASP.NET", "C#", "SQL Server", "RESTful APIs"],
      featured: true,
    },
    {
      title: "TopEx Dashboard",
      description: "An interactive admin dashboard that presents key business data in a clear and organized way, helping users monitor activity and manage information through a responsive, user-friendly interface.",
      image: "📊",
      imageUrl: topexDashboard,
      technologies: ["React.js", "ASP.NET", "C#", "SQL Server", "RESTful APIs"],
      featured: true,
    },
      {
      title: "Education Center Management System",
      description: "Built a full-stack Education Center Management System using ASP.NET Core, React.js, Entity Framework Core, and SQL Server to manage 500+ students, instructors, exams, attendance, payments, and branch operations. Developed RESTful APIs, role-based authorization, reporting dashboards, and automated financial and attendance tracking features, improving workflow efficiency and centralized system management.",
      image: "🛍️",
      imageUrl: center,
      technologies: ["React.js", "Tailwind CSS", "ASP.NET", "C#", "SQL", "RESTful APIs", "Clean Architecture"],
      githubUrl: "https://zyntra-center-front-end-yums.vercel.app/",
      githubBackendUrl: "https://zyntra-center-front-end-yums.vercel.app/",
      featured: true,
    },
     {
      title: "E-Commerce Platform for Cosmetics",
      description: "Built a comprehensive online store for cosmetics, enabling users to browse products, manage orders, and applydiscounts seamlessly. Integrated robust inventory, payment, and user management systems for a smooth shoppingexperience. Enhanced user engagement with product reviews and dynamic media handling.",
      image: "🛍️",
      imageUrl: basma,
      technologies: ["React.js", "Tailwind CSS", "ASP.NET", "C#", "SQL", "RESTful APIs", "Clean Architecture"],
      githubUrl: "https://github.com/Joo110/CosmeticsStore_Front-End.git",
      githubBackendUrl: "https://github.com/Joo110/CosmeticsStore_Back-End.git",
      featured: true,
    },
     {
      title: "ERP System",
      description: "Built a comprehensive ERP system to streamline business operations, including product and inventorymanagement, sales and purchase workflows, HR management, accounting, and delegate operations. Enabledefficient tracking, reporting, and automation across all organizational processes.",
      image: "🛍️",
      imageUrl: erp,
      technologies: [""],
      githubUrl: "https://github.com/Joo110/el-motakamel-erp-system.git",
      githubBackendUrl: "",
      featured: true,
    },
    {
  title: "Beauty & Pharmacy E-Commerce Platform",
  description: "Built a comprehensive e-commerce platform for beauty, pharmacy, and personal care products, enabling users to browse products across multiple categories, manage shopping carts, and complete purchases seamlessly. Integrated secure authentication, product and category management, responsive design, and RESTful APIs to deliver a fast, scalable, and user-friendly shopping experience.",
  image: "🛍️",
  imageUrl: Bueaty,
  technologies: ["React.js", "Tailwind CSS", "ASP.NET", "C#", "SQL", "RESTful APIs", "Clean Architecture"],
  githubUrl: "https://beauty-platform-front-end-xawv.vercel.app/",
  githubBackendUrl: "",
  featured: true,
},
        {
  title: "Restaurant System",
  description: "Built a full-stack Restaurant Management System using React.js, Tailwind CSS, ASP.NET Core, Entity Framework Core, and SQL Server to manage orders, menu items, table reservations, customers, staff, and billing operations. The system includes real-time order tracking, role-based access control, kitchen workflow management, and automated invoicing, improving restaurant efficiency and overall service quality.",
  image: "🍽️",
  imageUrl: resturant,
  technologies: ["React.js", "Tailwind CSS"],
  githubUrl: "https://restaurant-system-two-eta.vercel.app/",
  githubBackendUrl: "https://restaurant-system-two-eta.vercel.app/",
  featured: true,
},
    {
      title: "ShopyWear - E-commerce Platform",
      description: "A full-featured platform for selling clothes with modern UI, product management, and secure payments. Features: Admin dashboard, product CRUD, shopping cart, authentication, and responsive design.",
      image: "🛍️",
      imageUrl: ShopyWearImage,
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "ASP.NET Core", "C#", "SQL Server", "E-commerce"],
      githubUrl: "https://github.com/Joo110/E-Commerce-Clothes-Store-Front-End.git",
      githubBackendUrl: "https://github.com/Joo110/E-Commerce-Clothes-Store-Front-End.git",
      featured: true,
    },
    {
      title: " Economic News & Stock Market",
      description: "A comprehensive platform for displaying economic news, stock prices, currencies, and precious metals, along with financial market analysis and personalized user alerts. The system includes modules for user management, investment portfolios, alerts, news, sectors, companies, stock exchanges, and stock performance analysis.",
      image: "🎓",
      imageUrl: MiniCourseraImage,
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "ASP.NET Core 8", "SQL Server", "Entity Framework"],
      githubUrl: "github.com/Joo110/Economic-News-Stock-Market-Front-End.git",
      githubBackendUrl: "https://github.com/Joo110/Economic-News-Stock-Market-Back-End.git",
      featured: true,
    },
    {
      title: " Mijas-Frontend Developer (React.js)",
      description: "Club member management platform Built responsive admin interfaces for managing members and admins using React Implemented paginated tables, search/filter, context actions, and a membership renewal workflow with loading and error states Integrated frontend with backend services using Axios and react- query for datafetching and update Worked with backend and QA teams to finalize API contracts, improve UX, and deliver features on schedule.",
      image: "⚜️",
      imageUrl: ScoutsImage,
      technologies: ["C#", ".NET", "React", "Tailwind CSS", "SQL Server"],
      githubUrl: "https://github.com/Joo110/MIJAS.git",
      featured: true,
    },
    {
      title: " Education Center Management System",
      description: "Developed a full-featured Education Center Management System using C#, WinForms, and SQL Server with role-based access, handling students, teachers, courses, schedules, attendance, and payments.",
      image: "🚚",
      imageUrl: SupplyLinkImage,
      technologies: [".NET", "WinForms", "C#", "SQL Server", "3-Tier Architecture"],
      githubUrl: "https://github.com/Joo110/Education_Center.git",
      featured: true,
    },
    {
      title: "Driving License Management System",
      description: "Comprehensive DVLD system using 3-tier architecture. Automates license issuance, renewals, replacements, and manages different license categories with applicant verification processes.",
      image: "🚗",
      imageUrl: DVLDImage,
      technologies: [".NET", "WinForms", "C#", "SQL Server", "3-Tier Architecture"],
      githubUrl: "https://github.com/Joo110/DVLD-Project.git",
    },
    {
      title: "Bank Management System",
      description: "A desktop application for managing bank accounts, customers, and transactions. Built with layered architecture (Business & Data Access Layers) using Microsoft SQL Server to ensure efficiency, security, and streamlined operations.",
      image: "⚙️",
      imageUrl: CodeGeneratorImage,
      technologies: ["C#", ".NET", "Windows Forms", "SQL Server"],
      githubUrl: "https://github.com/Joo110/Bank-Management-System.git",
    },
    {
      title: "Bank Management System (Console)",
      description: "Comprehensive banking system in C++ with secure user login, client management, transaction handling, and currency exchange system with real-time rate updates.",
      image: "🏦",
      imageUrl: BankImage,
      technologies: ["C++", "File Management", "Encryption", "Modular Design"],
      githubUrl: "https://github.com/Joo110/Bank-Managment-System-Console-.git",
    },
    {
      title: "Clinic-Management-System",
      description: "Developed a Clinic Management System using Entity Framework, RESTful API, and Windows Forms in a 3-tier architecture. The system manages doctors, staff, patients, appointments, medical records, prescriptions, and invoices. Ensured smooth API integration with a user-friendly desktop interface for efficient clinic operations.",
      image: "🏥",
      imageUrl: HealthCheckImage,
      technologies: ["C#", ".NET", "Windows Forms", "SQL Server"],
      githubUrl: "https://github.com/Joo110/Clinic-Management-System.git",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A showcase of my recent work and personal projects that demonstrate my skills and creativity
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project, index) => (
            <div key={index} className={`animate-fade-in-up delay-${200 + index * 100}`}>
              <ProjectCard {...project} />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 animate-fade-in-up delay-800">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">
            Interested in Working Together?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities and exciting projects. 
            Let's create something amazing together!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Get In Touch
            </a>
            <a
              href="https://github.com/AdnaneMezrag"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
            >
              View All Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}