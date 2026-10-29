import { HomeHero } from '../components/home/HomeHero';
import { HomeWhoWeAre } from '../components/home/HomeWhoWeAre';
import { HomeIntro } from '../components/home/HomeIntro';
import { HomeWork } from '../components/home/HomeWork';
import { HomeTestimonials } from '../components/home/HomeTestimonials';
import { HomeFaq } from '../components/home/HomeFaq';
import { HomeTeam } from '../components/home/HomeTeam';
import { HomeInsights } from '../components/home/HomeInsights';
import { HomeCta } from '../components/home/HomeCta';
import { SiteHeader } from '../components/layout/SiteHeader';
import { SiteSidebarDrawer } from '../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteMobileNav } from '../components/layout/SiteMobileNav';
export default function Home() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/" variant="overlay" />
        <div className="main-content">
          <HomeHero />
          <HomeWhoWeAre />
          <HomeIntro />
          <HomeWork />
          <HomeTestimonials />
          <HomeFaq />
          <HomeTeam />
          <HomeInsights />
          <HomeCta />
        </div>
        <SiteFooter currentPath="/" pageId="6a9fe26ea1a780f1be3dbd74" />
        <SiteMobileNav currentPath="/" />
        <SiteSidebarDrawer
          socialLinks={[
            { href: 'https://www.behance.net/', target: '_blank' },
            { href: 'https://linkedin.com/', target: '_blank' },
            { href: 'https://facebook.com/', target: '_blank' },
            { href: 'https://x.com/', target: '_blank' },
          ]}
        />
      </div>
    </>
  );
}
