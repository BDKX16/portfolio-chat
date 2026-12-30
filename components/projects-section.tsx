"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Download,
  ExternalLink,
  Github,
  SmartphoneIcon,
  X,
  ChevronDown,
} from "lucide-react";
import RevealAnimation from "./reveal-animation";
import GlowCard from "./glow-card";
import MouseParallax from "./mouse-parallax";
import { CHAT_ENABLED } from "@/lib/site-config";

// Project data based on CV
const projects = [
  {
    id: 3,
    title: "CONFI",
    featured: true,
    description:
      "My own product: a real-time platform to monitor and automate equipment, from the ESP32 device to the web panel. The new UX answers three questions at a glance: is everything fine, what is the system doing, and what needs me. Designed for industrial ovens and growing spaces.",
    detailedDescription:
      "CONFI connects ESP32 devices, with their own C++ firmware, to a cloud platform over MQTT. Readings reach a Node.js API and a React panel live, and Node-RED runs the automation rules. The new UX is organized around the space each person takes care of instead of the device: readings are explained in plain words next to their ideal range, what needs attention comes first, and every use has its own view. Ovens show the live temperature and its curve. Growing spaces show climate, light and irrigation.",
    image: "/Confi-hornos.jpg",
    images: [
      "/Confi-hornos.jpg",
      "/Confi-hornos-celular.jpg",
      "/Confi-panel-simple.jpg",
      "/Confi-panel-avanzado.jpg",
      "/Confi-elegir-panel.jpg",
    ],
    captions: [
      "Oven view on desktop. UX design with sample data.",
      "Oven view on mobile: on track, no data, and back after a power cut. UX design with sample data.",
      "Simple grow panel. UX design with sample data, in development.",
      "Advanced grow panel. UX design with sample data, in development.",
      "Guided setup: let Confi run it, or run it yourself. UX design with sample data, in development.",
    ],
    period: "05/2022 - Present",
    tags: [
      "React",
      "Node.js",
      "MQTT",
      "WebSockets",
      "ESP32",
      "C++",
      "Node-RED",
      "MongoDB",
      "Docker",
      "shadcn/ui",
    ],
    demoUrl: "https://confiplant.cloud",
    features: [
      "Live readings over MQTT, shown next to their ideal range",
      "Home screen that puts first what needs attention",
      "Dedicated views for ovens and growing spaces",
      "Lights, fans and pumps on schedules, cycles or PID control",
      "Automation rules with Node-RED",
      "Alerts and historical charts",
      "In development: guided setup, and a simple or an advanced grow panel to choose from",
    ],
    challenges: [
      "Turning raw telemetry into something anyone understands at a glance",
      "Telling a lost connection apart from a failed sensor or an out-of-range reading",
      "Handling large volumes of sensor data",
      "Ensuring system reliability for critical operations",
    ],
  },
  {
    id: 12,
    title: "DeMontaña",
    description:
      "Marketplace de alquiler de equipo de montaña en El Chaltén, desarrollado de punta a punta. El viajero arma su mochila, ve quién tiene todo libre en sus fechas y reserva al instante, con Mercado Pago o en efectivo.",
    detailedDescription:
      "DeMontaña conecta a viajeros con tiendas y vecinos que alquilan su equipo de escalada, trekking, alta montaña y camping. En lugar de recorrer un catálogo, el viajero toca lo que le falta y la plataforma le muestra quién lo tiene libre en sus fechas, para retirar todo en un solo lugar. Incluye reserva inmediata, pagos con Mercado Pago, chat en tiempo real entre viajero y propietario, y paneles propios para propietarios y administración. Es un monorepo en TypeScript con API en Fastify y web en React, y cada cambio se publica solo con GitHub Actions y Docker.",
    image: "/DeMontana1.jpg",
    images: ["/DeMontana1.jpg", "/DeMontana2.jpg", "/DeMontana3.jpg"],
    period: "11/2026 - Present",
    tags: [
      "React",
      "TypeScript",
      "Fastify",
      "Socket.IO",
      "MongoDB",
      "Mercado Pago",
      "Tailwind CSS",
      "Docker",
      "GitHub Actions",
    ],
    demoUrl: "https://demontana.com.ar",
    features: [
      "Búsqueda por fechas, con talles y stock disponibles",
      "Reserva inmediata, por día o por hora",
      "Pagos con Mercado Pago o en efectivo",
      "Chat en tiempo real entre viajero y propietario",
      "Paneles para propietarios y administración",
      "Interfaz en español e inglés, pensada primero para el celular",
      "Publicación automática con GitHub Actions y Docker",
    ],
    challenges: [
      "Disponibilidad por fecha, talle y cantidad sin reservas superpuestas",
      "Reserva retenida mientras se completa el pago",
      "Una misma plataforma para viajeros, propietarios y administración",
      "Etiquetas para buscadores propias de cada página",
    ],
  },
  {
    id: 1,
    title: "E-Bike Telemetry Platform",
    description:
      "Sistema fullstack de telemetría en tiempo real para e-bike con dashboard web interactivo, API REST con Express.js, frontend React, WebSockets para streaming de datos de sensores IoT. Incluye visualización de métricas, históricos y monitoreo de batería en vivo.",
    detailedDescription:
      "Plataforma completa de monitoreo y telemetría para e-bike desarrollada desde cero. El proyecto empezó como una conversión de bicicleta eléctrica y evolucionó hacia un desarrollo fullstack completo integrando IoT con web moderna. Implementé un backend en Node.js con Express para API REST de gestión de datos históricos. El frontend en React muestra un dashboard interactivo con gráficos en tiempo real usando Chart.js, visualización de autonomía restante, velocidad, temperatura y estado de batería. Desarrollé firmware en C++ para ESP32-C3 que lee datos de sensores (ACS718 para corriente/voltaje, giroscopio MPU6050) y los envía vía WiFi al servidor. La arquitectura incluye Redis para caché de métricas de alta frecuencia y MongoDB para almacenamiento de históricos con agregaciones eficientes. El sistema permite tracking de rutas en mapa, análisis de patrones de uso, alertas configurables y exportación de datos. Todo deployado con Docker para facilitar el desarrollo y deployment.",
    image: "/bike_hero.jpg",
    images: [
      "/bike_hero.jpg",
      "/bike_charging.jpg",
      "/bike_config.jpg",
      "/bike_story.jpg",
    ],
    period: "12/2025 - 02/2026",
    tags: [
      "React",
      "Node.js",
      "c++",
      "Express.js",
      "TypeScript",
      "IoT",
      "MongoDB",
      "Redis",
      "Chart.js",
      "ESP32-c3",
      "REST API",
    ],
    demoUrl: "https://bike.xaviergalarreta.pro/",
    githubUrl: "https://github.com/BDKX16/bike-projecto",
    features: [
      "API REST con Express.js para gestión de datos históricos",
      "Dashboard React con visualización de datos en vivo",
      "Gráficos interactivos con Chart.js y Recharts",
      "MongoDB con agregaciones para análisis de datos históricos",
      "Firmware C++ en ESP32 para lectura de sensores",
      "Notificaciones push para alertas críticas (batería baja, temperatura)",
      "Exportación de datos en CSV/JSON",
      "Notificaciones con Nodemailer SMTP",
      "Responsive design con Tailwind CSS",
    ],
    challenges: [
      "Optimización de agregaciones en MongoDB para análisis de grandes volúmenes de datos",
      "Manejo de reconexión automática y sincronización offline/online en frontend",
      "Desarrollo de arquitectura escalable que soporte múltiples dispositivos simultáneos",
      "Integración de firmware ESP32 con backend Node.js vía HTTPS",
      "Optimización de rendering de gráficos en tiempo real en React",
      "Deploy y orquestación con Docker Compose para desarrollo local",
    ],
  },
  {
    id: 2,
    title: "Casa Vacia",
    description:
      "Sitio web inmersivo para productora de cine de terror y fantasía, con efectos parallax en el hero section, sistema de partículas atmosféricas y sonido ambiental para crear una experiencia cinematográfica única.",
    detailedDescription:
      "La web de Casa Vacia es una landing page diseñada para una productora cinematográfica especializada en terror y fantasía. El proyecto destaca por su enfoque en la experiencia del usuario, implementando un impresionante efecto parallax en la sección hero que captura la esencia oscura y mística de la marca. El sitio incorpora un sistema de partículas que flota en el fondo, creando una atmósfera envolvente, junto con sonidos ambientales cuidadosamente seleccionados que transportan al visitante al mundo del terror y la fantasía. La combinación de estos elementos visuales y auditivos crea una experiencia inmersiva que refleja la calidad cinematográfica de la productora.",
    image: "/vaciaparallax_web.mp4",
    isVideo: true,
    images: ["/vaciaparallax_web.mp4", "/vacia1.jpg", "/vacia2.jpg"],
    period: "02/2026 - 03/2026",
    tags: [
      "Next.js",
      "Claude Code",
      "Docker",
      "Parallax Effects",
      "Particle System",
      "Web Audio API",
      "TypeScript",
      "Tailwind CSS",
    ],
    demoUrl: "#",
    features: [
      "Efecto parallax cinematográfico en hero section",
      "Sistema de partículas atmosféricas en tiempo real",
      "Sonido ambiental inmersivo con controles de usuario",
      "Diseño responsive con animaciones fluidas",
      "Optimización de performance para efectos complejos",
      "Interfaz oscura y mística acorde a la marca",
      "Galería de proyectos cinematográficos",
      "Integración con Docker para deployment",
    ],
    challenges: [
      "Optimización de rendimiento con múltiples efectos simultáneos",
      "Sincronización de efectos visuales y auditivos",
      "Implementación de parallax sin afectar UX en móviles",
      "Balance entre estética inmersiva y tiempos de carga",
    ],
  },
  {
    id: 4,
    title: "Nota Importados",
    description:
      "E-commerce especializado en perfumes de lujo importados, desarrollado para empresa marplatense. Plataforma completa con catálogo avanzado, sistema de pagos y panel administrativo.",
    detailedDescription:
      "Nota Importados es una plataforma de e-commerce desarrollada específicamente para la importación y venta de perfumes de lujo en Buenos Aires. El sitio cuenta con un catálogo sofisticado que permite a los usuarios explorar fragancias por marca, familia olfativa y ocasión de uso. Incluye sistema de carrito de compras, múltiples métodos de pago, gestión de stock en tiempo real y un panel administrativo completo para gestionar productos, pedidos y clientes. El diseño está optimizado para ofrecer una experiencia de usuario fluida y atractiva, con un enfoque en la facilidad de navegación y la presentación visual de los productos, con un footer completo y con soporte completo para la mejor experiencia de usuario en todos sus aspectos.",
    image: "/Nota2.jpg",
    images: ["/Nota2.jpg", "/Nota4.jpg", "/Nota5.jpg", "/Nota3.jpg"],
    period: "08/2025 - 09/2025",
    tags: [
      "Next.js",
      "TypeScript",
      "Mercadopago",
      "Andreani",
      "MongoDb",
      "Tailwind CSS",
      "Nextjs",
      "Express.js",
    ],
    demoUrl: "https://notaimport.com",
    githubUrl: "https://github.com/BDKX16/nota-importados",
    features: [
      "Catálogo avanzado de perfumes",
      "Filtros por marca, familia olfativa y precio",
      "Sistema de carrito y checkout",
      "Integración con Stripe para pagos",
      "Gestión de stock en tiempo real",
      "Panel administrativo completo",
      "Sistema de usuarios y favoritos",
      "Galería de imágenes optimizada",
    ],
    challenges: [
      "Optimización de búsqueda y filtros complejos",
      "Integración segura de sistema de pagos y envíos",
      "Gestión eficiente de inventario de productos importados",
      "Optimización de imágenes para catálogo extenso",
    ],
  },
  {
    id: 5,
    title: "StudySphere",
    description:
      "Aplicación de escritorio de productividad con canvas interactivo y modo focus. Ventana flotante para tareas, interfaz estética e intuitiva, y sincronización automática offline-online.",
    detailedDescription:
      "StudySphere es una innovadora aplicación de escritorio diseñada para maximizar la productividad estudiantil y profesional. La aplicación cuenta con un canvas interactivo donde los usuarios pueden organizar visualmente sus proyectos y tareas, un modo focus que minimiza distracciones, y una ventana flotante que mantiene las tareas siempre visibles en pantalla. Su diseño estético y minimalista se combina con funcionalidades avanzadas como sincronización automática cuando se reconecta a internet, permitiendo trabajar completamente offline sin perder datos.",
    image: "/StudySphere1.jpg",
    images: [
      "/StudySphere1.jpg",
      "/StudySphere2.jpg",
      "/StudySphere3.jpg",
      "/StudySphere4.jpg",
      "/StudySphere6.jpg",
      "/StudySphere7.jpg",
      "/StudySphere8.jpg",
      "/StudySphereInstaller.jpg",
    ],
    period: "04/2025 - 08/2025",
    tags: [
      "Electron",
      "React",
      "TypeScript",
      "SQLite",
      "Desktop App",
      "Productivity",
      "Offline-First",
    ],
    downloadUrl: "https://github.com/BDKX16/studysphere-releases/releases",
    features: [
      "Canvas interactivo para organización visual",
      "Modo focus con bloqueo de distracciones",
      "Ventana flotante de tareas persistente",
      "Sincronización automática offline-online",
      "Interfaz minimalista y estética",
      "Gestión avanzada de proyectos y tareas",
      "Tema oscuro y claro",
      "Notificaciones inteligentes con sonidos",
    ],
    challenges: [
      "Implementación de canvas responsive y fluido",
      "Desarrollo de sistema offline-first robusto",
      "Optimización de ventanas flotantes en diferentes SO",
      "Sincronización de datos sin conflictos",
    ],
  },
  {
    id: 6,
    title: "Luna BrewHouse",
    description:
      "Plataforma web completa para cervecería artesanal marplatense que incluye landing page y sistema de administración integral para gestión de ventas, inventario y recetas de cerveza.",
    detailedDescription:
      "Luna BrewHouse es una solución digital completa desarrollada para una cervecería artesanal de Mar del Plata. El proyecto incluye un sitio web atractivo para mostrar productos y la historia de la marca, junto con un robusto sistema de administración que permite gestionar ventas, controlar inventario de ingredientes, administrar recetas de cerveza y generar reportes de producción. La plataforma está diseñada para optimizar las operaciones diarias de la cervecería y mejorar la experiencia del cliente.",
    image: "/LunaBrew0.jpg",
    images: [
      "/LunaBrew0.jpg",
      "/LunaBrew3.jpg",
      "/LunaBrew4.jpg",
      "/LunaBrew5.jpg",
      "/LunaBrew1.jpg",
      "/LunaBrew2.jpg",
    ],
    period: "03/2025 - 07/2025",
    tags: [
      "Next.js",
      "Node.js",
      "MongoDB",
      "Express.js",
      "Material UI",
      "Chart.js",
      "Mercadopago",
    ],
    demoUrl: "https://lunabrewhouse.com",
    githubUrl: "https://github.com/BDKX16/luna-brew-house",
    features: [
      "Sitio web corporativo responsive",
      "Sistema de gestión de ventas",
      "Administración de recetas de cerveza a tiempo real",
      "Reportes de producción y ventas",
      "Dashboard administrativo completo",
      "Gestión de clientes y proveedores",
      "Integracion de Mercadopago",
    ],
    challenges: [
      "Diseño de arquitectura para industria cervecera",
      "Implementación de sistema de recetas complejo",
      "Optimización de reportes con grandes volúmenes de datos",
      "Integración de múltiples módulos administrativos",
      "Integración de seguimiento de recetas a tiempo real",
    ],
  },

  {
    id: 7,
    title: "Fit Tracker",
    description:
      "A comprehensive fitness tracking application that allows users to log workouts, track progress, and set fitness goals. Built with a focus on user experience and performance.",
    detailedDescription:
      "Fit Tracker is a full-stack fitness application that provides users with comprehensive workout tracking capabilities. The app features user authentication, workout logging, progress visualization, goal setting, and social features. Built with modern technologies including Next.js for the frontend, Node.js for the backend, and MongoDB for data persistence. The application is containerized with Docker and deployed with SSL encryption for security.",
    image: "/FitTracker.jpg",
    images: [
      "/FitTracker.jpg",
      "/FitTracker2.jpg",
      "/FitTracker3.jpg",
      "/FitTracker4.jpg",
      "/FitTracker5.jpg",
      "/FitTracker6.jpg",
      "/FitTracker7.jpg",
    ],
    period: "05/2025 - Present",
    tags: ["Node.js", "Next.js", "MongoDB", "Docker", "SSL", "shadcn/ui"],
    demoUrl: "https://fit.xaviergalarreta.pro",
    features: [
      "User authentication and profile roles",
      "Workout logging and tracking",
      "Progress visualization with charts",
      "Goal setting and achievements",
      "Social features and sharing",
      "Responsive design for all devices",
    ],
    challenges: [
      "Implementing large scale domain architecture",
      "Optimizing database queries for large datasets",
      "Creating intuitive data visualization",
    ],
  },
  {
    id: 8,
    title: "MiniTwitter",
    description:
      "A microblogging platform for sharing short updates and multimedia content. Built with a focus on real-time interactions and a responsive design.",
    detailedDescription:
      "MiniTwitter is a modern microblogging platform that enables users to share thoughts, images, and interact in real-time. The platform features a timeline feed, user profiles, following/followers system, and real-time notifications. Built with a microservices architecture using Next.js and Express.js, with Redis for caching and MongoDB for data storage.",
    image: "/Twitter.jpg",
    images: [
      "/Twitter2.jpg",
      "/Twitter4.jpg",
      "/Twitter5.jpg",
      "/Twitter3.jpg",
    ],
    period: "07/2025 - Present",
    tags: [
      "Next.js",
      "Express.js",
      "Typescript",
      "MongoDB",
      "Redis",
      "shadcn/ui",
      "Docker",
    ],
    demoUrl: "https://twitter.xaviergalarreta.pro",
    githubUrl: "https://github.com/BDKX16/mini-twitter",
    features: [
      "Real-time messaging and notifications",
      "User profiles and authentication",
      "Timeline feed with infinite scroll",
      "Image and media sharing",
      "Follow/unfollow functionality",
      "Search and discovery features",
    ],
    challenges: [
      "Implementing real-time features with WebSockets",
      "Scaling the application for multiple users",
      "Optimizing feed algorithms",
    ],
  },
  {
    id: 9,
    title: "IoT Control Mobile App",
    description:
      "Professional mobile application for IoT device management and monitoring through WebSockets. Leverages the architecture of the Confi Plant web platform, featuring customizable themes, real-time device control, and an integrated calendar for scheduling automation tasks.",
    detailedDescription:
      "A cross-platform mobile application built with React Native that extends the Confi Plant platform to mobile devices. The app provides full control over IoT devices, real-time monitoring, and scheduling capabilities. Features include push notifications, offline data caching, and a beautiful, customizable interface that adapts to user preferences.",
    image: "/ConfiApp.jpg",
    images: ["/ConfiApp.jpg", "/ConfiApp1.jpg"],
    period: "03/2023 - Present",
    tags: [
      "React Native",
      "WebSockets",
      "Mobile Development",
      "IoT",
      "Custom Theming",
      "Real-time Data",
      "Cross-platform",
      "State Management",
    ],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.xavigmp.confiplant",
    features: [
      "Cross-platform mobile application",
      "Real-time device monitoring and control",
      "Push notifications for alerts",
      "Offline data synchronization",
      "Custom themes and personalization",
      "Integrated calendar for automation scheduling",
    ],
    challenges: [
      "Optimizing performance for real-time data",
      "Managing offline/online state synchronization",
      "Creating responsive UI for different screen sizes",
    ],
  },
  {
    id: 10,
    title: "Content CRM",
    description:
      "Content management system for managing and distributing, and selling multimedia content. Built with React, TypeScript, and Tailwind CSS, it features a user-friendly interface and responsive design.",
    detailedDescription:
      "A comprehensive content management and distribution platform designed for multimedia content creators and distributors. The system handles content upload, processing, categorization, and sales. Features include user management, payment processing, analytics, and a modern, responsive interface built with React and TypeScript.",
    image: "/ContentCRM.jpg",
    images: ["/ContentCRM.jpg", "/ContentCRM1.jpg", "/ContentCRM2.jpg"],
    period: "08/2024 - Present",
    tags: [
      "React",
      "TypeScript",
      "MinIO",
      "Material UI",
      "Tailwind CSS",
      "Node.js",
    ],
    demoUrl: "#",
    features: [
      "Multimedia content management",
      "User authentication and roles",
      "Payment processing integration",
      "Content analytics and reporting",
      "Responsive admin dashboard",
      "File storage with MinIO",
    ],
    challenges: [
      "Handling large file uploads and processing",
      "Implementing secure payment systems",
      "Creating scalable content delivery",
    ],
  },
  {
    id: 11,
    title: "Portfolio Website",
    description:
      "Personal portfolio website built with Next.js and Tailwind CSS showcasing my skills, experience, and projects with smooth animations and responsive design.",
    detailedDescription:
      "A modern, interactive portfolio website featuring smooth animations and responsive design. The site showcases my professional experience, skills, and projects with an elegant user interface. Built with Next.js, it uses Framer Motion for animations." +
      (CHAT_ENABLED
        ? " It also includes an AI-powered chat assistant, integrated with OpenAI."
        : ""),
    image: "/Portfolio.jpg",
    images: ["/Portfolio.jpg"],
    period: "04/2025 - Present",
    tags: [
      "Next.js",
      "OpenAI",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "shadcn/ui",
      "n8n",
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/BDKX16/portfolio-chat",
    features: [
      "Responsive and modern design",
      ...(CHAT_ENABLED ? ["AI-powered chat assistant"] : []),
      "Smooth animations and transitions",
      "Project showcase with detailed views",
      "Skills visualization",
      "Contact form integration",
    ],
    challenges: [
      "Integrating AI chat functionality",
      "Optimizing animations for performance",
      "Creating engaging user interactions",
    ],
  },
];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [visibleProjects, setVisibleProjects] = useState(5);

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedProject && selectedProject.images) {
      setCurrentImageIndex(
        (prev) => (prev + 1) % selectedProject.images.length
      );
    }
  };

  const prevImage = () => {
    if (selectedProject && selectedProject.images) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedProject.images.length - 1 : prev - 1
      );
    }
  };

  const loadMoreProjects = () => {
    setVisibleProjects((prev) => prev + 3);
  };

  const displayedProjects = projects.slice(0, visibleProjects);
  const hasMoreProjects = visibleProjects < projects.length;

  return (
    <div className="flex flex-col gap-24 max-w-5xl mx-auto">
      {displayedProjects.map((project, index) => (
        <RevealAnimation
          key={project.id}
          width="100%"
          direction={index % 2 === 0 ? "left" : "right"}
          delay={0.1}
        >
          <MouseParallax strength={7}>
            <GlowCard>
              <div
                className={`flex flex-col ${
                  project.featured
                    ? "gap-0"
                    : index % 2 === 0
                    ? "gap-8 md:flex-row"
                    : "gap-8 md:flex-row-reverse"
                } bg-card rounded-xl overflow-hidden cursor-pointer transition-transform hover:scale-[1.02]`}
                onClick={() => openProjectModal(project)}
              >
                <div className={project.featured ? "w-full" : "flex-1"}>
                  <div className="h-full">
                    {project.isVideo ? (
                      <video
                        src={project.image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          console.error("Error loading video:", project.image);
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className={
                          project.featured
                            ? "aspect-[16/10] w-full object-cover object-top"
                            : "h-full w-full object-cover"
                        }
                      />
                    )}
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-center p-8 text-card-foreground">
                  {project.featured && (
                    <Badge className="mb-3 self-start">Featured project</Badge>
                  )}
                  <h3 className="text-2xl font-bold text-primary mb-2">
                    {project.title}
                  </h3>
                  {project.period && (
                    <div className="text-sm text-foreground/70 mb-3">
                      {project.period}
                    </div>
                  )}
                  <p className="text-foreground/80 mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-muted text-secondary hover:bg-muted/80"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4">
                    {project.downloadUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href={project.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </a>
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="mr-2 h-4 w-4" />
                          Code
                        </a>
                      </Button>
                    )}

                    {project.demoUrl && project.demoUrl !== "#" && (
                      <Button
                        size="sm"
                        asChild
                        className="bg-primary hover:bg-primary/90 text-primary-foreground"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Website
                        </a>
                      </Button>
                    )}

                    {project.playStoreUrl && (
                      <Button
                        size="sm"
                        asChild
                        className="bg-accent hover:bg-accent/90 text-primary-foreground"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href={project.playStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <SmartphoneIcon
                            className="mr-2 h-4 w-4"
                            color="white"
                          />
                          Play Store
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </GlowCard>
          </MouseParallax>
        </RevealAnimation>
      ))}

      {/* Load More Button */}
      {hasMoreProjects && (
        <RevealAnimation width="100%" delay={0.1}>
          <div className="flex justify-center mt-8">
            <Button
              onClick={loadMoreProjects}
              className="bg-accent hover:bg-accent/90 text-white px-8 py-6 text-lg rounded-full shadow-lg transition-all hover:scale-105"
            >
              Ver más proyectos
              <ChevronDown className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </RevealAnimation>
      )}

      {/* Project Detail Modal */}
      <Dialog open={!!selectedProject} onOpenChange={closeProjectModal}>
        <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto p-0">
          <DialogHeader className="p-6 pb-0">
            <DialogTitle className="text-3xl font-bold text-primary">
              {selectedProject?.title}
            </DialogTitle>
          </DialogHeader>

          {selectedProject && (
            <div className="space-y-6">
              {/* Large Image Gallery */}
              {selectedProject.images && selectedProject.images.length > 0 && (
                <div className="relative px-6">
                  <div className="w-full h-96 md:h-[500px] bg-white rounded-lg shadow-lg flex items-center justify-center">
                    {selectedProject.images[currentImageIndex]?.endsWith('.mp4') ||
                    selectedProject.images[currentImageIndex]?.endsWith('.webm') ||
                    selectedProject.images[currentImageIndex]?.endsWith('.mov') ? (
                      <video
                        key={selectedProject.images[currentImageIndex]}
                        src={selectedProject.images[currentImageIndex]}
                        controls
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        className="max-w-full max-h-full object-contain"
                        onError={(e) => {
                          console.error("Error loading video in modal:", selectedProject.images[currentImageIndex]);
                        }}
                      />
                    ) : (
                      <img
                        src={
                          selectedProject.images[currentImageIndex] ||
                          "/placeholder.svg"
                        }
                        alt={`${selectedProject.title} - Image ${
                          currentImageIndex + 1
                        }`}
                        className="max-w-full max-h-full object-contain"
                      />
                    )}
                  </div>

                  {selectedProject.captions?.[currentImageIndex] && (
                    <p className="mt-3 text-center text-sm text-foreground/70">
                      {selectedProject.captions[currentImageIndex]}
                    </p>
                  )}

                  {selectedProject.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-8 top-1/2 transform -translate-y-1/2 bg-black/70 text-white p-3 rounded-full hover:bg-black/90 transition-all z-10"
                      >
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 19l-7-7 7-7"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-black/70 text-white p-3 rounded-full hover:bg-black/90 transition-all z-10"
                      >
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </button>

                      {/* Image indicators */}
                      <div className="flex justify-center space-x-3 mt-6">
                        {selectedProject.images.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentImageIndex(index)}
                            className={`w-3 h-3 rounded-full transition-all ${
                              index === currentImageIndex
                                ? "bg-primary scale-125"
                                : "bg-muted hover:bg-muted-foreground"
                            }`}
                          />
                        ))}
                      </div>

                      {/* Image counter */}
                      <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                        {currentImageIndex + 1} /{" "}
                        {selectedProject.images.length}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Compact Project Details */}
              <div className="px-6 pb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-primary mb-1 text-sm">
                        Project Period
                      </h4>
                      <p className="text-foreground/80 text-sm">
                        {selectedProject.period}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-primary mb-2 text-sm">
                        Description
                      </h4>
                      <p className="text-foreground/80 text-sm leading-relaxed">
                        {selectedProject.detailedDescription}
                      </p>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="font-semibold text-primary mb-2 text-sm">
                        Technologies Used
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {selectedProject.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="bg-muted text-secondary text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-4">
                    {/* Features */}
                    {selectedProject.features && (
                      <div>
                        <h4 className="font-semibold text-primary mb-2 text-sm">
                          Key Features
                        </h4>
                        <ul className="list-disc list-inside space-y-1 text-foreground/80 text-sm">
                          {selectedProject.features.map((feature, index) => (
                            <li key={index}>{feature}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Challenges */}
                    {selectedProject.challenges && (
                      <div>
                        <h4 className="font-semibold text-primary mb-2 text-sm">
                          Technical Challenges
                        </h4>
                        <ul className="list-disc list-inside space-y-1 text-foreground/80 text-sm">
                          {selectedProject.challenges.map(
                            (challenge, index) => (
                              <li key={index}>{challenge}</li>
                            )
                          )}
                        </ul>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3 pt-2">
                      {selectedProject.githubUrl && (
                        <Button
                          variant="outline"
                          size="sm"
                          asChild
                          className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                        >
                          <a
                            href={selectedProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Github className="mr-2 h-3 w-3" />
                            View Code
                          </a>
                        </Button>
                      )}

                      {selectedProject.demoUrl &&
                        selectedProject.demoUrl !== "#" && (
                          <Button
                            size="sm"
                            asChild
                            className="bg-primary hover:bg-primary/90 text-primary-foreground"
                          >
                            <a
                              href={selectedProject.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="mr-2 h-3 w-3" />
                              Live Demo
                            </a>
                          </Button>
                        )}

                      {selectedProject.playStoreUrl && (
                        <Button
                          size="sm"
                          asChild
                          className="bg-accent hover:bg-accent/90 text-primary-foreground"
                        >
                          <a
                            href={selectedProject.playStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <SmartphoneIcon
                              className="mr-2 h-3 w-3"
                              color="white"
                            />
                            Download App
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
