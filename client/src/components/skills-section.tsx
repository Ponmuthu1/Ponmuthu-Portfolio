import { Code, Globe, Database, Brain, Smartphone, Wrench } from "lucide-react";
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/use-scroll-animation";

const skillCategories = [
  {
    title: "Languages",
    icon: Code,
    skills: ["Python", "Java", "JavaScript", "C", "C++", "Kotlin", "R"],
    colorClass: "bg-blue-100 text-primary",
  },
  {
    title: "Web Technologies",
    icon: Globe,
    skills: ["React", "Node.js", "Flask", "Express"],
    colorClass: "bg-green-100 text-green-700",
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MySQL", "Oracle", "MongoDB", "SQLite"],
    colorClass: "bg-purple-100 text-purple-700",
  },
  {
    title: "AI/ML",
    icon: Brain,
    skills: ["TensorFlow", "Scikit-learn"],
    colorClass: "bg-orange-100 text-orange-700",
  },
  {
    title: "Mobile",
    icon: Smartphone,
    skills: ["Android", "Kotlin", "Firebase"],
    colorClass: "bg-red-100 text-red-700",
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Git", "Docker", "VS Code", "Postman", "GitHub Actions", "Playwright"],
    colorClass: "bg-gray-100 text-gray-700",
  },
];

export default function SkillsSection() {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation();
  const { containerRef, visibleItems } = useStaggeredAnimation(skillCategories.length, 150);

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-800 ${titleVisible ? 'animate-fade-in' : 'opacity-0-animate'}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Skills</h2>
          <div className="w-24 h-1 bg-accent mx-auto"></div>
        </div>

        <div 
          ref={containerRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            const isVisible = visibleItems.has(index);
            return (
              <div
                key={category.title}
                className={`bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 ${
                  isVisible ? 'animate-slide-up' : 'opacity-0-animate'
                }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-center mb-4">
                  <IconComponent className="w-6 h-6 text-primary mr-3" />
                  <h3 className="text-xl font-semibold text-gray-900">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skill}
                      className={`${category.colorClass} px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105 cursor-default`}
                      style={{ animationDelay: `${(index * 150) + (skillIndex * 50)}ms` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
