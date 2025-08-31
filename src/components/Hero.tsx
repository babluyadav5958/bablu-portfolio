import { ArrowRight, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-image.jpg';
import resumeDownload from '@/assets/Bablu-Yadav-Resume.pdf';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center pt-20 gradient-subtle">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h1 className="text-2xl md:text-5xl font-bold mb-6 leading-tight">
              Web & UI/UX Designer
              <span className="text-gradient block text-5xl md:text-7xl">Bablu Yadav</span>
            </h1>
            <p className="text-base md:text-xl text-muted-foreground mb-8 leading-relaxed text-justify">
               Highly skilled Web & UI/UX Designer with 8+ year of experience in creating visually appealing and user
friendly websites. Seeking a challenging position to utilize my expertise in Front-end Web
 Designer, UI/UX design, WordPress development and project management to deliver
 outstanding web solutions.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/portfolio">
              <Button size="lg" className="group">
                View My Work
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
              <a href={resumeDownload} download>
              <Button variant="outline" size="lg" className="group">
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
              </a>
            </div>
          </div>
          
          <div className="animate-scale-in">
            <div className="relative">
              <img
                src={heroImage}
                alt="UI/UX Designer Workspace"
                className="rounded-2xl shadow-elegant hover-lift w-full"
              />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 gradient-accent rounded-full opacity-20 animate-glow"></div>
              <div className="absolute -top-6 -left-6 w-16 h-16 gradient-primary rounded-full opacity-30 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;