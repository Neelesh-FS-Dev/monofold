import { Button } from '../components/ui/Button';
import { SiteSidebarDrawer } from '../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteMobileNav } from '../components/layout/SiteMobileNav';
import { SiteHeader } from '../components/layout/SiteHeader';
export default function Page404() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/404" />
        <div className="page-title">
          <div className="page-title-wrap">
            <img
              src="/images/ba3fb4976aa138ada37a8eef2a836b82_pagett.webp"
              loading="lazy"
              alt="BG PTt"
              sizes="(max-width: 991px) 100vw, 1136px"
              srcSet="/images/ba3fb4976aa138ada37a8eef2a836b82_pagett-p-500.webp 500w, /images/ba3fb4976aa138ada37a8eef2a836b82_pagett-p-800.webp 800w, /images/ba3fb4976aa138ada37a8eef2a836b82_pagett-p-1080.webp 1080w, /images/ba3fb4976aa138ada37a8eef2a836b82_pagett-p-1600.webp 1600w, /images/ba3fb4976aa138ada37a8eef2a836b82_pagett.webp 1860w"
              className="ptt-image"
            />
            <div className="ptt-image-wrap">
              <img src="/images/f1.webp" loading="lazy" alt="PTT IMG1" className="ptt-img1" />
              <img src="/images/f2.webp" loading="lazy" alt="PTT IMG1" className="ptt-img2" />
            </div>
            <div className="ptt-title-wrap">
              <h1 className="heading-page-title">404</h1>
              <div className="ptt-title-wrap-bottom">
                <div className="ptt-description">
                  The page you’re looking for is unavailable, but there’s plenty more to explore.
                </div>
                <div className="ptt-phone">{'+1 (213) 555-5555 '}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="main-content">
          <div className="space-150px responsive"></div>
          <section>
            <div className="w-layout-blockcontainer container w-container">
              <div className="wrap-content-404">
                <div data-wf--subtitle-slip--variant="base" className="subtitle-slip subtitle">
                  <div className="partner-image-list">
                    <div>{'PAGE NOT FOUND \u2014 '}</div>
                    <div>{'PAGE NOT FOUND \u2014 '}</div>
                    <div>{'PAGE NOT FOUND \u2014 '}</div>
                    <div>{'PAGE NOT FOUND \u2014 '}</div>
                  </div>
                  <div className="partner-image-list">
                    <div>{'PAGE NOT FOUND \u2014 '}</div>
                    <div>{'PAGE NOT FOUND \u2014 '}</div>
                    <div>{'PAGE NOT FOUND \u2014 '}</div>
                    <div>{'PAGE NOT FOUND \u2014 '}</div>
                  </div>
                </div>
                <div className="title-404">Something's Missing...</div>
                <img
                  src="/images/404.webp"
                  loading="lazy"
                  sizes="100vw"
                  srcSet="/images/404-p-500.webp 500w, /images/404-p-800.webp 800w, /images/404.webp 825w"
                  alt="404"
                  className="image-404"
                />
                <Button href="/" label="Back to home" />
              </div>
            </div>
          </section>
          <div className="space-150px responsive"></div>
        </div>
        <SiteFooter currentPath="*" pageId="6a9fe26ea1a780f1be3dbd75" />
        <SiteMobileNav currentPath="*" />
        <SiteSidebarDrawer socialLinks={[{ href: '#' }, { href: '#' }, { href: '#' }, { href: '#' }]} />
      </div>
    </>
  );
}
