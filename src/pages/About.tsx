import { Award, Users, Clock, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import NavigationHeader from '@/components/NavigationHeader';

const DevSkills = [
  { name: 'HTML5' },
  { name: 'CSS3' },
  { name: 'Bootstrap -3,4,5' },
  { name: 'Tailwind CSS' },
  { name: 'SCSS' },
  { name: 'jQuery' },
  { name: 'Javascript' },
  { name: 'Ant Design - Vue, React' },
  { name: 'Git/Github' },
  { name: 'Responsive Web Design' },
  { name: 'Wordpress' },
  { name: 'Quasar Framework (Web & Mobile App Design )' },
  { name: 'Vue, React - UI Design' },
  { name: 'SEO' }
];


const DesignSkills = [
  { name: 'Figma'},
  { name: 'Adobe XD' },
  { name: 'Photoshop' },
  { name: 'CorelDraw'},
  { name: 'Illustrator' },
];



const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <section className="pt-28 pb-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              About <span className="text-gradient">Me</span>
            </h1>
            <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Passionate designer crafting digital experiences that users love 
              and businesses value.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            <div className="animate-slide-in">
              <h2 className="text-3xl font-bold mb-6">My Journey</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed text-justify">
                <p>
                   Highly skilled Web & UI/UX Designer with 8+ year of experience in creating visually appealing and user
friendly websites. Seeking a challenging position to utilize my expertise in Front-end Web
 Designer, UI/UX design, WordPress development and project management to deliver
 outstanding web solutions. 
                </p>
                <p>                  
Over the years, I have amassed a portfolio of successful web design projects spanning diverse
 industries, including e-commerce, finance, healthcare, and technology etc.
                </p>
              </div>
            </div>

            <div className="animate-scale-in">
              <h2 className="text-3xl font-bold mb-6">Web Development Skills</h2>
              <div className="space-y-2">
                {DevSkills.map((skill, index) => (
                  <div key={skill.name} className="inline-block gap-2">
                      <span className="font-medium bg-gray-200 px-3 py-1 rounded mr-2 inline-block">{skill.name}</span>
                  </div>
                ))}
              </div>
              <h2 className="text-3xl font-bold mb-6 mt-6">  Design Skills</h2>
              <div className="space-y-2">
                {DesignSkills.map((skill, index) => (
                  <div key={skill.name} className="inline-block gap-2">
                      <span className="font-medium bg-gray-200 px-3 py-1 rounded mr-2 inline-block">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Philosophy */}
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <h2 className="text-3xl font-bold mb-8">Design Philosophy</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <div className="w-16 h-16 gradient-primary rounded-full mx-auto flex items-center justify-center text-primary-foreground font-bold text-2xl">
                  1
                </div>
                <h3 className="text-xl font-semibold">User First</h3>
                <p className="text-muted-foreground">
                  Every design decision starts with understanding user needs and behaviors.
                </p>
              </div>
              <div className="space-y-4">
                <div className="w-16 h-16 gradient-accent rounded-full mx-auto flex items-center justify-center text-accent-foreground font-bold text-2xl">
                  2
                </div>
                <h3 className="text-xl font-semibold">Simplicity</h3>
                <p className="text-muted-foreground">
                  Complex problems deserve simple, elegant solutions that anyone can use.
                </p>
              </div>
              <div className="space-y-4">
                <div className="w-16 h-16 gradient-primary rounded-full mx-auto flex items-center justify-center text-primary-foreground font-bold text-2xl">
                  3
                </div>
                <h3 className="text-xl font-semibold">Innovation</h3>
                <p className="text-muted-foreground">
                  Pushing boundaries while maintaining usability and accessibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;