import { lazy, type ComponentType } from 'react';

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
const CraftingIdeasIntoMeaningfulDigitalExperiences = lazy(
  () => import('../pages/portfolio/CraftingIdeasIntoMeaningfulDigitalExperiences'),
);
const CreatingVisualStoriesThatMakeBrandsMemorable = lazy(
  () => import('../pages/portfolio/CreatingVisualStoriesThatMakeBrandsMemorable'),
);
const ShapingBoldVisionsIntoDistinctiveDigitalExperiences = lazy(
  () => import('../pages/portfolio/ShapingBoldVisionsIntoDistinctiveDigitalExperiences'),
);
const TurningIdeasIntoMeaningfulDigitalExperiences = lazy(
  () => import('../pages/portfolio/TurningIdeasIntoMeaningfulDigitalExperiences'),
);
const BuildingBrandsThatTrulyStandOut = lazy(() => import('../pages/post/BuildingBrandsThatTrulyStandOut'));
const DesigningExperiencesThatMatter = lazy(() => import('../pages/post/DesigningExperiencesThatMatter'));
const FromConceptToDigitalExperience = lazy(() => import('../pages/post/FromConceptToDigitalExperience'));
const IdeasThatShapeWhatComesNext = lazy(() => import('../pages/post/IdeasThatShapeWhatComesNext'));
const TheArtOfMeaningfulDigitalDesign = lazy(() => import('../pages/post/TheArtOfMeaningfulDigitalDesign'));
const WhyGreatBrandsFeelDifferent = lazy(() => import('../pages/post/WhyGreatBrandsFeelDifferent'));
const Pricing = lazy(() => import('../pages/Pricing'));
const BrandStrategy = lazy(() => import('../pages/services/BrandStrategy'));
const VisualIdentity = lazy(() => import('../pages/services/VisualIdentity'));
const WebDesign = lazy(() => import('../pages/services/WebDesign'));
const WebDevelopment = lazy(() => import('../pages/services/WebDevelopment'));
const Studio = lazy(() => import('../pages/Studio'));
const StyleGuide = lazy(() => import('../pages/StyleGuide'));
const DanielCarter = lazy(() => import('../pages/team/DanielCarter'));
const LucasAnderson = lazy(() => import('../pages/team/LucasAnderson'));
const MayaBennet = lazy(() => import('../pages/team/MayaBennet'));
const NoahWilliams = lazy(() => import('../pages/team/NoahWilliams'));
const OliviaParker = lazy(() => import('../pages/team/OliviaParker'));

export const pages: Record<string, ComponentType> = {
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
  '/portfolio/crafting-ideas-into-meaningful-digital-experiences':
    CraftingIdeasIntoMeaningfulDigitalExperiences,
  '/portfolio/creating-visual-stories-that-make-brands-memorable':
    CreatingVisualStoriesThatMakeBrandsMemorable,
  '/portfolio/shaping-bold-visions-into-distinctive-digital-experiences':
    ShapingBoldVisionsIntoDistinctiveDigitalExperiences,
  '/portfolio/turning-ideas-into-meaningful-digital-experiences':
    TurningIdeasIntoMeaningfulDigitalExperiences,
  '/post/building-brands-that-truly-stand-out': BuildingBrandsThatTrulyStandOut,
  '/post/designing-experiences-that-matter': DesigningExperiencesThatMatter,
  '/post/from-concept-to-digital-experience': FromConceptToDigitalExperience,
  '/post/ideas-that-shape-what-comes-next': IdeasThatShapeWhatComesNext,
  '/post/the-art-of-meaningful-digital-design': TheArtOfMeaningfulDigitalDesign,
  '/post/why-great-brands-feel-different': WhyGreatBrandsFeelDifferent,
  '/pricing': Pricing,
  '/services/brand-strategy': BrandStrategy,
  '/services/visual-identity': VisualIdentity,
  '/services/web-design': WebDesign,
  '/services/web-development': WebDevelopment,
  '/studio': Studio,
  '/style-guide': StyleGuide,
  '/team/daniel-carter': DanielCarter,
  '/team/lucas-anderson': LucasAnderson,
  '/team/maya-bennet': MayaBennet,
  '/team/noah-williams': NoahWilliams,
  '/team/olivia-parker': OliviaParker,
};
