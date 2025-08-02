import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, ArrowDown } from "lucide-react";
import profileImage from "@assets/1753198704671_1754165790038.jpg";
import { useEffect, useState } from "react";

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);
  
  useEffect(() => {
    setIsLoaded(true);
  }, []);
  
  const scrollToAbout = () => {
    const element = document.querySelector("#about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="bg-gradient-to-br from-primary to-secondary text-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          {/* Profile Image */}
          <div className={`flex-shrink-0 transition-all duration-1000 ${isLoaded ? 'animate-scale-in' : 'scale-initial'}`}>
            <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl bg-gradient-to-br from-blue-400 to-blue-600 hover:scale-105 transition-transform duration-300">
              <img
                src={profileImage}
                alt="Ponmuthu S"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ 
                  objectPosition: 'center 35%',
                  transform: 'scale(1.1)'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
            </div>
          </div>
          
          {/* Content */}
          <div className="flex-1 text-center md:text-left">
            <h1 className={`text-4xl md:text-6xl font-bold mb-6 transition-all duration-1000 delay-200 ${isLoaded ? 'animate-slide-in-right' : 'slide-right-initial'}`}>
              Ponmuthu S
            </h1>
            <p className={`text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl transition-all duration-1000 delay-400 ${isLoaded ? 'animate-slide-in-right' : 'slide-right-initial'}`}>
              Postgraduate Student & Full-Stack Developer
            </p>
            <p className={`text-lg mb-10 text-blue-100 max-w-4xl transition-all duration-1000 delay-600 ${isLoaded ? 'animate-slide-in-right' : 'slide-right-initial'}`}>
              Engineering scalable, secure web and mobile applications with expertise in modern frameworks and cloud technologies
            </p>
            
            {/* Contact Info */}
            <div className={`flex flex-col sm:flex-row justify-center md:justify-start items-center space-y-4 sm:space-y-0 sm:space-x-8 mb-8 transition-all duration-1000 delay-800 ${isLoaded ? 'animate-fade-in' : 'opacity-0-animate'}`}>
              <a
                href="mailto:24mx222@psgtech.ac.in"
                className="flex items-center text-blue-100 hover:text-white transition-all duration-200 hover:scale-105"
              >
                <Mail className="w-4 h-4 mr-2" />
                24mx222@psgtech.ac.in
              </a>
              <a
                href="https://github.com/Ponmuthu1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-blue-100 hover:text-white transition-all duration-200 hover:scale-105"
              >
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/ponmuthu-senthilkumar-338376169/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-blue-100 hover:text-white transition-all duration-200 hover:scale-105"
              >
                <Linkedin className="w-4 h-4 mr-2" />
                LinkedIn
              </a>
            </div>

            <div className={`transition-all duration-1000 delay-1000 ${isLoaded ? 'animate-bounce-in' : 'scale-initial'}`}>
              <Button
                onClick={scrollToAbout}
                className="inline-flex items-center bg-white text-primary hover:bg-gray-100 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
                size="lg"
              >
                Learn More
                <ArrowDown className="w-4 h-4 ml-2 animate-bounce" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
