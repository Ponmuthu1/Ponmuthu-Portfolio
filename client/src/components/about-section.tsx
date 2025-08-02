import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export default function AboutSection() {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation();
  const { elementRef: contentRef, isVisible: contentVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-800 ${titleVisible ? 'animate-fade-in' : 'opacity-0-animate'}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-accent mx-auto"></div>
        </div>
        
        <div 
          ref={contentRef as React.RefObject<HTMLDivElement>}
          className={`max-w-4xl mx-auto transition-all duration-1000 ${contentVisible ? 'animate-slide-up' : 'opacity-0-animate'}`}
        >
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
            <p className="text-lg leading-relaxed text-gray-700">
              Postgraduate student with hands-on experience engineering scalable, secure web and mobile applications. 
              Proficient in Python, Java, JavaScript, R, and Firebase, with applied knowledge in full-stack systems 
              and machine learning workflows. Focused on building robust, real-world software solutions using modern 
              frameworks and cloud technologies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
