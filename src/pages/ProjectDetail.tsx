import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import FsLightbox from "fslightbox-react";
import NavigationHeader from '@/components/NavigationHeader';
import projectMobile from '@/assets/mobile/dr-earth-main-thumb.png';

import gtCRMWebApp from '@/assets/saas/gt-crm-main-thumb.jpg';
import talkCenterMain from '@/assets/saas/talk-center-main-thumb.jpg';
import dmsMain from '@/assets/saas/dms-main-thumb.jpg';
import workMetricMain from '@/assets/saas/workmetric-main.jpg';
import yamsMain from '@/assets/saas/yams-main-thumb.jpg';
import gtClientMain from '@/assets/saas/gtclient-main-thumb.jpg';
import omgWoofMain from '@/assets/saas/omg-woof-main-thumb.jpg';
import gtCrmAppMain from '@/assets/mobile/gt-crm-main-thumb.jpg';
import vwHealthAppMain from '@/assets/mobile/vw-health-main-thumb.jpg';
import websiteMain from '@/assets/website/web-main-thumb.jpg';

import gtCRMScreen1 from '@/assets/saas/gt-crm/screen-1.jpg';
import gtCRMScreen2 from '@/assets/saas/gt-crm/screen-2.jpg';
import gtCRMScreen3 from '@/assets/saas/gt-crm/screen-3.jpg';
import gtCRMScreen4 from '@/assets/saas/gt-crm/screen-4.jpg';
import gtCRMScreen5 from '@/assets/saas/gt-crm/screen-5.jpg';
import gtCRMScreen6 from '@/assets/saas/gt-crm/screen-6.jpg';
import gtCRMScreen7 from '@/assets/saas/gt-crm/screen-7.jpg';
import gtCRMScreen8 from '@/assets/saas/gt-crm/screen-8.jpg';
import gtCRMScreen9 from '@/assets/saas/gt-crm/screen-9.jpg';

import talkCenterScreen1 from '@/assets/saas/talk-center/screen-1.jpg';
import talkCenterScreen2 from '@/assets/saas/talk-center/screen-2.jpg';
import talkCenterScreen3 from '@/assets/saas/talk-center/screen-3.jpg';
import talkCenterScreen4 from '@/assets/saas/talk-center/screen-4.jpg';
import talkCenterScreen5 from '@/assets/saas/talk-center/screen-5.jpg';
import talkCenterScreen6 from '@/assets/saas/talk-center/screen-6.jpg';
import talkCenterScreen7 from '@/assets/saas/talk-center/screen-7.jpg';
import talkCenterScreen8 from '@/assets/saas/talk-center/screen-8.jpg';
import talkCenterScreen9 from '@/assets/saas/talk-center/screen-9.jpg';

import dmsScreen1 from '@/assets/saas/dms/screen-1.jpg';
import dmsScreen2 from '@/assets/saas/dms/screen-2.jpg';
import dmsScreen3 from '@/assets/saas/dms/screen-3.jpg';
import dmsScreen4 from '@/assets/saas/dms/screen-4.jpg';
import dmsScreen5 from '@/assets/saas/dms/screen-5.jpg';
import dmsScreen6 from '@/assets/saas/dms/screen-6.jpg';
import dmsScreen7 from '@/assets/saas/dms/screen-7.jpg';
import dmsScreen8 from '@/assets/saas/dms/screen-8.jpg';
import dmsScreen9 from '@/assets/saas/dms/screen-9.jpg';
import dmsScreen10 from '@/assets/saas/dms/screen-10.jpg';
import dmsScreen11 from '@/assets/saas/dms/screen-11.jpg';
import dmsScreen12 from '@/assets/saas/dms/screen-12.jpg';
import dmsScreen13 from '@/assets/saas/dms/screen-13.jpg';
import dmsScreen14 from '@/assets/saas/dms/screen-14.jpg';

import workMetricScreen1 from '@/assets/saas/work-metric/screen-1.jpg';
import workMetricScreen2 from '@/assets/saas/work-metric/screen-2.jpg';
import workMetricScreen3 from '@/assets/saas/work-metric/screen-3.jpg';
import workMetricScreen4 from '@/assets/saas/work-metric/screen-4.jpg';
import workMetricScreen5 from '@/assets/saas/work-metric/screen-5.jpg';

