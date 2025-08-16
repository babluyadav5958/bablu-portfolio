import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Calendar, User, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Navigation from '@/components/Navigation';
import projectMobile from '@/assets/project-mobile.jpg';
import projectDashboard from '@/assets/project-dashboard.jpg';
import projectEcommerce from '@/assets/project-ecommerce.jpg';

const projectData = {
  1: {
    title: 'FinanceFlow Mobile App',
    category: 'Mobile App Design',
    year: '2024',
    client: 'FinanceFlow Inc.',
    duration: '3 months',
    role: 'Lead UI/UX Designer',
    image: projectMobile,
    overview: 'FinanceFlow is a comprehensive financial management application designed to help users track expenses, manage budgets, and achieve their financial goals. The challenge was to create an intuitive interface that makes complex financial data accessible and actionable.',
    challenge: 'The main challenge was simplifying complex financial information while maintaining functionality. Users needed to quickly understand their financial status without being overwhelmed by data.',
    solution: 'I developed a clean, card-based design system with smart data visualization. The interface uses progressive disclosure to show relevant information at the right time, with customizable dashboards for different user types.',
    results: [
      '40% increase in user engagement',
      '25% improvement in task completion',
      '4.8/5 app store rating',
      '50k+ downloads in first month'
    ],
    tags: ['Mobile', 'Fintech', 'iOS', 'Android', 'User Research', 'Prototyping'],
    nextProject: 2
  },
  2: {
    title: 'Analytics Dashboard',
    category: 'Web Application',
    year: '2024',
    client: 'DataViz Corp',
    duration: '4 months',
    role: 'Senior UX Designer',
    image: projectDashboard,
    overview: 'A comprehensive analytics platform that helps businesses make data-driven decisions. The dashboard needed to present complex analytics in an intuitive, visually appealing way.',
    challenge: 'Creating a dashboard that could handle vast amounts of data while remaining user-friendly. Different user roles needed different views and capabilities.',
    solution: 'I designed a modular dashboard system with customizable widgets, advanced filtering, and role-based access. The design prioritizes data clarity with subtle animations and interactive elements.',
    results: [
      '60% faster data analysis',
      '35% increase in user adoption',
      '90% user satisfaction score',
      'Reduced training time by 50%'
    ],
    tags: ['Web', 'Dashboard', 'Analytics', 'SaaS', 'Data Visualization'],
    nextProject: 3
  },
  3: {
    title: 'E-commerce Platform',
    category: 'E-commerce Design',
    year: '2023',
    client: 'ShopSmart',
    duration: '6 months',
    role: 'UI/UX Design Lead',
    image: projectEcommerce,
    overview: 'A modern e-commerce platform designed to provide seamless shopping experiences across all devices. Focus on conversion optimization and user engagement.',
    challenge: 'Creating a shopping experience that converts visitors to customers while building brand loyalty. The platform needed to handle thousands of products efficiently.',
    solution: 'I developed a conversion-focused design with smart product recommendations, streamlined checkout process, and personalized user experiences. The design system ensures consistency across all touchpoints.',
    results: [
      '45% increase in conversion rate',
      '30% reduction in cart abandonment',
      '200% growth in mobile sales',
      '85% customer satisfaction'
    ],
    tags: ['E-commerce', 'Web', 'Retail', 'UX', 'Conversion Optimization'],
    nextProject: 1
  }
};

const ProjectDetail = () => {
  const { id } = useParams();
  const projectId = id ? parseInt(id, 10) : null;
  const project = projectId && projectData[projectId as keyof typeof projectData] ? projectData[projectId as keyof typeof projectData] : null;

  if (!project || !projectId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link to="/portfolio">
            <Button>Back to Portfolio</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-28 pb-20">
        <div className="container mx-auto px-6">
          {/* Back Button */}
          <div className="mb-8 animate-fade-in">
            <Link to="/portfolio">
              <Button variant="outline" className="group">
                <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                Back to Portfolio
              </Button>
            </Link>
          </div>

          {/* Project Header */}
          <div className="mb-16 animate-fade-in">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-4">{project.category}</Badge>
                <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                  {project.title}
                </h1>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  {project.overview}
                </p>
                <Button size="lg" className="group">
                  View Live Project
                  <ExternalLink className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
              <div className="animate-scale-in">
                <img
                  src={project.image}
                  alt={project.title}
                  className="rounded-2xl shadow-elegant w-full hover-lift"
                />
              </div>
            </div>
          </div>

          {/* Project Details */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              { icon: Calendar, label: 'Year', value: project.year },
              { icon: User, label: 'Client', value: project.client },
              { icon: Calendar, label: 'Duration', value: project.duration },
              { icon: Tag, label: 'Role', value: project.role }
            ].map((detail, index) => (
              <Card key={detail.label} className="hover-lift animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6 text-center">
                  <detail.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                  <p className="text-sm text-muted-foreground mb-1">{detail.label}</p>
                  <p className="font-semibold">{detail.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Content Sections */}
          <div className="grid lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-12">
              {/* Challenge */}
              <div className="animate-fade-in">
                <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              {/* Solution */}
              <div className="animate-fade-in">
                <h2 className="text-3xl font-bold mb-6">The Solution</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {project.solution}
                </p>
              </div>

              {/* Results */}
              <div className="animate-fade-in">
                <h2 className="text-3xl font-bold mb-6">Results</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {project.results.map((result, index) => (
                    <Card key={index} className="hover-lift">
                      <CardContent className="p-6">
                        <p className="font-semibold text-primary">{result}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Tags */}
              <Card className="animate-scale-in">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Technologies & Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Next Project */}
              <Card className="animate-scale-in">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Next Project</h3>
                  <Link to={`/project/${project.nextProject}`}>
                    <Button variant="outline" className="w-full group">
                      View Next Project
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;