import { createElement, lazy, type ComponentType } from 'react';
import { portfolioProjects } from '../data/portfolio';
import { posts } from '../data/posts';
import { services } from '../data/services';
import { teamMembers } from '../data/teamMembers';

// One entry per URL. Unknown URLs render the 404 page (see App.tsx).
const Home = lazy(() => import('../pages/Home'));
const Page401 = lazy(() => import('../pages/Page401'));
const Page404 = lazy(() => import('../pages/Page404'));
const Careers = lazy(() => import('../pages/Careers'));
const BackendEngineer = lazy(() => import('../pages/careers/BackendEngineer'));
const Changelog = lazy(() => import('../pages/Changelog'));
const ContactUs = lazy(() => import('../pages/ContactUs'));
const Faqs = lazy(() => import('../pages/Faqs'));
const Licenses = lazy(() => import('../pages/Licenses'));
const News = lazy(() => import('../pages/News'));
const OurServices = lazy(() => import('../pages/OurServices'));
const OurTeam = lazy(() => import('../pages/OurTeam'));
const Portfolio = lazy(() => import('../pages/Portfolio'));
const Pricing = lazy(() => import('../pages/Pricing'));
const Studio = lazy(() => import('../pages/Studio'));
const StyleGuide = lazy(() => import('../pages/StyleGuide'));
const PortfolioPage = lazy(() => import('../components/portfolio/PortfolioPage'));
const PostPage = lazy(() => import('../components/post/PostPage'));
const ServicePage = lazy(() => import('../components/services/ServicePage'));
const TeamMemberPage = lazy(() => import('../components/team/TeamMemberPage'));

const serviceRoutes: Record<string, ComponentType> = Object.fromEntries(
  services.map((service) => [`/services/${service.slug}`, () => createElement(ServicePage, service)]),
);

const portfolioRoutes: Record<string, ComponentType> = Object.fromEntries(
  portfolioProjects
    .filter((project) => project.hasDetailPage)
    .map((project) => [`/portfolio/${project.slug}`, () => createElement(PortfolioPage, project)]),
);

const postRoutes: Record<string, ComponentType> = Object.fromEntries(
  posts.map((post) => [`/post/${post.slug}`, () => createElement(PostPage, post)]),
);

const teamRoutes: Record<string, ComponentType> = Object.fromEntries(
  teamMembers.map((member) => [`/team/${member.slug}`, () => createElement(TeamMemberPage, { member })]),
);

export const pages: Record<string, ComponentType> = {
  ...portfolioRoutes,
  ...postRoutes,
  ...serviceRoutes,
  ...teamRoutes,
  '/': Home,
  '/401': Page401,
  '/404': Page404,
  '/careers': Careers,
  '/careers/backend-engineer': BackendEngineer,
  '/changelog': Changelog,
  '/contact-us': ContactUs,
  '/faqs': Faqs,
  '/licenses': Licenses,
  '/news': News,
  '/our-services': OurServices,
  '/our-team': OurTeam,
  '/portfolio': Portfolio,
  '/pricing': Pricing,
  '/studio': Studio,
  '/style-guide': StyleGuide,
};