import yamsScreen1 from '@/assets/saas/yams/screen-1.jpg';
import yamsScreen2 from '@/assets/saas/yams/screen-2.jpg';
import yamsScreen3 from '@/assets/saas/yams/screen-3.jpg';
import yamsScreen4 from '@/assets/saas/yams/screen-4.jpg';
import yamsScreen5 from '@/assets/saas/yams/screen-5.jpg';
import yamsScreen6 from '@/assets/saas/yams/screen-6.jpg';
import yamsScreen7 from '@/assets/saas/yams/screen-7.jpg';
import yamsScreen8 from '@/assets/saas/yams/screen-8.jpg';
import yamsScreen9 from '@/assets/saas/yams/screen-9.jpg';
import yamsScreen10 from '@/assets/saas/yams/screen-10.jpg';
import yamsScreen11 from '@/assets/saas/yams/screen-11.jpg';
import yamsScreen12 from '@/assets/saas/yams/screen-12.jpg';
import yamsScreen13 from '@/assets/saas/yams/screen-13.jpg';
import yamsScreen14 from '@/assets/saas/yams/screen-14.jpg';
import yamsScreen15 from '@/assets/saas/yams/screen-15.jpg';

import gtClientScreen1 from '@/assets/saas/gt-client/screen-1.jpg';
import gtClientScreen2 from '@/assets/saas/gt-client/screen-2.jpg';
import gtClientScreen3 from '@/assets/saas/gt-client/screen-3.jpg';
import gtClientScreen4 from '@/assets/saas/gt-client/screen-4.jpg';
import gtClientScreen5 from '@/assets/saas/gt-client/screen-5.jpg';
import gtClientScreen6 from '@/assets/saas/gt-client/screen-6.jpg';
import gtClientScreen7 from '@/assets/saas/gt-client/screen-7.jpg';

import drEarthAppScreen1 from '@/assets/mobile/dr-earth-app/screen-1.png';
import drEarthAppScreen2 from '@/assets/mobile/dr-earth-app/screen-2.png';
import drEarthAppScreen3 from '@/assets/mobile/dr-earth-app/screen-3.png';
import drEarthAppScreen4 from '@/assets/mobile/dr-earth-app/screen-4.png';
import drEarthAppScreen5 from '@/assets/mobile/dr-earth-app/screen-5.png';
import drEarthAppScreen6 from '@/assets/mobile/dr-earth-app/screen-6.png';
import drEarthAppScreen7 from '@/assets/mobile/dr-earth-app/screen-7.png';
import drEarthAppScreen8 from '@/assets/mobile/dr-earth-app/screen-8.png';
import drEarthAppScreen9 from '@/assets/mobile/dr-earth-app/screen-9.png';
import drEarthAppScreen10 from '@/assets/mobile/dr-earth-app/screen-10.png';

import gtCrmAppScreen1 from '@/assets/mobile/gt-crm-app/screen-1.png';
import gtCrmAppScreen2 from '@/assets/mobile/gt-crm-app/screen-2.png';
import gtCrmAppScreen3 from '@/assets/mobile/gt-crm-app/screen-3.png';
import gtCrmAppScreen4 from '@/assets/mobile/gt-crm-app/screen-4.png';
import gtCrmAppScreen5 from '@/assets/mobile/gt-crm-app/screen-5.png';
import gtCrmAppScreen6 from '@/assets/mobile/gt-crm-app/screen-6.png';
import gtCrmAppScreen7 from '@/assets/mobile/gt-crm-app/screen-7.png';
import gtCrmAppScreen8 from '@/assets/mobile/gt-crm-app/screen-8.png';
import gtCrmAppScreen9 from '@/assets/mobile/gt-crm-app/screen-9.png';
import gtCrmAppScreen10 from '@/assets/mobile/gt-crm-app/screen-10.png';
import gtCrmAppScreen11 from '@/assets/mobile/gt-crm-app/screen-11.png';
import gtCrmAppScreen12 from '@/assets/mobile/gt-crm-app/screen-12.png';

