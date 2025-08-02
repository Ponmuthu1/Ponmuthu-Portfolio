import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink, Users, Car, Sword, BarChart3, Globe, Mic, Sun, Flag } from "lucide-react";
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/use-scroll-animation";

const mainProjects = [
  {
    title: "Prep-Connect",
    subtitle: "MERN Social Media & Q&A Platform with AI",
    description: "Community-driven social media platform for placement preparation with real-time chats, Q&A repository, and AI-powered answers using NVIDIA NIM LLM integration.",
    technologies: ["React", "Node.js", "MongoDB", "NVIDIA NIM", "LLM"],
    techColors: ["bg-blue-100 text-blue-800", "bg-green-100 text-green-800", "bg-purple-100 text-purple-800", "bg-emerald-100 text-emerald-800", "bg-indigo-100 text-indigo-800"],
    githubUrl: "https://github.com/Ponmuthu1/Prep-Connect",
    icon: Users,
  },
  {
    title: "Smart-Parking",
    subtitle: "Android Parking Solution",
    description: "Android app for finding and booking parking spots with Google Maps integration, Firebase Firestore, and Razorpay payments with real-time GPS tracking.",
    technologies: ["Android", "Kotlin", "Firebase", "Razorpay"],
    techColors: ["bg-red-100 text-red-800", "bg-orange-100 text-orange-800", "bg-yellow-100 text-yellow-800", "bg-blue-100 text-blue-800"],
    githubUrl: "https://github.com/Ponmuthu1/Smart-Parking",
    icon: Car,
  },
  {
    title: "Chess",
    subtitle: "Game Development",
    description: "A standalone chess game implementation with AI opponent and multiplayer features. Focused on game logic and UI/UX design for seamless gameplay.",
    technologies: ["Game Logic", "AI"],
    techColors: ["bg-gray-100 text-gray-800", "bg-indigo-100 text-indigo-800"],
    githubUrl: "https://github.com/Ponmuthu1/Chess",
    icon: Sword,
  },
  {
    title: "Online Chess",
    subtitle: "Multiplayer Platform",
    description: "An online multiplayer chess platform supporting live matches over the network, including real-time move synchronization and chat.",
    technologies: ["WebSocket", "Real-time"],
    techColors: ["bg-blue-100 text-blue-800", "bg-green-100 text-green-800"],
    githubUrl: "https://github.com/Ponmuthu1/Online_chess",
    icon: Sword,
  },
  {
    title: "CRM System",
    subtitle: "Business Management",
    description: "A simple Customer Relationship Management system supporting lead, customer, and order management. Built to help small businesses streamline operations.",
    technologies: ["Management", "Business"],
    techColors: ["bg-purple-100 text-purple-800", "bg-pink-100 text-pink-800"],
    githubUrl: "https://github.com/Ponmuthu1/CRM",
    icon: BarChart3,
  },
  {
    title: "3-Body Problem",
    subtitle: "Physics Simulation",
    description: "A physics simulation visualizing the 3-body problem — modeling gravitational interactions between Earth and two suns.",
    technologies: ["Physics", "Simulation"],
    techColors: ["bg-indigo-100 text-indigo-800", "bg-teal-100 text-teal-800"],
    githubUrl: "https://github.com/Ponmuthu1/3-body",
    demoUrl: "https://ponmuthu1.github.io/3-body/",
    icon: Globe,
  },
];

const iotProjects = [
  {
    title: "ESP32 Voice Assistant",
    description: "Custom wake-word-enabled assistant running offline tasks like temperature/humidity sensing, AC control, and time queries. Automatically switches to server-based AI processing.",
    technologies: ["ESP32", "IoT", "AI"],
    techColors: ["bg-blue-100 text-blue-800", "bg-green-100 text-green-800", "bg-purple-100 text-purple-800"],
    bgGradient: "bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100",
    icon: Mic,
    iconColor: "text-blue-600",
  },
  {
    title: "Solar Energy Prediction",
    description: "IoT device that captures real-time environmental data and predicts solar energy output using regression/ML modeling for smart grid planning.",
    technologies: ["ESP32", "ML", "Energy"],
    techColors: ["bg-yellow-100 text-yellow-800", "bg-orange-100 text-orange-800", "bg-green-100 text-green-800"],
    bgGradient: "bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-100",
    icon: Sun,
    iconColor: "text-yellow-600",
  },
  {
    title: "F1 Race Prediction",
    description: "Developed a prediction pipeline using historical race statistics to forecast Formula-1 results with optimized API usage and database caching.",
    technologies: ["Python", "ML", "Prediction"],
    techColors: ["bg-red-100 text-red-800", "bg-pink-100 text-pink-800", "bg-blue-100 text-blue-800"],
    bgGradient: "bg-gradient-to-br from-red-50 to-pink-50 border-red-100",
    icon: Flag,
    iconColor: "text-red-600",
  },
];

