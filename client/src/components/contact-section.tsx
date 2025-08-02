import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export default function ContactSection() {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation();
  const { elementRef: contentRef, isVisible: contentVisible } = useScrollAnimation({ threshold: 0.3 });
  const { elementRef: buttonsRef, isVisible: buttonsVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <section id="contact" className="py-20 bg-primary text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div 
            ref={titleRef as React.RefObject<HTMLDivElement>}
            className={`transition-all duration-800 ${titleVisible ? 'animate-fade-in' : 'opacity-0-animate'}`}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Let's Connect</h2>
          </div>
          <div 
            ref={contentRef as React.RefObject<HTMLDivElement>}
            className={`transition-all duration-1000 delay-300 ${contentVisible ? 'animate-slide-up' : 'opacity-0-animate'}`}
          >
            <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
              Interested in collaborating on innovative projects or discussing opportunities in full-stack development and AI?
            </p>
          </div>
          
          <div 
            ref={buttonsRef as React.RefObject<HTMLDivElement>}
            className={`flex flex-col sm:flex-row justify-center items-center space-y-6 sm:space-y-0 sm:space-x-8 transition-all duration-1000 delay-600 ${buttonsVisible ? 'animate-bounce-in' : 'scale-initial'}`}
          >
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-primary transition-all duration-200 transform hover:scale-105 backdrop-blur-sm"
            >
              <a href="mailto:24mx222@psgtech.ac.in" className="inline-flex items-center text-white hover:text-primary">
                <Mail className="w-5 h-5 mr-3" />
                Send Email
              </a>
            </Button>
            
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-primary transition-all duration-200 transform hover:scale-105 backdrop-blur-sm"
            >
              <a
                href="https://linkedin.com/in/ponmuthu-senthilkumar-338376169/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-white hover:text-primary"
              >
                <Linkedin className="w-5 h-5 mr-3" />
                LinkedIn Profile
              </a>
            </Button>
            
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-primary transition-all duration-200 transform hover:scale-105 backdrop-blur-sm"
            >
              <a
                href="https://github.com/Ponmuthu1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-white hover:text-primary"
              >
                <Github className="w-5 h-5 mr-3" />
                GitHub Profile
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
