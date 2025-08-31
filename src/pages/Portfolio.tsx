import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Filter } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import NavigationHeader from '@/components/NavigationHeader';
import drEarthAppMain from '@/assets/mobile/dr-earth-main-thumb.png';
import projectDashboard from '@/assets/project-dashboard.jpg';
import projectEcommerce from '@/assets/project-ecommerce.jpg';
import gtCRMWebApp from '@/assets/saas/gt-crm-main-thumb.jpg';
import talkCenterMain from '@/assets/saas/talk-center-main-thumb.jpg';
import dmsMain from '@/assets/saas/dms-main-thumb.jpg';
import workMetricMain from '@/assets/saas/workmetric-main.jpg';
import yamsMain from '@/assets/saas/yams-main-thumb.jpg';
import gtClientMain from '@/assets/saas/gtclient-main-thumb.jpg';
import omgWoogMain from '@/assets/saas/omg-woof-main-thumb.jpg';
import websiteMain from '@/assets/website/web-main-thumb.jpg';

import gtCrmAppMain from '@/assets/mobile/gt-crm-main-thumb.jpg';
import vwHealthAppMain from '@/assets/mobile/vw-health-main-thumb.jpg';

const projects = [
  {
    id: 1,
    title: 'Dr Earth Mobile App',
    category: 'Mobile App',
    description: 'A comprehensive financial management app with intuitive UI and seamless user experience.',
    image: drEarthAppMain,
    // tags: ['Mobile', 'Fintech', 'iOS', 'Android']
  },
  {
    id: 2,
    title: 'Grant Thornton CRM',
    category: 'Web Application',
    description: 'Data visualization platform with complex information architecture and clean interface.',
    image: gtCRMWebApp,
    // tags: ['Web', 'Dashboard', 'Analytics', 'SaaS']
  },
  {
    id: 3,
    title: 'Talk Center Pro',
    category: 'Web Application',
    description: 'Modern shopping experience with focus on conversion optimization and user engagement.',
    image: talkCenterMain,
    // tags: ['E-commerce', 'Web', 'Retail', 'UX']
  },
  {
    id: 4,
    title: 'Grant Thornton (DMS)',
    category: 'Web Application',
    description: 'Patient management system focusing on accessibility and healthcare professional workflows.',
    image: dmsMain,
    // tags: ['Healthcare', 'Web', 'Accessibility', 'Enterprise']
  },
  {
    id: 5,
    title: 'Workmetric',
    category: 'Web Application',
    description: 'Local food delivery platform with real-time tracking and seamless ordering experience.',
    image: workMetricMain,
    // tags: ['Mobile', 'Food', 'Delivery', 'Real-time']
  },
  {
    id: 6,
    title: 'Yoboho Asset Management System',
    category: 'Web Application',
    description: 'Portfolio website for creative agency showcasing their work with interactive elements.',
    image: yamsMain,
    // tags: ['Website', 'Portfolio', 'Creative', 'Interactive']
  },
  {
    id: 7,
    title: 'Grant Thornton Client',
    category: 'Web Application',
    description: 'Portfolio website for creative agency showcasing their work with interactive elements.',
    image: gtClientMain,
    // tags: ['Website', 'Portfolio', 'Creative', 'Interactive']
  },
  {
    id: 8,
    title: 'Grant Thornton CRM Mobile App',
    category: 'Mobile App',
    description: 'A comprehensive financial management app with intuitive UI and seamless user experience.',
    image: gtCrmAppMain,
    // tags: ['Mobile', 'Fintech', 'iOS', 'Android']
  },
  {
    id: 9,
    title: 'VW Health Mobile App',
    category: 'Mobile App',
    description: 'A comprehensive financial management app with intuitive UI and seamless user experience.',
    image: vwHealthAppMain,
    // tags: ['Mobile', 'Fintech', 'iOS', 'Android']
  },
  {
    id: 10,
    title: 'OMG Woof',
    category: 'Web Application',
    description: 'A comprehensive financial management app with intuitive UI and seamless user experience.',
    image: omgWoogMain,
    // tags: ['Mobile', 'Fintech', 'iOS', 'Android']
  },
  {
    id: 11,
    title: 'Website',
    category: 'Website',
    description: 'A comprehensive financial management app with intuitive UI and seamless user experience.',
    image: websiteMain,
    // tags: ['Mobile', 'Fintech', 'iOS', 'Android']
  },
];

const categories = ['All', 'Mobile App', 'Web Application', 'Website'];

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <section className="pt-28 pb-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              My <span className="text-gradient">Portfolio</span>
            </h1>
            <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto">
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
                    <Link
                      to={`/project/${project.id}`}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-70 object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span
                      className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover-scale"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                    </Link>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                      <span>{project.category}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                      <Link
                      to={`/project/${project.id}`}>{project.title}</Link>
                    </h3>
                    {/* <p className="text-muted-foreground mb-4">
                      {project.description}
                    </p> */}
                    {/* <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div> */}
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