import vwHealthAppScreen1 from '@/assets/mobile/vw-health-app/screen-1.jpg';
import vwHealthAppScreen2 from '@/assets/mobile/vw-health-app/screen-2.jpg';
import vwHealthAppScreen3 from '@/assets/mobile/vw-health-app/screen-3.jpg';
import vwHealthAppScreen4 from '@/assets/mobile/vw-health-app/screen-4.jpg';
import vwHealthAppScreen5 from '@/assets/mobile/vw-health-app/screen-5.jpg';
import vwHealthAppScreen6 from '@/assets/mobile/vw-health-app/screen-6.jpg';
import vwHealthAppScreen7 from '@/assets/mobile/vw-health-app/screen-7.jpg';
import vwHealthAppScreen8 from '@/assets/mobile/vw-health-app/screen-8.jpg';
import vwHealthAppScreen9 from '@/assets/mobile/vw-health-app/screen-9.jpg';
import vwHealthAppScreen10 from '@/assets/mobile/vw-health-app/screen-10.jpg';
import vwHealthAppScreen11 from '@/assets/mobile/vw-health-app/screen-11.jpg';
import vwHealthAppScreen12 from '@/assets/mobile/vw-health-app/screen-12.jpg';
import vwHealthAppScreen13 from '@/assets/mobile/vw-health-app/screen-13.jpg';
import vwHealthAppScreen14 from '@/assets/mobile/vw-health-app/screen-14.jpg';

import omgWoofScreen1 from '@/assets/saas/omg-woof/screen-1.jpg';
import omgWoofScreen2 from '@/assets/saas/omg-woof/screen-2.jpg';
import omgWoofScreen3 from '@/assets/saas/omg-woof/screen-3.jpg';
import omgWoofScreen4 from '@/assets/saas/omg-woof/screen-4.jpg';
import omgWoofScreen5 from '@/assets/saas/omg-woof/screen-5.jpg';
import omgWoofScreen6 from '@/assets/saas/omg-woof/screen-6.jpg';
import omgWoofScreen7 from '@/assets/saas/omg-woof/screen-7.jpg';
import omgWoofScreen8 from '@/assets/saas/omg-woof/screen-8.jpg';
import omgWoofScreen9 from '@/assets/saas/omg-woof/screen-9.jpg';
import omgWoofScreen10 from '@/assets/saas/omg-woof/screen-10.jpg';
import omgWoofScreen11 from '@/assets/saas/omg-woof/screen-11.jpg';
import omgWoofScreen12 from '@/assets/saas/omg-woof/screen-12.jpg';
import omgWoofScreen13 from '@/assets/saas/omg-woof/screen-13.jpg';
import omgWoofScreen14 from '@/assets/saas/omg-woof/screen-14.jpg';
import omgWoofScreen15 from '@/assets/saas/omg-woof/screen-15.jpg';
import omgWoofScreen16 from '@/assets/saas/omg-woof/screen-16.jpg';
import omgWoofScreen17 from '@/assets/saas/omg-woof/screen-17.jpg';
import omgWoofScreen18 from '@/assets/saas/omg-woof/screen-18.jpg';
import omgWoofScreen19 from '@/assets/saas/omg-woof/screen-19.jpg';
import omgWoofScreen20 from '@/assets/saas/omg-woof/screen-20.jpg';
import omgWoofScreen21 from '@/assets/saas/omg-woof/screen-21.jpg';

import websiteScreen1 from '@/assets/website/screen-1.jpg';
import websiteScreen2 from '@/assets/website/screen-2.jpg';
import websiteScreen3 from '@/assets/website/screen-3.jpg';
import websiteScreen4 from '@/assets/website/screen-4.jpg';
import websiteScreen5 from '@/assets/website/screen-5.jpg';
import websiteScreen6 from '@/assets/website/screen-6.jpg';
import websiteScreen7 from '@/assets/website/screen-7.jpg';
import websiteScreen8 from '@/assets/website/screen-8.jpg';
import websiteScreen9 from '@/assets/website/screen-9.jpg';
import websiteScreen10 from '@/assets/website/screen-10.jpg';
import websiteScreen11 from '@/assets/website/screen-11.jpg';
import websiteScreen12 from '@/assets/website/screen-12.jpg';
import websiteScreen13 from '@/assets/website/screen-13.jpg';
import websiteScreen14 from '@/assets/website/screen-14.jpg';
import websiteScreen15 from '@/assets/website/screen-15.jpg';
import websiteScreen16 from '@/assets/website/screen-16.jpg';
import websiteScreen17 from '@/assets/website/screen-17.jpg';
import websiteScreen18 from '@/assets/website/screen-18.jpg';
import websiteScreen19 from '@/assets/website/screen-19.jpg';
import websiteScreen20 from '@/assets/website/screen-20.jpg';
import websiteScreen21 from '@/assets/website/screen-21.jpg';
import websiteScreen22 from '@/assets/website/screen-22.jpg';





