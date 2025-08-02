import { Badge } from "@/components/ui/badge";
import { Container, Brain, Atom, Award } from "lucide-react";
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/use-scroll-animation";

const certificates = [
  {
    title: "Docker Foundations Professional Certificate",
    issuer: "LinkedIn Learning",
    description: "Applied Docker in 3+ personal projects to containerize backend systems, demonstrating practical expertise in containerization and deployment.",
    icon: Container,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    title: "Career Essentials in Generative AI",
    issuer: "Microsoft and LinkedIn",
    description: "Gained practical exposure to prompt engineering and responsible AI development, understanding the fundamentals of generative AI technologies.",
    icon: Brain,
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
  },
];

const quantumProgram = {
  title: "Womanium Global Quantum Program Scholar",
  issuer: "Womanium Foundation, Washington, D.C.",
  date: "July 2023",
  description: "Awarded full scholarship by Womanium Foundation for exceptional academic merit and potential in quantum computing research.",
  algorithms: ["Shor's Algorithm", "Grover's Algorithm", "Quantum Key Distribution (QKD)", "Optimization Problems"],
  experience: ["Hands-on with Qiskit and Cirq", "Superconducting qubit systems", "Silicon-based qubit systems", "Quantum circuit design"],
};

export default function CertificatesSection() {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation();
  const { containerRef, visibleItems } = useStaggeredAnimation(certificates.length + 1, 300);

  return (
    <section id="certificates" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-800 ${titleVisible ? 'animate-fade-in' : 'opacity-0-animate'}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Certificates & Achievements</h2>
          <div className="w-24 h-1 bg-accent mx-auto"></div>
        </div>

        <div 
          ref={containerRef as React.RefObject<HTMLDivElement>}
          className="space-y-8"
        >
          {/* Regular Certificates */}
          {certificates.map((cert, index) => {
            const IconComponent = cert.icon;
            const isVisible = visibleItems.has(index);
            return (
              <div
                key={cert.title}
                className={`bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-500 transform hover:-translate-y-1 ${
                  isVisible ? 'animate-slide-in-left' : 'slide-left-initial'
                }`}
                style={{ animationDelay: `${index * 300}ms` }}
              >
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className={`w-16 h-16 ${cert.iconBg} rounded-xl flex items-center justify-center`}>
                      <IconComponent className={`w-6 h-6 ${cert.iconColor}`} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{cert.title}</h3>
                    <p className="text-muted-foreground mb-2">{cert.issuer}</p>
                    <p className="text-gray-700 leading-relaxed">{cert.description}</p>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Quantum Program - Special Highlight */}
          <div 
            className={`bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-500 transform hover:-translate-y-1 border-l-4 border-accent ${
              visibleItems.has(certificates.length) ? 'animate-slide-in-right' : 'slide-right-initial'
            }`}
            style={{ animationDelay: `${certificates.length * 300}ms` }}
          >
            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Atom className="w-6 h-6 text-purple-600" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{quantumProgram.title}</h3>
                <p className="text-muted-foreground mb-2">{quantumProgram.issuer} • {quantumProgram.date}</p>
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 mb-4">
                  <div className="flex items-center">
                    <Award className="w-5 h-5 text-accent mr-2" />
                    <p className="text-accent font-semibold">Full Scholarship Recipient</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">{quantumProgram.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Quantum Algorithms</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      {quantumProgram.algorithms.map((algorithm) => (
                        <li key={algorithm}>• {algorithm}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Practical Experience</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      {quantumProgram.experience.map((exp) => (
                        <li key={exp}>• {exp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
