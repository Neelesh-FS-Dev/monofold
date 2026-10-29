import { SiteSidebarDrawer } from '../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteMobileNav } from '../components/layout/SiteMobileNav';
import { SiteHeader } from '../components/layout/SiteHeader';
export default function Portfolio() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/portfolio" />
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
              <img src="/images/port21.webp" loading="lazy" alt="PTT IMG1" className="ptt-img2" />
            </div>
            <div className="ptt-title-wrap">
              <h1 className="heading-page-title">Portfolio</h1>
              <div className="ptt-title-wrap-bottom">
                <div className="ptt-description">
                  Explore our creative work, where bold concepts become distinctive and engaging brand
                  experiences.
                </div>
                <div className="ptt-phone">{'+1 (213) 555-5555 '}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="main-content">
          <div className="space-150px responsive"></div>
          <section className="section-op-scroll">
            <div className="op-scroll _2">
              <div className="opbg _1"></div>
              <div className="opbg _2"></div>
              <div className="opbg _3">
                <div className="opbg-overlay"></div>
              </div>
            </div>
            <div className="op-scroll-content">
              <div
                data-wf--subtitle-slip--variant="color-white"
                className="subtitle-slip subtitle w-variant-c59f5906-e8ab-454f-c89b-beebd4c41610"
              >
                <div className="partner-image-list">
                  <div>our projects — our projects —</div>
                  <div>our projects — our projects —</div>
                  <div>our projects — our projects —</div>
                  <div>our projects — our projects —</div>
                </div>
                <div className="partner-image-list">
                  <div>our projects — our projects —</div>
                  <div>our projects — our projects —</div>
                  <div>our projects — our projects —</div>
                  <div>our projects — our projects —</div>
                </div>
              </div>
              <div className="opsc-title">
                Building distinctive identities where strategy, culture, and visual expression come together
                with purpose.
              </div>
              <a href="#portfolio" className="opsc-btn w-inline-block">
                <div>EXPLORE OUR WORK</div>
                <div className="opsc-btn-icon">
                  <img src="/images/ad-2.svg" loading="lazy" alt="ad" />
                </div>
              </a>
            </div>
          </section>
          <section id="portfolio" className="section-portfolio-list">
            <div className="space-150px responsive"></div>
            <div
              data-current="All"
              data-easing="ease"
              data-duration-in="300"
              data-duration-out="100"
              className="post-tab portfolio w-tabs"
            >
              <div className="tab-wrap-title left w-tab-menu">
                <a data-w-tab="All" className="tab-title w-inline-block w-tab-link w--current">
                  <div>
                    All
                    <br />
                  </div>
                </a>
                <a data-w-tab="All 2" className="tab-title w-inline-block w-tab-link">
                  <div>Innovation</div>
                </a>
                <a data-w-tab="All 3" className="tab-title w-inline-block w-tab-link">
                  <div>Development</div>
                </a>
                <a data-w-tab="All 4" className="tab-title w-inline-block w-tab-link">
                  <div>Art Direction</div>
                </a>
                <a data-w-tab="All 5" className="tab-title w-inline-block w-tab-link">
                  <div>Design</div>
                </a>
              </div>
              <div className="w-tab-content">
                <div data-w-tab="All" className="w-tab-pane w--tab-active">
                  <div className="portfolio-list-wrap w-dyn-list">
                    <div role="list" className="portfolio-list w-dyn-items">
                      <div role="listitem" className="portfolio-item fade-in-up w-dyn-item">
                        <div className="portfolio-item-inner">
                          <a
                            href="/portfolio/crafting-ideas-into-meaningful-digital-experiences"
                            className="ppl-image-wrap w-inline-block"
                          >
                            <img
                              src="/images/port8.webp"
                              loading="lazy"
                              alt="Crafting Ideas Into Meaningful Digital Experiences"
                              sizes="100vw"
                              srcSet="/images/port8-p-500.webp 500w, /images/port8-p-800.webp 800w, /images/port8.webp 1000w"
                              className="ppl-image"
                            />
                            <div className="textb">Image</div>
                          </a>
                          <div className="ppl-content">
                            <div className="ppl-category">
                              <div>Innovation • Development</div>
                            </div>
                            <div className="pplc-bottom">
                              <div className="ppl-title">
                                Crafting Ideas Into Meaningful Digital Experiences
                              </div>
                              <a
                                href="/portfolio/crafting-ideas-into-meaningful-digital-experiences"
                                className="cth-button w-inline-block"
                              >
                                <img loading="lazy" src="/images/arb.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/ARW.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div role="listitem" className="portfolio-item fade-in-up w-dyn-item">
                        <div className="portfolio-item-inner">
                          <a
                            href="/portfolio/shaping-bold-visions-into-distinctive-digital-experiences"
                            className="ppl-image-wrap w-inline-block"
                          >
                            <img
                              src="/images/port7.webp"
                              loading="lazy"
                              alt="Shaping Bold Visions Into Distinctive Digital Experiences"
                              sizes="100vw"
                              srcSet="/images/port7-p-500.webp 500w, /images/port7-p-800.webp 800w, /images/port7.webp 1000w"
                              className="ppl-image"
                            />
                            <div className="textb">Image</div>
                          </a>
                          <div className="ppl-content">
                            <div className="ppl-category">
                              <div>Concept • Experience</div>
                            </div>
                            <div className="pplc-bottom">
                              <div className="ppl-title">
                                Shaping Bold Visions Into Distinctive Digital Experiences
                              </div>
                              <a
                                href="/portfolio/shaping-bold-visions-into-distinctive-digital-experiences"
                                className="cth-button w-inline-block"
                              >
                                <img loading="lazy" src="/images/arb.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/ARW.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div role="listitem" className="portfolio-item fade-in-up w-dyn-item">
                        <div className="portfolio-item-inner">
                          <a
                            href="/portfolio/creating-visual-stories-that-make-brands-memorable"
                            className="ppl-image-wrap w-inline-block"
                          >
                            <img
                              src="/images/port6.webp"
                              loading="lazy"
                              alt="Creating Visual Stories That Make Brands Memorable"
                              sizes="100vw"
                              srcSet="/images/port6-p-500.webp 500w, /images/port6-p-800.webp 800w, /images/port6.webp 1000w"
                              className="ppl-image"
                            />
                            <div className="textb">Image</div>
                          </a>
                          <div className="ppl-content">
                            <div className="ppl-category">
                              <div>Creative • Technology</div>
                            </div>
                            <div className="pplc-bottom">
                              <div className="ppl-title">
                                Creating Visual Stories That Make Brands Memorable
                              </div>
                              <a
                                href="/portfolio/creating-visual-stories-that-make-brands-memorable"
                                className="cth-button w-inline-block"
                              >
                                <img loading="lazy" src="/images/arb.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/ARW.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div role="listitem" className="portfolio-item fade-in-up w-dyn-item">
                        <div className="portfolio-item-inner">
                          <a
                            href="/portfolio/turning-ideas-into-meaningful-digital-experiences"
                            className="ppl-image-wrap w-inline-block"
                          >
                            <img
                              src="/images/port5.webp"
                              loading="lazy"
                              alt="Turning Ideas Into Meaningful Digital Experiences"
                              sizes="100vw"
                              srcSet="/images/port5-p-500.webp 500w, /images/port5-p-800.webp 800w, /images/port5.webp 1000w"
                              className="ppl-image"
                            />
                            <div className="textb">Image</div>
                          </a>
                          <div className="ppl-content">
                            <div className="ppl-category">
                              <div>Art Direction • Design</div>
                            </div>
                            <div className="pplc-bottom">
                              <div className="ppl-title">
                                Turning Ideas Into Meaningful Digital Experiences
                              </div>
                              <a
                                href="/portfolio/turning-ideas-into-meaningful-digital-experiences"
                                className="cth-button w-inline-block"
                              >
                                <img loading="lazy" src="/images/arb.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/ARW.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div role="listitem" className="portfolio-item fade-in-up w-dyn-item">
                        <div className="portfolio-item-inner">
                          <a
                            href="/portfolio/designing-digital-experiences-beyond-the-expected"
                            className="ppl-image-wrap w-inline-block"
                          >
                            <img
                              src="/images/port4.webp"
                              loading="lazy"
                              alt="Designing Digital Experiences Beyond The Expected"
                              sizes="100vw"
                              srcSet="/images/port4-p-500.webp 500w, /images/port4-p-800.webp 800w, /images/port4.webp 1000w"
                              className="ppl-image"
                            />
                            <div className="textb">Image</div>
                          </a>
                          <div className="ppl-content">
                            <div className="ppl-category">
                              <div>Digital • Experience</div>
                            </div>
                            <div className="pplc-bottom">
                              <div className="ppl-title">
                                Designing Digital Experiences Beyond The Expected
                              </div>
                              <a
                                href="/portfolio/designing-digital-experiences-beyond-the-expected"
                                className="cth-button w-inline-block"
                              >
                                <img loading="lazy" src="/images/arb.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/ARW.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div role="listitem" className="portfolio-item fade-in-up w-dyn-item">
                        <div className="portfolio-item-inner">
                          <a
                            href="/portfolio/from-creative-thinking-to-lasting-visual-impact"
                            className="ppl-image-wrap w-inline-block"
                          >
                            <img
                              src="/images/port3.webp"
                              loading="lazy"
                              alt="From Creative Thinking To Lasting Visual Impact"
                              sizes="100vw"
                              srcSet="/images/port3-p-500.webp 500w, /images/port3-p-800.webp 800w, /images/port3.webp 1000w"
                              className="ppl-image"
                            />
                            <div className="textb">Image</div>
                          </a>
                          <div className="ppl-content">
                            <div className="ppl-category">
                              <div>Innovation • Development</div>
                            </div>
                            <div className="pplc-bottom">
                              <div className="ppl-title">From Creative Thinking To Lasting Visual Impact</div>
                              <a
                                href="/portfolio/from-creative-thinking-to-lasting-visual-impact"
                                className="cth-button w-inline-block"
                              >
                                <img loading="lazy" src="/images/arb.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/ARW.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-w-tab="All 2" className="w-tab-pane">
                  <div className="portfolio-list-wrap w-dyn-list">
                    <div role="list" className="portfolio-list w-dyn-items">
                      <div role="listitem" className="portfolio-item w-dyn-item">
                        <div className="portfolio-item-inner">
                          <div className="ppl-image-wrap">
                            <img
                              src="/images/port3.webp"
                              loading="lazy"
                              alt="From Creative Thinking To Lasting Visual Impact"
                              sizes="100vw"
                              srcSet="/images/port3-p-500.webp 500w, /images/port3-p-800.webp 800w, /images/port3.webp 1000w"
                              className="ppl-image"
                            />
                          </div>
                          <div className="ppl-content">
                            <div className="ppl-category">
                              <div>Innovation • Development</div>
                            </div>
                            <div className="pplc-bottom">
                              <div className="ppl-title">From Creative Thinking To Lasting Visual Impact</div>
                              <a
                                href="/portfolio/from-creative-thinking-to-lasting-visual-impact"
                                className="cth-button w-inline-block"
                              >
                                <img loading="lazy" src="/images/arb.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/ARW.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div role="listitem" className="portfolio-item w-dyn-item">
                        <div className="portfolio-item-inner">
                          <div className="ppl-image-wrap">
                            <img
                              src="/images/port8.webp"
                              loading="lazy"
                              alt="Crafting Ideas Into Meaningful Digital Experiences"
                              sizes="100vw"
                              srcSet="/images/port8-p-500.webp 500w, /images/port8-p-800.webp 800w, /images/port8.webp 1000w"
                              className="ppl-image"
                            />
                          </div>
                          <div className="ppl-content">
                            <div className="ppl-category">
                              <div>Innovation • Development</div>
                            </div>
                            <div className="pplc-bottom">
                              <div className="ppl-title">
                                Crafting Ideas Into Meaningful Digital Experiences
                              </div>
                              <a
                                href="/portfolio/crafting-ideas-into-meaningful-digital-experiences"
                                className="cth-button w-inline-block"
                              >
                                <img loading="lazy" src="/images/arb.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/ARW.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-w-tab="All 3" className="w-tab-pane">
                  <div className="portfolio-list-wrap w-dyn-list">
                    <div role="list" className="portfolio-list w-dyn-items">
                      <div role="listitem" className="portfolio-item w-dyn-item">
                        <div className="portfolio-item-inner">
                          <div className="ppl-image-wrap">
                            <img
                              src="/images/port7.webp"
                              loading="lazy"
                              alt="Shaping Bold Visions Into Distinctive Digital Experiences"
                              sizes="100vw"
                              srcSet="/images/port7-p-500.webp 500w, /images/port7-p-800.webp 800w, /images/port7.webp 1000w"
                              className="ppl-image"
                            />
                          </div>
                          <div className="ppl-content">
                            <div className="ppl-category">
                              <div>Concept • Experience</div>
                            </div>
                            <div className="pplc-bottom">
                              <div className="ppl-title">
                                Shaping Bold Visions Into Distinctive Digital Experiences
                              </div>
                              <a
                                href="/portfolio/shaping-bold-visions-into-distinctive-digital-experiences"
                                className="cth-button w-inline-block"
                              >
                                <img loading="lazy" src="/images/arb.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/ARW.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div role="listitem" className="portfolio-item w-dyn-item">
                        <div className="portfolio-item-inner">
                          <div className="ppl-image-wrap">
                            <img
                              src="/images/port6.webp"
                              loading="lazy"
                              alt="Creating Visual Stories That Make Brands Memorable"
                              sizes="100vw"
                              srcSet="/images/port6-p-500.webp 500w, /images/port6-p-800.webp 800w, /images/port6.webp 1000w"
                              className="ppl-image"
                            />
                          </div>
                          <div className="ppl-content">
                            <div className="ppl-category">
                              <div>Creative • Technology</div>
                            </div>
                            <div className="pplc-bottom">
                              <div className="ppl-title">
                                Creating Visual Stories That Make Brands Memorable
                              </div>
                              <a
                                href="/portfolio/creating-visual-stories-that-make-brands-memorable"
                                className="cth-button w-inline-block"
                              >
                                <img loading="lazy" src="/images/arb.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/ARW.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-w-tab="All 4" className="w-tab-pane">
                  <div className="portfolio-list-wrap w-dyn-list">
                    <div role="list" className="portfolio-list w-dyn-items">
                      <div role="listitem" className="portfolio-item w-dyn-item">
                        <div className="portfolio-item-inner">
                          <div className="ppl-image-wrap">
                            <img
                              src="/images/port4.webp"
                              loading="lazy"
                              alt="Designing Digital Experiences Beyond The Expected"
                              sizes="100vw"
                              srcSet="/images/port4-p-500.webp 500w, /images/port4-p-800.webp 800w, /images/port4.webp 1000w"
                              className="ppl-image"
                            />
                          </div>
                          <div className="ppl-content">
                            <div className="ppl-category">
                              <div>Digital • Experience</div>
                            </div>
                            <div className="pplc-bottom">
                              <div className="ppl-title">
                                Designing Digital Experiences Beyond The Expected
                              </div>
                              <a
                                href="/portfolio/designing-digital-experiences-beyond-the-expected"
                                className="cth-button w-inline-block"
                              >
                                <img loading="lazy" src="/images/arb.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/ARW.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div role="listitem" className="portfolio-item w-dyn-item">
                        <div className="portfolio-item-inner">
                          <div className="ppl-image-wrap">
                            <img
                              src="/images/port5.webp"
                              loading="lazy"
                              alt="Turning Ideas Into Meaningful Digital Experiences"
                              sizes="100vw"
                              srcSet="/images/port5-p-500.webp 500w, /images/port5-p-800.webp 800w, /images/port5.webp 1000w"
                              className="ppl-image"
                            />
                          </div>
                          <div className="ppl-content">
                            <div className="ppl-category">
                              <div>Art Direction • Design</div>
                            </div>
                            <div className="pplc-bottom">
                              <div className="ppl-title">
                                Turning Ideas Into Meaningful Digital Experiences
                              </div>
                              <a
                                href="/portfolio/turning-ideas-into-meaningful-digital-experiences"
                                className="cth-button w-inline-block"
                              >
                                <img loading="lazy" src="/images/arb.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/ARW.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-w-tab="All 5" className="w-tab-pane">
                  <div className="portfolio-list-wrap w-dyn-list">
                    <div role="list" className="portfolio-list w-dyn-items">
                      <div role="listitem" className="portfolio-item w-dyn-item">
                        <div className="portfolio-item-inner">
                          <div className="ppl-image-wrap">
                            <img
                              src="/images/port6.webp"
                              loading="lazy"
                              alt="Creating Visual Stories That Make Brands Memorable"
                              sizes="100vw"
                              srcSet="/images/port6-p-500.webp 500w, /images/port6-p-800.webp 800w, /images/port6.webp 1000w"
                              className="ppl-image"
                            />
                          </div>
                          <div className="ppl-content">
                            <div className="ppl-category">
                              <div>Creative • Technology</div>
                            </div>
                            <div className="pplc-bottom">
                              <div className="ppl-title">
                                Creating Visual Stories That Make Brands Memorable
                              </div>
                              <a
                                href="/portfolio/creating-visual-stories-that-make-brands-memorable"
                                className="cth-button w-inline-block"
                              >
                                <img loading="lazy" src="/images/arb.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/ARW.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div role="listitem" className="portfolio-item w-dyn-item">
                        <div className="portfolio-item-inner">
                          <div className="ppl-image-wrap">
                            <img
                              src="/images/port4.webp"
                              loading="lazy"
                              alt="Designing Digital Experiences Beyond The Expected"
                              sizes="100vw"
                              srcSet="/images/port4-p-500.webp 500w, /images/port4-p-800.webp 800w, /images/port4.webp 1000w"
                              className="ppl-image"
                            />
                          </div>
                          <div className="ppl-content">
                            <div className="ppl-category">
                              <div>Digital • Experience</div>
                            </div>
                            <div className="pplc-bottom">
                              <div className="ppl-title">
                                Designing Digital Experiences Beyond The Expected
                              </div>
                              <a
                                href="/portfolio/designing-digital-experiences-beyond-the-expected"
                                className="cth-button w-inline-block"
                              >
                                <img loading="lazy" src="/images/arb.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/ARW.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div role="listitem" className="portfolio-item w-dyn-item">
                        <div className="portfolio-item-inner">
                          <div className="ppl-image-wrap">
                            <img
                              src="/images/port3.webp"
                              loading="lazy"
                              alt="From Creative Thinking To Lasting Visual Impact"
                              sizes="100vw"
                              srcSet="/images/port3-p-500.webp 500w, /images/port3-p-800.webp 800w, /images/port3.webp 1000w"
                              className="ppl-image"
                            />
                          </div>
                          <div className="ppl-content">
                            <div className="ppl-category">
                              <div>Innovation • Development</div>
                            </div>
                            <div className="pplc-bottom">
                              <div className="ppl-title">From Creative Thinking To Lasting Visual Impact</div>
                              <a
                                href="/portfolio/from-creative-thinking-to-lasting-visual-impact"
                                className="cth-button w-inline-block"
                              >
                                <img loading="lazy" src="/images/arb.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/ARW.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-150px responsive"></div>
          </section>
        </div>
        <SiteFooter currentPath="/portfolio" pageId="6aa0ce688e5d116637d569bd" />
        <SiteMobileNav currentPath="/portfolio" />
        <SiteSidebarDrawer socialLinks={[{ href: '#' }, { href: '#' }, { href: '#' }, { href: '#' }]} />
      </div>
    </>
  );
}
