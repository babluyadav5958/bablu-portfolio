import { Award, Users, Clock, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import Navigation from '@/components/Navigation';

const skills = [
  { name: 'UI/UX Design', level: 95 },
  { name: 'Figma', level: 98 },
  { name: 'Adobe Creative Suite', level: 90 },
  { name: 'Prototyping', level: 92 },
  { name: 'User Research', level: 88 },
  { name: 'Design Systems', level: 94 }
];

const stats = [
  { icon: Award, label: 'Years Experience', value: '5+' },
  { icon: Users, label: 'Happy Clients', value: '50+' },
  { icon: Clock, label: 'Projects Completed', value: '100+' },
  { icon: Heart, label: 'Coffee Consumed', value: '∞' }
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-28 pb-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              About <span className="text-gradient">Me</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Passionate designer crafting digital experiences that users love 
              and businesses value.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            <div className="animate-slide-in">
              <h2 className="text-3xl font-bold mb-6">My Journey</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  With over 5 years of experience in UI/UX design, I've had the privilege 
                  of working with startups, agencies, and enterprise companies to create 
                  digital products that make a real impact.
                </p>
                <p>
                  My approach combines user-centered design principles with business 
                  objectives to deliver solutions that not only look beautiful but also 
                  drive results. I believe great design is invisible – it just works.
                </p>
                <p>
                  When I'm not designing, you'll find me exploring new design trends, 
                  contributing to design communities, or mentoring aspiring designers. 
                  I'm always excited to take on new challenges and push creative boundaries.
                </p>
              </div>
            </div>

            <div className="animate-scale-in">
              <h2 className="text-3xl font-bold mb-6">Skills & Expertise</h2>
              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress 
                      value={skill.level} 
                      className="h-2"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {stats.map((stat, index) => (
              <Card 
                key={stat.label} 
                className="text-center hover-lift animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8">
                  <stat.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <div className="text-3xl font-bold text-gradient mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            ))}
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