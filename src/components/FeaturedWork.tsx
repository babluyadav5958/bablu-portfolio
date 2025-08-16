import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import projectMobile from '@/assets/project-mobile.jpg';
import projectDashboard from '@/assets/project-dashboard.jpg';
import projectEcommerce from '@/assets/project-ecommerce.jpg';

const projects = [
  {
    id: 1,
    title: 'FinanceFlow Mobile App',
    category: 'Mobile App Design',
    description: 'A comprehensive financial management app with intuitive UI and seamless user experience.',
    image: projectMobile,
    year: '2024'
  },
  {
    id: 2,
    title: 'Analytics Dashboard',
    category: 'Web Application',
    description: 'Data visualization platform with complex information architecture and clean interface.',
    image: projectDashboard,
    year: '2024'
  },
  {
    id: 3,
    title: 'E-commerce Platform',
    category: 'E-commerce Design',
    description: 'Modern shopping experience with focus on conversion optimization and user engagement.',
    image: projectEcommerce,
    year: '2023'
  }
];

const FeaturedWork = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A selection of my recent work showcasing innovative design solutions 
            and exceptional user experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className="group hover-lift border-0 shadow-elegant overflow-hidden"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Link
                    to={`/project/${project.id}`}
                    className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover-scale"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {project.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center animate-fade-in">
          <Link to="/portfolio">
            <Button size="lg" variant="outline" className="group">
              View All Projects
              <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;