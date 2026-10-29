import { SiteSidebarDrawer } from '../../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../../components/layout/SiteFooter';
import { SiteMobileNav } from '../../components/layout/SiteMobileNav';
import { SiteHeader } from '../../components/layout/SiteHeader';
export default function OliviaParker() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/team/olivia-parker" />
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
              <img src="/images/p1.webp" loading="lazy" alt="PTT IMG1" className="ptt-img1" />
              <img src="/images/f3.webp" loading="lazy" alt="PTT IMG1" className="ptt-img2" />
            </div>
            <div className="ptt-title-wrap">
              <h1 className="heading-page-title">Olivia Parker</h1>
              <div className="ptt-title-wrap-bottom">
                <div className="ptt-description">
                  Discover individual team profiles, creative expertise, professional experience, and the
                  unique role each member brings to our studio.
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
              <div className="team-single-content">
                <div className="team-name">More About</div>
                <div className="team-name">Olivia Parker</div>
                <div className="team-meta">
                  <div>OliviaParker@studio.com</div>
                  <div className="tt">/</div>
                  <div>{'+1 (213) 555-5555 '}</div>
                  <div className="tt">/</div>
                  <div>New York, USA</div>
                  <div className="tt">/</div>
                  <div>Creative Director</div>
                </div>
                <img src="/images/t2-2.webp" loading="lazy" alt="" className="member" />
                <h2 className="medium-title">
                  With a strong focus on creative strategy, Olivia Parker brings together thoughtful ideas and
                  refined visual direction to shape distinctive digital experiences.
                </h2>
                <div className="pf-content-2 w-richtext">
                  <p>
                    Olivia leads creative direction across branding and digital projects, turning complex
                    ideas into clear and engaging visual experiences. She combines strategic thinking, visual
                    exploration, and collaboration to create work that feels purposeful and memorable.
                  </p>
                </div>
                <h2 className="title-team _1">Experience</h2>
                <div className="post-list-ct">Creative Director — Studio North</div>
                <div className="post-list-ct">Senior Art Director — Forma Digital</div>
                <div className="post-list-ct">Brand Designer — Creative Labs</div>
                <div className="post-list-ct">Visual Designer — Independent Practice</div>
                <div className="post-list-ct">9+ years working across creative projects</div>
                <h2 className="title-team _2">Achievement</h2>
                <div className="post-list-ct">Awwwards — Honorable Mention</div>
                <div className="post-list-ct">CSS Design Awards — Special Kudos</div>
                <div className="post-list-ct">Behance Interaction Design Feature</div>
                <div className="post-list-ct">Indigo Design Award</div>
                <div className="post-list-ct">Creative Director of the Year</div>
                <div className="post-list-ct">FWA — Site of the Day</div>
              </div>
            </div>
          </section>
          <div className="space-150px responsive"></div>
        </div>
        <SiteFooter currentPath="/team/olivia-parker" pageId="6a9fe26ea1a780f1be3dbd77" />
        <SiteMobileNav currentPath="/team/olivia-parker" />
        <SiteSidebarDrawer
          socialLinks={[
            { href: '#', target: '_blank' },
            { href: 'https://www.linkedin.com/', target: '_blank' },
            { href: 'https://Facebook.com', target: '_blank' },
            { href: 'https://X.com', target: '_blank' },
          ]}
        />
      </div>
    </>
  );
}