export default function ProjectsSection() {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation();
  const { containerRef: mainProjectsRef, visibleItems: mainVisibleItems } = useStaggeredAnimation(mainProjects.length, 200);
  const { elementRef: iotTitleRef, isVisible: iotTitleVisible } = useScrollAnimation();
  const { containerRef: iotProjectsRef, visibleItems: iotVisibleItems } = useStaggeredAnimation(iotProjects.length, 150);

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-800 ${titleVisible ? 'animate-fade-in' : 'opacity-0-animate'}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Projects</h2>
          <div className="w-24 h-1 bg-accent mx-auto"></div>
        </div>

        <div 
          ref={mainProjectsRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          {mainProjects.map((project, index) => {
            const IconComponent = project.icon;
            const isVisible = mainVisibleItems.has(index);
            return (
              <div
                key={project.title}
                className={`group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-6 hover:scale-110 border border-gray-100 hover:border-accent/50 cursor-pointer relative before:absolute before:inset-0 before:bg-gradient-to-r before:from-accent/5 before:to-orange-500/5 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500 project-glow ${
                  isVisible ? 'animate-slide-up' : 'opacity-0-animate'
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-accent/10 to-transparent rounded-bl-full"></div>
                  <div className="flex items-center mb-4 relative z-10">
                    <div className="p-2 bg-accent/10 rounded-lg mr-3 group-hover:bg-accent/20 transition-colors duration-300">
                      <IconComponent className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-accent transition-colors duration-300">{project.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4 text-sm">{project.subtitle}</p>
                  <p className="text-gray-700 mb-6 leading-relaxed text-sm">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, index) => (
                      <Badge
                        key={tech}
                        className={`${project.techColors[index]} text-xs`}
                        variant="secondary"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex space-x-4">
                    <Button variant="outline" size="sm" asChild className="group-hover:border-accent group-hover:text-accent transition-all duration-300 hover:scale-105">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center"
                      >
                        <Github className="w-4 h-4 mr-2" />
                        GitHub
                      </a>
                    </Button>
                    {project.demoUrl && (
                      <Button variant="outline" size="sm" asChild className="group-hover:border-accent group-hover:text-accent transition-all duration-300 hover:scale-105">
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* IoT & AI Projects */}
        <div className="mt-12">
          <div 
            ref={iotTitleRef as React.RefObject<HTMLDivElement>}
            className={`text-center mb-8 transition-all duration-800 ${iotTitleVisible ? 'animate-fade-in' : 'opacity-0-animate'}`}
          >
            <h3 className="text-2xl font-bold text-gray-900">IoT & AI Projects</h3>
          </div>
          <div 
            ref={iotProjectsRef as React.RefObject<HTMLDivElement>}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {iotProjects.map((project, index) => {
              const IconComponent = project.icon;
              const isVisible = iotVisibleItems.has(index);
              return (
                <div
                  key={project.title}
                  className={`group ${project.bgGradient} rounded-xl p-8 border hover:shadow-xl transition-all duration-500 transform hover:-translate-y-4 hover:scale-110 cursor-pointer ${
                    isVisible ? 'animate-slide-up' : 'opacity-0-animate'
                  }`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="flex items-center mb-4 relative">
                    <div className="p-2 bg-white/20 rounded-lg mr-3 group-hover:bg-white/40 transition-all duration-300 backdrop-blur-sm">
                      <IconComponent className={`w-6 h-6 ${project.iconColor} group-hover:scale-110 transition-transform duration-300`} />
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 group-hover:text-gray-800 transition-colors duration-300">{project.title}</h4>
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed text-sm">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech, index) => (
                      <Badge
                        key={tech}
                        className={`${project.techColors[index]} text-xs`}
                        variant="secondary"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
