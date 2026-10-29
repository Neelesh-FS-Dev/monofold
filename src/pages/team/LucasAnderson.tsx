import { SiteSidebarDrawer } from '../../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../../components/layout/SiteFooter';
import { SiteMobileNav } from '../../components/layout/SiteMobileNav';
import { SiteHeader } from '../../components/layout/SiteHeader';
export default function LucasAnderson() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/team/lucas-anderson" />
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
              <h1 className="heading-page-title">Lucas Anderson</h1>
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
                <div className="team-name">Lucas Anderson</div>
                <div className="team-meta">
                  <div>Lucasanderson@studio.com</div>
                  <div className="tt">/</div>
                  <div>{'+1 (213) 555-5555 '}</div>
                  <div className="tt">/</div>
                  <div>New York, USA</div>
                  <div className="tt">/</div>
                  <div>UX/UI Designer</div>
                </div>
                <img src="/images/t3-2.webp" loading="lazy" alt="" className="member" />
                <h2 className="medium-title">
                  With a strong focus on digital experiences, Lucas Anderson brings together thoughtful UX
                  thinking and refined visual design to create interfaces.
                </h2>
                <div className="pf-content-2 w-richtext">
                  <p>
                    {
                      ' Lucas works across UX strategy, UI design, prototyping, and interaction design, turning complex ideas into simple and meaningful digital experiences. He pays close attention to how people navigate, interact, and connect with a product. Curious and detail-oriented, Lucas believes great design.'
                    }
                  </p>
                  <p>
                    Curious and detail-oriented, Lucas believes great design is not only about how something
                    looks, but how naturally it works. His approach combines research, experimentation, and
                    collaboration.
                  </p>
                </div>
                <h2 className="title-team _1">Experience</h2>
                <div className="post-list-ct">UX/UI Designer — Studio North</div>
                <div className="post-list-ct">Senior Product Designer — Forma Digital</div>
                <div className="post-list-ct">UX Designer — Creative Labs</div>
                <div className="post-list-ct">Digital Designer — Independent Practice</div>
                <div className="post-list-ct">8+ years working across digital products</div>
                <h2 className="title-team _2">Achievement</h2>
                <div className="post-list-ct">Awwwards — Honorable Mention</div>
                <div className="post-list-ct">CSS Design Awards — Special Kudos</div>
                <div className="post-list-ct">Behance Interaction Design Feature</div>
                <div className="post-list-ct">Indigo Design Award</div>
                <div className="post-list-ct">UX Design Award — Shortlist</div>
                <div className="post-list-ct">FWA — Site of the Day</div>
              </div>
            </div>
          </section>
          <div className="space-150px responsive"></div>
        </div>
        <SiteFooter currentPath="/team/lucas-anderson" pageId="6a9fe26ea1a780f1be3dbd77" />
        <SiteMobileNav currentPath="/team/lucas-anderson" />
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
