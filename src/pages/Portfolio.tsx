import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Filter } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import projectMobile from '@/assets/project-mobile.jpg';
import projectDashboard from '@/assets/project-dashboard.jpg';
import projectEcommerce from '@/assets/project-ecommerce.jpg';

const projects = [
  {
    id: 1,
    title: 'FinanceFlow Mobile App',
    category: 'Mobile App',
    description: 'A comprehensive financial management app with intuitive UI and seamless user experience.',
    image: projectMobile,
    year: '2024',
    tags: ['Mobile', 'Fintech', 'iOS', 'Android']
  },
  {
    id: 2,
    title: 'Analytics Dashboard',
    category: 'Web Application',
    description: 'Data visualization platform with complex information architecture and clean interface.',
    image: projectDashboard,
    year: '2024',
    tags: ['Web', 'Dashboard', 'Analytics', 'SaaS']
  },
  {
    id: 3,
    title: 'E-commerce Platform',
    category: 'E-commerce',
    description: 'Modern shopping experience with focus on conversion optimization and user engagement.',
    image: projectEcommerce,
    year: '2023',
    tags: ['E-commerce', 'Web', 'Retail', 'UX']
  },
  {
    id: 4,
    title: 'Healthcare Management System',
    category: 'Healthcare',
    description: 'Patient management system focusing on accessibility and healthcare professional workflows.',
    image: projectDashboard,
    year: '2023',
    tags: ['Healthcare', 'Web', 'Accessibility', 'Enterprise']
  },
  {
    id: 5,
    title: 'Food Delivery App',
    category: 'Mobile App',
    description: 'Local food delivery platform with real-time tracking and seamless ordering experience.',
    image: projectMobile,
    year: '2023',
    tags: ['Mobile', 'Food', 'Delivery', 'Real-time']
  },
  {
    id: 6,
    title: 'Creative Agency Website',
    category: 'Website',
    description: 'Portfolio website for creative agency showcasing their work with interactive elements.',
    image: projectEcommerce,
    year: '2022',
    tags: ['Website', 'Portfolio', 'Creative', 'Interactive']
  }
];

const categories = ['All', 'Mobile App', 'Web Application', 'E-commerce', 'Healthcare', 'Website'];

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-28 pb-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              My <span className="text-gradient">Portfolio</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive collection of my design work spanning mobile apps, 
              web applications, and digital experiences.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-scale-in">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="transition-all duration-300"
              >
                <Filter className="mr-2 h-4 w-4" />
                {category}
              </Button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card 
                key={project.id} 
                className="group hover-lift border-0 shadow-elegant overflow-hidden animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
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
                    <p className="text-muted-foreground mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;