import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { useState } from 'react';

type Project = {
  title: string;
  category: string;
  image: string;
  overview: string;
  // tags: string[];
  // nextProject: number;
  gallery?: string[];
}


const projectData: { [key: number]: Project } = {
  1: {
    title: 'Dr Earth Mobile App',
    category: 'Mobile App Design',
    image: projectMobile,
    overview: 'Dr-Earth is a digital platform developed by Save Earth that empowers individuals to combat climate change through simple, sustainable actions—such as reusing, recycling, contributing, and conserving. Users earn redeemable Earth$oins for their eco-friendly efforts, fostering a community-driven journey toward carbon neutrality.',
    // tags: ['Mobile', 'Fintech', 'iOS', 'Android', 'User Research', 'Prototyping'],
    gallery: [
      drEarthAppScreen1,drEarthAppScreen2,drEarthAppScreen3,drEarthAppScreen4,drEarthAppScreen5,drEarthAppScreen6,drEarthAppScreen7,drEarthAppScreen8,drEarthAppScreen9,drEarthAppScreen10,
    ]
  },
  2: {
    title: 'Grant Thornton CRM',
    category: 'Web Application',
    image: gtCRMWebApp,
    overview: 'Grant Thornton Bahrain Workforce & CRM Web Application is an internal platform designed to streamline staff operations. It enables employees to punch in and out, track daily tasks, schedule events, manage timesheets, book workspace, and handle service leads—all within a unified dashboard. The application reflects Grant Thornton’s IT advisory expertise in delivering tailored, technology-driven solutions for operational efficiency.',
    // tags: ['Web', 'Dashboard', 'Analytics', 'SaaS', 'Data Visualization'],
    gallery: [
      gtCRMScreen1,gtCRMScreen2,gtCRMScreen3,gtCRMScreen4,gtCRMScreen5,gtCRMScreen6,gtCRMScreen7,gtCRMScreen8,gtCRMScreen9,
    ]
  },
  3: {
    title: 'Talk Center Pro',
    category: 'Web Application',
    image: talkCenterMain,
    overview: 'Talk Center Pro is a powerful cloud-based calling web application built for sales and support teams. It streamlines outbound and inbound communication with features like predictive dialing, robot calling, automated call flows, and lead management. Designed for speed and efficiency, the platform helps teams connect with more customers, improve response rates, and boost productivity—all from an easy-to-use web dashboard.',
    // tags: ['E-commerce', 'Web', 'Retail', 'UX', 'Conversion Optimization'],
    gallery: [
      talkCenterScreen1,talkCenterScreen2,talkCenterScreen3,talkCenterScreen4,talkCenterScreen5,talkCenterScreen6,talkCenterScreen7,talkCenterScreen8,talkCenterScreen9,
    ]
  },
  4: {
    title: 'Grant Thornton (DMS)',
    category: 'Web Application',
    image: dmsMain,
    overview: 'Grant Thornton Document Management System is a secure, web-based platform that helps organizations manage, store, and share documents efficiently. It enables teams to digitize workflows, track versions, control access, and ensure regulatory compliance while improving collaboration. Designed with a focus on security and usability, the system streamlines document handling and supports smarter, faster decision-making.',
    // tags: ['E-commerce', 'Web', 'Retail', 'UX', 'Conversion Optimization'],
    gallery: [
      dmsScreen1,dmsScreen2,dmsScreen3,dmsScreen4,dmsScreen5,dmsScreen6,dmsScreen7,dmsScreen8,dmsScreen9,dmsScreen10,dmsScreen11,dmsScreen12,dmsScreen13,dmsScreen14,
    ]
  },
  5: {
    title: 'workmetric',
    category: 'Web Application',
    image: workMetricMain,
    overview: 'Workmetric is a unified, cloud-based ERP solution that simplifies business management by combining finance, inventory, projects, HR, CRM, and analytics in a single secure platform.',
    // tags: ['E-commerce', 'Web', 'Retail', 'UX', 'Conversion Optimization'],
    gallery: [
      workMetricScreen1,workMetricScreen2,workMetricScreen3,workMetricScreen4,workMetricScreen5
    ]
  },
  6: {
    title: 'Yoboho Asset Management System',
    category: 'Web Application',
    image: yamsMain,
    overview: 'YoBoHo Asset Management System is a specialized content management platform designed to organize and manage digital media assets such as YouTube videos, audio files, and related content. It offers centralized storage, easy retrieval, categorization, and distribution tools, enabling teams to streamline workflows, ensure consistency, and maximize the value of their media library.',
    // tags: ['E-commerce', 'Web', 'Retail', 'UX', 'Conversion Optimization'],
    gallery: [
      yamsScreen1,yamsScreen2,yamsScreen3,yamsScreen4,yamsScreen5,yamsScreen6,yamsScreen7,yamsScreen8,yamsScreen9,yamsScreen10,yamsScreen11,yamsScreen12,yamsScreen13,yamsScreen14,yamsScreen15,
    ]
  },
  7: {
    title: 'Grant Thornton Client',
    category: 'Web Application',
    image: gtClientMain,
    overview: 'Grant Thornton Client Management Portal is a centralized web platform designed to streamline client engagement and project management. It enables teams to manage service lines, processes, documents, and client data efficiently. With integrated tools for user management, project tracking, email logs, and reporting, the portal improves collaboration, ensures transparency, and enhances service delivery for clients.',
    // tags: ['E-commerce', 'Web', 'Retail', 'UX', 'Conversion Optimization'],
    gallery: [
      gtClientScreen1,gtClientScreen2,gtClientScreen3,gtClientScreen4,gtClientScreen5,gtClientScreen6,gtClientScreen7,
    ]
  },
  8: {
    title: 'Grant Thornton CRM Mobile App',
    category: 'Mobile App',
    image: gtCrmAppMain,
    overview: 'Grant Thornton Bahrain Workforce & CRM Mobile App is an internal platform designed to streamline staff operations. It enables employees to punch in and out, track daily tasks, schedule events, manage timesheets, book workspace, and handle service leads—all within a unified dashboard. The app reflects Grant Thornton’s IT advisory expertise in delivering tailored, technology-driven solutions for operational efficiency.',
    // tags: ['E-commerce', 'Web', 'Retail', 'UX', 'Conversion Optimization'],
    gallery: [
      gtCrmAppScreen1,gtCrmAppScreen2,gtCrmAppScreen3,gtCrmAppScreen4,gtCrmAppScreen5,gtCrmAppScreen6,gtCrmAppScreen7,gtCrmAppScreen8,gtCrmAppScreen9,gtCrmAppScreen10,gtCrmAppScreen11,gtCrmAppScreen12,
    ]
  },
  9: {
    title: 'VW Health Mobile App',
    category: 'Mobile App',
    image: vwHealthAppMain,
    overview: 'VW Health App is a personal wellness companion that helps users manage their mind and mood every day. The app offers secure login, daily wellness tips, and a fun Vibe-o-Meter to track mood. It supports stress management through guided meditation (via YouTube), soothing music therapy, and engaging extras like a doodle game for relaxation.',
    // tags: ['E-commerce', 'Web', 'Retail', 'UX', 'Conversion Optimization'],
    gallery: [
      vwHealthAppScreen1,vwHealthAppScreen2,vwHealthAppScreen3,vwHealthAppScreen4,vwHealthAppScreen5,vwHealthAppScreen6,vwHealthAppScreen7,vwHealthAppScreen8,vwHealthAppScreen9,vwHealthAppScreen10,vwHealthAppScreen11,vwHealthAppScreen12,vwHealthAppScreen13,vwHealthAppScreen14,
    ]
  },
  10: {
    title: 'OMG Woof',
    category: 'Web Application',
    image: omgWoofMain,
    overview: 'OMG WOOF is an interactive web-based teaching platform offering engaging slides, video lessons, and gamified activities with real-time feedback and flexible teaching modes—ideal for modern classroom and hybrid learning scenarios.',
    // tags: ['E-commerce', 'Web', 'Retail', 'UX', 'Conversion Optimization'],
    gallery: [
      omgWoofScreen1,omgWoofScreen2,omgWoofScreen3,omgWoofScreen4,omgWoofScreen5,omgWoofScreen6,omgWoofScreen7,omgWoofScreen8,omgWoofScreen9,omgWoofScreen10,omgWoofScreen11,omgWoofScreen12,omgWoofScreen13,omgWoofScreen14,omgWoofScreen15,omgWoofScreen16,omgWoofScreen17,omgWoofScreen18,omgWoofScreen19,omgWoofScreen20,omgWoofScreen21,
    ]
  },
  11: {
    title: 'Website',
    category: 'Website',
    image: websiteMain,
    overview: 'A collection of modern, responsive, and SEO-friendly websites I’ve designed and developed. Each project focuses on clean UI, intuitive user experience, and optimized performance—tailored to meet client goals across industries.',
    // tags: ['E-commerce', 'Web', 'Retail', 'UX', 'Conversion Optimization'],
    // nextProject: 1,
    gallery: [
      websiteScreen1,websiteScreen2,websiteScreen3,websiteScreen4,websiteScreen5,websiteScreen6,websiteScreen7,websiteScreen8,websiteScreen9,websiteScreen10,websiteScreen11,websiteScreen12,websiteScreen13,websiteScreen14,websiteScreen15,websiteScreen16,websiteScreen17,websiteScreen18,websiteScreen19,websiteScreen20,websiteScreen21,websiteScreen22,
    ]
  },
};

