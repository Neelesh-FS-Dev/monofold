import { PortfolioSlider } from './PortfolioSlider';
import { SiteSidebarDrawer } from '../layout/SiteSidebarDrawer';
import { SiteFooter } from '../layout/SiteFooter';
import { SiteMobileNav } from '../layout/SiteMobileNav';
import { SiteHeader } from '../layout/SiteHeader';

interface PortfolioPageProps {
  slug: string;
  title: string;
  category: string;
}

export default function PortfolioPage({ slug, title, category }: PortfolioPageProps) {
  const currentPath = `/portfolio/${slug}`;

  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath={currentPath} />
        <div className="page-title">
          <div className="page-title-wrap">
            <img
              sizes="(max-width: 1860px) 100vw, 1860px"
              srcSet="/images/ba3fb4976aa138ada37a8eef2a836b82_pagett-p-500.webp 500w, /images/ba3fb4976aa138ada37a8eef2a836b82_pagett-p-800.webp 800w, /images/ba3fb4976aa138ada37a8eef2a836b82_pagett-p-1080.webp 1080w, /images/ba3fb4976aa138ada37a8eef2a836b82_pagett-p-1600.webp 1600w, /images/ba3fb4976aa138ada37a8eef2a836b82_pagett.webp 1860w"
              alt="BG PTt"
              loading="lazy"
              src="/images/ba3fb4976aa138ada37a8eef2a836b82_pagett.webp"
              className="ptt-image"
            />
            <div className="ptt-image-wrap">
              <img src="/images/port1.webp" loading="lazy" alt="PTT IMG1" className="ptt-img1" />
              <img src="/images/port2.webp" loading="lazy" alt="PTT IMG1" className="ptt-img2" />
            </div>
            <div className="ptt-title-wrap">
              <h1 className="heading-page-title portfolio">{title}</h1>
              <div className="ptt-title-wrap-bottom">
                <div className="ptt-description">
                  Showcase each project through compelling visuals, creative stories, strategic thinking, and
                  meaningful results.
                </div>
                <div className="ptt-phone">{'+1 (213) 555-5555 '}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="main-content sticky-content">
          <section>
            <div className="space-140px responsive"></div>
            <div className="w-layout-blockcontainer container w-container">
              <div className="ps1">
                <div className="ps1-col _1">
                  <div className="pss-date">
                    <div>September 22, 2026</div>
                  </div>
                  <h2 className="heading sptop">{title}</h2>
                </div>
                <div className="ps1-col _2">
                  <div className="ss-rt w-richtext">
                    <p>
                      We help brands define who they are, what they stand for, and where they want to go.
                      Through research, positioning, and strategic thinking, we create clear foundations that
                      guide meaningful brand decisions and build stronger connections with the right audience.
                    </p>
                    <p>
                      A strong brand starts with a clear point of view. We look beyond the surface to
                      understand your business, your audience, and the wider landscape.
                    </p>
                  </div>
                </div>
              </div>
              <div className="ps-wrap-image-main">
                <img
                  src="/images/port11.webp"
                  loading="eager"
                  alt="PS Main Image"
                  sizes="100vw"
                  srcSet="/images/port11-p-500.webp 500w, /images/port11-p-800.webp 800w, /images/port11-p-1080.webp 1080w, /images/port11.webp 1380w"
                  className="sps-main-image"
                />
              </div>
              <div className="ps-meta-post">
                <div className="ps-meta-box">
                  <div className="psmt-title">services</div>
                  <div className="psmt-description">{category}</div>
                </div>
                <div className="ps-meta-box _2">
                  <div className="psmt-title">client</div>
                  <div className="psmt-description">Aureon Creative Studio</div>
                </div>
                <div className="ps-meta-box _3">
                  <div className="psmt-title">year</div>
                  <div className="psmt-description">4 – 6 Weeks</div>
                </div>
                <div className="ps-meta-box _4">
                  <div className="psmt-title">design</div>
                  <div className="psmt-description">Emma Wilson, Daniel Reed</div>
                </div>
                <div className="ps-meta-box _5">
                  <div className="psmt-title">Category</div>
                  <div className="psmt-description">{category}</div>
                </div>
              </div>
            </div>
            <div className="space-150px responsive"></div>
          </section>
          <section className="bg-dark">
            <div className="tc-content-wrap">
              <div className="tc-content">
                <h2 className="heading white fade-in-up-1">The Challenge</h2>
                <div className="tc-des1 fade-in-up-1">
                  In a crowded digital landscape, the challenge was to create a distinctive visual identity
                  that could capture attention while remaining clear
                </div>
                <img src="/images/port9.webp" loading="eager" alt="TC" className="tc-image fade-zoom-in-3" />
                <div className="tc-des2 fade-in-up-3">
                  The project needed to balance strong creative expression with a seamless digital experience,
                  ensuring every visual element worked together with purpose. Our goal was to move beyond a
                  conventional brand presence and create a system that feels contemporary, memorable.
                </div>
              </div>
            </div>
          </section>
          <section className="ps-section">
            <div className="space-120px responsive"></div>
            <h2 className="psti-title fade-in-up">The Idea</h2>
            <div className="image-auto-play _2">
              <div className="partner-image-list image">
                <img src="/images/port12.webp" loading="eager" alt="imau" className="image-item" />
                <img src="/images/port13.webp" loading="eager" alt="imau" className="image-item" />
                <img src="/images/port14.webp" loading="eager" alt="imau" className="image-item" />
                <img src="/images/port16.webp" loading="eager" alt="imau" className="image-item" />
                <img src="/images/port15.webp" loading="eager" alt="imau" className="image-item" />
              </div>
              <div className="partner-image-list image">
                <img src="/images/port12.webp" loading="eager" alt="imau" className="image-item" />
                <img src="/images/port13.webp" loading="eager" alt="imau" className="image-item" />
                <img src="/images/port14.webp" loading="eager" alt="imau" className="image-item" />
                <img src="/images/port16.webp" loading="eager" alt="imau" className="image-item" />
                <img src="/images/port15.webp" loading="eager" alt="imau" className="image-item" />
              </div>
            </div>
            <div className="psti-description fade-in-up-3">
              We started with a simple idea: create a visual language that feels distinctive, intuitive, and
              full of character.
            </div>
            <div className="psss-overlay"></div>
            <div className="space-140px responsive"></div>
          </section>
          <section>
            <div className="w-layout-blockcontainer container w-container">
              <div className="space-110px responsive"></div>
              <div className="wim">
                <div className="heading-component">
                  <h2 {...{ splittext: '' }} className="heading">
                    Our Approach
                  </h2>
                </div>
                <div className="wim-col-wrap">
                  <div className="wim-col fade-in-up">
                    <div className="wim-title">Understanding What Makes Your Brand</div>
                    <img src="/images/s1.png" loading="lazy" alt="icon" className="wim-image" />
                    <div className="wim-description">
                      We explore your business, audience, competitors, and opportunities to uncover meaningful
                      insights and identify the foundations that can shape.
                    </div>
                  </div>
                  <div className="wim-col _2 fade-in-up-1">
                    <div className="wim-title">Defining a Clear Direction for Growth</div>
                    <img src="/images/s2.png" loading="lazy" alt="icon" className="wim-image" />
                    <div className="wim-description">
                      We turn insights into a clear strategic direction, shaping your positioning, purpose,
                      values, and key messages to create a distinctive point of view.
                    </div>
                  </div>
                  <div className="wim-col _3 fade-in-up-2">
                    <div className="wim-title">Building a Strong Foundation for Growth</div>
                    <img src="/images/s3.png" loading="lazy" alt="icon" className="wim-image" />
                    <div className="wim-description">
                      We bring strategy together into a practical framework that guides communication,
                      creative decisions, and future brand development.
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-150px responsive"></div>
            </div>
          </section>
          <PortfolioSlider currentSlug={slug} />
        </div>
        <SiteFooter currentPath={currentPath} pageId="6a9fe26ea1a780f1be3dbd7b" />
        <SiteMobileNav currentPath={currentPath} />
        <SiteSidebarDrawer socialLinks={[{ href: '#' }, { href: '#' }, { href: '#' }, { href: '#' }]} />
      </div>
    </>
  );
}
