import { SiteSidebarDrawer } from '../../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../../components/layout/SiteFooter';
import { SiteMobileNav } from '../../components/layout/SiteMobileNav';
import { SiteHeader } from '../../components/layout/SiteHeader';
export default function MayaBennet() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/team/maya-bennet" />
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
              <h1 className="heading-page-title">Maya Bennet</h1>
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
                <div className="team-name">Maya Bennet</div>
                <div className="team-meta">
                  <div>MayaBennet@studio.com</div>
                  <div className="tt">/</div>
                  <div>{'+1 (213) 555-5555 '}</div>
                  <div className="tt">/</div>
                  <div>New York, USA</div>
                  <div className="tt">/</div>
                  <div>Creative Developer</div>
                </div>
                <img src="/images/t5.webp" loading="lazy" alt="" className="member" />
                <h2 className="medium-title">
                  With a strong focus on creative technology, Maya Bennet blends design and development to
                  build expressive digital experiences with thoughtful interactions.
                </h2>
                <div className="pf-content-2 w-richtext">
                  <p>
                    Maya works at the intersection of design and technology, bringing visual concepts to life
                    through interactive experiences. She combines front-end development, motion, and creative
                    experimentation to build digital work that feels engaging and intuitive.
                  </p>
                </div>
                <h2 className="title-team _1">Experience</h2>
                <div className="post-list-ct">Creative Developer — Studio North</div>
                <div className="post-list-ct">Front-end Developer — Forma Digital</div>
                <div className="post-list-ct">Interactive Developer — Creative Labs</div>
                <div className="post-list-ct">Web Designer — Independent Practice</div>
                <div className="post-list-ct">7+ years working across creative technology</div>
                <h2 className="title-team _2">Achievement</h2>
                <div className="post-list-ct">Awwwards — Honorable Mention</div>
                <div className="post-list-ct">CSS Design Awards — Special Kudos</div>
                <div className="post-list-ct">FWA — Site of the Day</div>
                <div className="post-list-ct">CSS Winner — Special Recognition</div>
                <div className="post-list-ct">UX Design Award — Shortlist</div>
                <div className="post-list-ct">FWA — Site of the Day</div>
              </div>
            </div>
          </section>
          <div className="space-150px responsive"></div>
        </div>
        <SiteFooter currentPath="/team/maya-bennet" pageId="6a9fe26ea1a780f1be3dbd77" />
        <SiteMobileNav currentPath="/team/maya-bennet" />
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