const ProjectDetail = () => {
  const [lightboxController, setLightboxController] = useState({ toggler: false, slide: 1 });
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
      <NavigationHeader />
      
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
                <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-6">
                  {project.title}
                </h1>
                <p className="text-base md:text-xl text-muted-foreground mb-8 leading-relaxed text-justify">
                  {project.overview}
                </p>
                {/* <Button size="lg" className="group">
                  View Live Project
                  <ExternalLink className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button> */}
              </div>
              <div className="animate-scale-in bg-gray-50">
                <img
                  src={project.image}
                  alt={project.title}
                  className="rounded-2xl shadow-elegant w-full hover-lift"
                />
              </div>
            </div>
          </div>

          {/* Content Sections */}
          <div className="grid lg:grid-cols-1 gap-16  w-full">
            <div className="lg:col-span-1 space-y-12 w-full">
              {/* Challenge */}
              <div className="animate-fade-in w-full">
                <h2 className="text-3xl font-bold mb-6">Gallery</h2>
                 {/* <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={20}
                    slidesPerView={2.3}
                    navigation
                    pagination={{ clickable: true }}
                    // autoplay={{ delay: 3000 }}
                    loop={true}
                  >
                    {project.gallery?.map((img, index) => (
                      <SwiperSlide key={index}>
                        <img src={img} alt={`${project.title} - ${index + 1}`} />
                      </SwiperSlide>
                    ))}
                </Swiper> */}
                
                <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                breakpoints={{
                  320: {   // mobile
                    slidesPerView: 1,
                    spaceBetween: 0,
                  },
                  640: {   // tablets
                    slidesPerView: 2,
                    spaceBetween: 20,
                  },
                  1024: {  // desktops
                    slidesPerView: 2,
                    spaceBetween: 20,
                  },
                  1280: {  // large screens
                    slidesPerView: 3,
                    spaceBetween: 20,
                  },
                }}
                navigation
                pagination={{ clickable: true }}
                // autoplay={{ delay: 3000 }}
                loop={true}
                >
                  {project.gallery.map((img, index) => (
                    <SwiperSlide key={index} onClick={() => setLightboxController({ toggler: !lightboxController.toggler, slide: index + 1 })}>
                      <img src={img} alt="" style={{cursor: 'pointer', maxWidth: '100%'}} />
                    </SwiperSlide>
                  ))}
                </Swiper>

                <FsLightbox 
                  toggler={lightboxController.toggler} 
                  sources={project.gallery} 
                  slide={lightboxController.slide} 
                />

              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Tags */}
              {/* <Card className="animate-scale-in">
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
              </Card> */}

              {/* Next Project */}
              {/* <Card className="animate-scale-in">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Next Project</h3>
                  <Link to={`/project/${project.nextProject}`}>
                    <Button variant="outline" className="w-full group">
                      View Next Project
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </CardContent>
              </Card> */}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;