import { Button } from '../ui/Button';
import { SiteSidebarDrawer } from '../layout/SiteSidebarDrawer';
import { SiteFooter } from '../layout/SiteFooter';
import { SiteMobileNav } from '../layout/SiteMobileNav';
import { SiteHeader } from '../layout/SiteHeader';

const SERVICE_PAGE_ID = '6a9fe26ea1a780f1be3dbd79';

interface ServicePageProps {
  slug: string;
  title: string;
}

export default function ServicePage({ slug, title }: ServicePageProps) {
  const currentPath = `/services/${slug}`;

  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath={currentPath} />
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
              <img src="/images/sv10.webp" loading="lazy" alt="PTT IMG1" className="ptt-img1" />
              <img src="/images/p2.webp" loading="lazy" alt="PTT IMG1" className="ptt-img2" />
            </div>
            <div className="ptt-title-wrap">
              <h1 className="heading-page-title">{title}</h1>
              <div className="ptt-title-wrap-bottom">
                <div className="ptt-description">
                  Present your creative services with clear details, thoughtful solutions, and distinctive
                  expertise.
                </div>
                <div className="ptt-phone">{'+1 (213) 555-5555 '}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="main-content">
          <section>
            <div className="space-140px responsive"></div>
            <div className="w-layout-blockcontainer container w-container">
              <div className="ss1">
                <div className="ss1-col">
                  <h2 {...{ splittext: '' }} className="heading sptop">
                    Building Brands With Clarity, Purpose & Direction.
                  </h2>
                </div>
                <div className="ss1-col _2">
                  <div className="ss-rt fade-in-right-2 w-richtext">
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
                <div className="ss1-col _3 fade-in-up-2">
                  <div className="image-auto-play">
                    <div className="image-list-hover">
                      <div className="image-list-hover-wrap">
                        <img src="/images/sv3.webp" loading="lazy" alt="imau" className="image-item _1" />
                      </div>
                      <div className="image-list-hover-wrap">
                        <img src="/images/sv4.webp" loading="lazy" alt="imau" className="image-item _2" />
                      </div>
                      <div className="image-list-hover-wrap">
                        <img src="/images/sv5.webp" loading="lazy" alt="imau" className="image-item _1" />
                      </div>
                      <div className="image-list-hover-wrap">
                        <img src="/images/sv6.webp" loading="lazy" alt="imau" className="image-item _2" />
                      </div>
                      <div className="image-list-hover-wrap">
                        <img src="/images/sv7.webp" loading="lazy" alt="imau" className="image-item _1" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-140px responsive"></div>
          </section>
          <section className="bg-gray">
            <div className="space-140px responsive"></div>
            <div className="w-layout-blockcontainer container w-container">
              <div data-wf--subtitle-slip--variant="base" className="subtitle-slip subtitle">
                <div className="partner-image-list">
                  <div>{'SERVICE INCLUDED \u2014 SERVICE INCLUDED \u2014 '}</div>
                  <div>{'SERVICE INCLUDED \u2014 SERVICE INCLUDED \u2014 '}</div>
                  <div>{'SERVICE INCLUDED \u2014 SERVICE INCLUDED \u2014 '}</div>
                  <div>{'SERVICE INCLUDED \u2014 SERVICE INCLUDED \u2014 '}</div>
                </div>
                <div className="partner-image-list">
                  <div>{'SERVICE INCLUDED \u2014 SERVICE INCLUDED \u2014 '}</div>
                  <div>{'SERVICE INCLUDED \u2014 SERVICE INCLUDED \u2014 '}</div>
                  <div>{'SERVICE INCLUDED \u2014 SERVICE INCLUDED \u2014 '}</div>
                  <div>{'SERVICE INCLUDED \u2014 SERVICE INCLUDED \u2014 '}</div>
                </div>
              </div>
              <div className="si-top">
                <div className="si-left">
                  <h2 {...{ splittext: '' }} className="heading">
                    Everything Needed To Build A Stronger Brand.
                  </h2>
                </div>
                <div className="si-right">
                  <div className="fade-in-right-2">
                    We bring together research, positioning, messaging, and creative direction to give your
                    brand a clear foundation.
                  </div>
                </div>
              </div>
              <div className="ss-wrap-icb">
                <div className="ss-icb fade-zoom-in">
                  <div className="ss-icon-wrap">
                    <img src="/images/ic11.svg" loading="lazy" alt="Icb" className="ssicb-icon _1" />
                    <img src="/images/ic12.svg" loading="lazy" alt="Icb" className="ssicb-icon _2" />
                  </div>
                  <div className="ssicb-space-hover"></div>
                  <div className="ssicb-title">Understanding Brands From Every Angle</div>
                  <div className="ssicb-wrap-description">
                    <div className="ssicb-description">
                      We explore your audience, market, competitors, and wider landscape to uncover valuable
                      insights.
                    </div>
                  </div>
                </div>
                <div className="ss-icb fade-zoom-in-2">
                  <div className="ss-icon-wrap">
                    <img src="/images/ic21.svg" loading="lazy" alt="Icb" className="ssicb-icon _1" />
                    <img src="/images/ic22.svg" loading="lazy" alt="Icb" className="ssicb-icon _2" />
                  </div>
                  <div className="ssicb-space-hover"></div>
                  <div className="ssicb-title">Defining A Clear Brand Direction</div>
                  <div className="ssicb-wrap-description">
                    <div className="ssicb-description">
                      We establish a precise strategy, aligning your goals with impactful messaging to guide
                      future growth.
                    </div>
                  </div>
                </div>
                <div className="ss-icb fade-zoom-in-4">
                  <div className="ss-icon-wrap">
                    <img src="/images/ic31.svg" loading="lazy" alt="Icb" className="ssicb-icon _1" />
                    <img src="/images/ic32.svg" loading="lazy" alt="Icb" className="ssicb-icon _2" />
                  </div>
                  <div className="ssicb-space-hover"></div>
                  <div className="ssicb-title">Building A Stronger Brand Identity</div>
                  <div className="ssicb-wrap-description">
                    <div className="ssicb-description">
                      We design a cohesive visual style and unique brand voice that connects deeply with
                      customers.
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-150px responsive"></div>
          </section>
          <section className="bg-dark">
            <div className="space-150px responsive"></div>
            <div className="w-layout-blockcontainer container w-container">
              <div className="aa-wrap">
                <div className="aa-left">
                  <div
                    data-wf--subtitle-slip--variant="color-white"
                    className="subtitle-slip subtitle w-variant-c59f5906-e8ab-454f-c89b-beebd4c41610"
                  >
                    <div className="partner-image-list">
                      <div>{'OUR APPROACH \u2014 OUR APPROACH \u2014 '}</div>
                      <div>{'OUR APPROACH \u2014 OUR APPROACH \u2014 '}</div>
                      <div>{'OUR APPROACH \u2014 OUR APPROACH \u2014 '}</div>
                      <div>{'OUR APPROACH \u2014 OUR APPROACH \u2014 '}</div>
                    </div>
                    <div className="partner-image-list">
                      <div>{'OUR APPROACH \u2014 OUR APPROACH \u2014 '}</div>
                      <div>{'OUR APPROACH \u2014 OUR APPROACH \u2014 '}</div>
                      <div>{'OUR APPROACH \u2014 OUR APPROACH \u2014 '}</div>
                      <div>{'OUR APPROACH \u2014 OUR APPROACH \u2014 '}</div>
                    </div>
                  </div>
                </div>
                <div className="aa-right">
                  <h2 {...{ splittext: '' }} className="heading white">
                    From Insight to Impact
                  </h2>
                </div>
              </div>
              <div className="oa-wrap">
                <div className="oa-image">
                  <div className="oa-image-list">
                    <img src="/images/sv8.webp" loading="lazy" alt="OA" className="oa-img _1" />
                    <img src="/images/sv9.webp" loading="lazy" alt="OA" className="oa-img _2 inlist" />
                    <img src="/images/sv10.webp" loading="lazy" alt="OA" className="oa-img _3 inlist" />
                    <img src="/images/sv11.webp" loading="lazy" alt="OA" className="oa-img _4 inlist" />
                  </div>
                  <img src="/images/sv8.webp" loading="lazy" alt="OA" className="oa-img s" />
                  <img src="/images/sv10.webp" loading="lazy" alt="OA" className="oa-img-out _2" />
                  <img src="/images/sv9.webp" loading="lazy" alt="OA" className="oa-img-3 _3" />
                  <img src="/images/sv11.webp" loading="lazy" alt="OA" className="oa-img-4 _4" />
                </div>
                <div className="oa-content">
                  <div className="oa-item _1">
                    <div className="oa-icon">
                      <img src="/images/1.svg" loading="lazy" alt="oa Icon" />
                    </div>
                    <div>Understand The Brand</div>
                  </div>
                  <div className="oa-item _2">
                    <div className="oa-icon">
                      <img src="/images/2.svg" loading="lazy" alt="oa Icon" />
                    </div>
                    <div>Find the Right Direction</div>
                  </div>
                  <div className="oa-item _3">
                    <div className="oa-icon">
                      <img src="/images/3.svg" loading="lazy" alt="oa Icon" />
                    </div>
                    <div>Turn Ideas Into Work</div>
                  </div>
                  <div className="oa-item last _4">
                    <div className="oa-icon">
                      <img src="/images/4.svg" loading="lazy" alt="oa Icon" />
                    </div>
                    <div>Refine Every Detail</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-150px responsive"></div>
          </section>
          <section>
            <div className="w-layout-blockcontainer container w-container">
              <div className="space-150px responsive"></div>
              <div className="wim">
                <div data-wf--heading-component--variant="base" className="heading-component">
                  <div className="subtitle-slip subtitle">
                    <div className="partner-image-list">
                      <div>{'WHY IT MATTERS \u2014 WHY IT MATTERS \u2014 '}</div>
                      <div>{'WHY IT MATTERS \u2014 WHY IT MATTERS \u2014 '}</div>
                      <div>{'WHY IT MATTERS \u2014 WHY IT MATTERS \u2014 '}</div>
                      <div>{'WHY IT MATTERS \u2014 WHY IT MATTERS \u2014 '}</div>
                    </div>
                    <div className="partner-image-list">
                      <div>{'WHY IT MATTERS \u2014 WHY IT MATTERS \u2014 '}</div>
                      <div>{'WHY IT MATTERS \u2014 WHY IT MATTERS \u2014 '}</div>
                      <div>{'WHY IT MATTERS \u2014 WHY IT MATTERS \u2014 '}</div>
                      <div>{'WHY IT MATTERS \u2014 WHY IT MATTERS \u2014 '}</div>
                    </div>
                  </div>
                  <h2 {...{ splittext: '' }} className="heading">
                    Why A Clear Strategy Matters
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
          <section className="bgp-in-sv">
            <div className="wrap-text-slip">
              <div className="text-slip big">
                <div className="text-slip-big">{' - featured project'}</div>
                <div className="text-slip-big">{' - featured project'}</div>
              </div>
            </div>
            <div className="w-layout-blockcontainer container w-container">
              <div
                data-delay="4000"
                data-animation="slide"
                className="portfolio-slider-2 w-slider"
                data-autoplay="false"
                data-easing="ease"
                data-hide-arrows="false"
                data-disable-swipe="false"
                data-autoplay-limit="0"
                data-nav-spacing="30"
                data-duration="500"
                data-infinite="true"
              >
                <div className="portfolio-slider-mask-2 w-slider-mask">
                  <div className="p-item w-slide">
                    <div data-wf--portfolio-style-one--variant="style-2" className="w-dyn-list">
                      <div role="list" className="w-dyn-items">
                        <div role="listitem" className="w-dyn-item">
                          <div className="portfolio-slider-inner">
                            <div className="ps-image-wrap">
                              <div className="ps-overlay-image"></div>
                              <img
                                loading="eager"
                                src="/images/port8.webp"
                                alt=""
                                sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                                srcSet="/images/port8-p-500.webp 500w, /images/port8-p-800.webp 800w, /images/port8.webp 1000w"
                                className="ps-image"
                              />
                              <div className="ps-category w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                <div>Innovation • Development</div>
                              </div>
                              <a
                                href="/portfolio/crafting-ideas-into-meaningful-digital-experiences"
                                className="link-box w-inline-block"
                              >
                                <div>linkbox</div>
                              </a>
                              <a
                                href="/portfolio/crafting-ideas-into-meaningful-digital-experiences"
                                className="pii-button w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952 w-inline-block"
                              >
                                <img loading="lazy" src="/images/alr.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/alr.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                            <div className="ps-content-wrap">
                              <div className="ps-title w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                Crafting Ideas Into Meaningful Digital Experiences
                              </div>
                              <div className="ps-wrap-button w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                <Button
                                  href="/portfolio/crafting-ideas-into-meaningful-digital-experiences"
                                  label="View more"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-item w-slide">
                    <div data-wf--portfolio-style-one--variant="style-2" className="w-dyn-list">
                      <div role="list" className="w-dyn-items">
                        <div role="listitem" className="w-dyn-item">
                          <div className="portfolio-slider-inner">
                            <div className="ps-image-wrap">
                              <div className="ps-overlay-image"></div>
                              <img
                                loading="eager"
                                src="/images/port7.webp"
                                alt=""
                                sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                                srcSet="/images/port7-p-500.webp 500w, /images/port7-p-800.webp 800w, /images/port7.webp 1000w"
                                className="ps-image"
                              />
                              <div className="ps-category w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                <div>Concept • Experience</div>
                              </div>
                              <a
                                href="/portfolio/shaping-bold-visions-into-distinctive-digital-experiences"
                                className="link-box w-inline-block"
                              >
                                <div>linkbox</div>
                              </a>
                              <a
                                href="/portfolio/shaping-bold-visions-into-distinctive-digital-experiences"
                                className="pii-button w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952 w-inline-block"
                              >
                                <img loading="lazy" src="/images/alr.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/alr.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                            <div className="ps-content-wrap">
                              <div className="ps-title w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                Shaping Bold Visions Into Distinctive Digital Experiences
                              </div>
                              <div className="ps-wrap-button w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                <Button
                                  href="/portfolio/shaping-bold-visions-into-distinctive-digital-experiences"
                                  label="View more"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-item w-slide">
                    <div data-wf--portfolio-style-one--variant="style-2" className="w-dyn-list">
                      <div role="list" className="w-dyn-items">
                        <div role="listitem" className="w-dyn-item">
                          <div className="portfolio-slider-inner">
                            <div className="ps-image-wrap">
                              <div className="ps-overlay-image"></div>
                              <img
                                loading="eager"
                                src="/images/port6.webp"
                                alt=""
                                sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                                srcSet="/images/port6-p-500.webp 500w, /images/port6-p-800.webp 800w, /images/port6.webp 1000w"
                                className="ps-image"
                              />
                              <div className="ps-category w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                <div>Creative • Technology</div>
                              </div>
                              <a
                                href="/portfolio/creating-visual-stories-that-make-brands-memorable"
                                className="link-box w-inline-block"
                              >
                                <div>linkbox</div>
                              </a>
                              <a
                                href="/portfolio/creating-visual-stories-that-make-brands-memorable"
                                className="pii-button w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952 w-inline-block"
                              >
                                <img loading="lazy" src="/images/alr.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/alr.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                            <div className="ps-content-wrap">
                              <div className="ps-title w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                Creating Visual Stories That Make Brands Memorable
                              </div>
                              <div className="ps-wrap-button w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                <Button
                                  href="/portfolio/creating-visual-stories-that-make-brands-memorable"
                                  label="View more"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-item w-slide">
                    <div data-wf--portfolio-style-one--variant="style-2" className="w-dyn-list">
                      <div role="list" className="w-dyn-items">
                        <div role="listitem" className="w-dyn-item">
                          <div className="portfolio-slider-inner">
                            <div className="ps-image-wrap">
                              <div className="ps-overlay-image"></div>
                              <img
                                loading="eager"
                                src="/images/port5.webp"
                                alt=""
                                sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                                srcSet="/images/port5-p-500.webp 500w, /images/port5-p-800.webp 800w, /images/port5.webp 1000w"
                                className="ps-image"
                              />
                              <div className="ps-category w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                <div>Art Direction • Design</div>
                              </div>
                              <a
                                href="/portfolio/turning-ideas-into-meaningful-digital-experiences"
                                className="link-box w-inline-block"
                              >
                                <div>linkbox</div>
                              </a>
                              <a
                                href="/portfolio/turning-ideas-into-meaningful-digital-experiences"
                                className="pii-button w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952 w-inline-block"
                              >
                                <img loading="lazy" src="/images/alr.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/alr.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                            <div className="ps-content-wrap">
                              <div className="ps-title w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                Turning Ideas Into Meaningful Digital Experiences
                              </div>
                              <div className="ps-wrap-button w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                <Button
                                  href="/portfolio/turning-ideas-into-meaningful-digital-experiences"
                                  label="View more"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-item w-slide">
                    <div data-wf--portfolio-style-one--variant="style-2" className="w-dyn-list">
                      <div role="list" className="w-dyn-items">
                        <div role="listitem" className="w-dyn-item">
                          <div className="portfolio-slider-inner">
                            <div className="ps-image-wrap">
                              <div className="ps-overlay-image"></div>
                              <img
                                loading="eager"
                                src="/images/port4.webp"
                                alt=""
                                sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                                srcSet="/images/port4-p-500.webp 500w, /images/port4-p-800.webp 800w, /images/port4.webp 1000w"
                                className="ps-image"
                              />
                              <div className="ps-category w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                <div>Digital • Experience</div>
                              </div>
                              <a
                                href="/portfolio/designing-digital-experiences-beyond-the-expected"
                                className="link-box w-inline-block"
                              >
                                <div>linkbox</div>
                              </a>
                              <a
                                href="/portfolio/designing-digital-experiences-beyond-the-expected"
                                className="pii-button w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952 w-inline-block"
                              >
                                <img loading="lazy" src="/images/alr.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/alr.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                            <div className="ps-content-wrap">
                              <div className="ps-title w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                Designing Digital Experiences Beyond The Expected
                              </div>
                              <div className="ps-wrap-button w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                <Button
                                  href="/portfolio/designing-digital-experiences-beyond-the-expected"
                                  label="View more"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-item w-slide">
                    <div data-wf--portfolio-style-one--variant="style-2" className="w-dyn-list">
                      <div role="list" className="w-dyn-items">
                        <div role="listitem" className="w-dyn-item">
                          <div className="portfolio-slider-inner">
                            <div className="ps-image-wrap">
                              <div className="ps-overlay-image"></div>
                              <img
                                loading="eager"
                                src="/images/port3.webp"
                                alt=""
                                sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                                srcSet="/images/port3-p-500.webp 500w, /images/port3-p-800.webp 800w, /images/port3.webp 1000w"
                                className="ps-image"
                              />
                              <div className="ps-category w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                <div>Innovation • Development</div>
                              </div>
                              <a
                                href="/portfolio/from-creative-thinking-to-lasting-visual-impact"
                                className="link-box w-inline-block"
                              >
                                <div>linkbox</div>
                              </a>
                              <a
                                href="/portfolio/from-creative-thinking-to-lasting-visual-impact"
                                className="pii-button w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952 w-inline-block"
                              >
                                <img loading="lazy" src="/images/alr.svg" alt="ARU" className="au1" />
                                <img loading="lazy" src="/images/alr.svg" alt="ARU" className="au2" />
                              </a>
                            </div>
                            <div className="ps-content-wrap">
                              <div className="ps-title w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                From Creative Thinking To Lasting Visual Impact
                              </div>
                              <div className="ps-wrap-button w-variant-82f8f72b-0f69-405e-bdab-72d4d7445952">
                                <Button
                                  href="/portfolio/from-creative-thinking-to-lasting-visual-impact"
                                  label="View more"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="left-arrow-3 w-slider-arrow-left">
                  <div className="w-icon-slider-left"></div>
                </div>
                <div className="right-arrow-3 w-slider-arrow-right">
                  <div className="w-icon-slider-right"></div>
                </div>
                <div className="slide-nav-3 w-slider-nav w-shadow w-round"></div>
              </div>
            </div>
            <div className="space-130px responsive"></div>
          </section>
          <section className="hth-section">
            <div className="hth-title">
              <div data-wf--heading-component--variant="base" className="heading-component">
                <div className="subtitle-slip subtitle">
                  <div className="partner-image-list">
                    <div>Here to Help — Here to Help —</div>
                    <div>Here to Help — Here to Help —</div>
                    <div>Here to Help — Here to Help —</div>
                    <div>Here to Help — Here to Help —</div>
                  </div>
                  <div className="partner-image-list">
                    <div>Here to Help — Here to Help —</div>
                    <div>Here to Help — Here to Help —</div>
                    <div>Here to Help — Here to Help —</div>
                    <div>Here to Help — Here to Help —</div>
                  </div>
                </div>
                <h2 {...{ splittext: '' }} className="heading">
                  What You Need To Know
                </h2>
              </div>
            </div>
            <img
              src="/images/dot.webp"
              loading="lazy"
              sizes="(max-width: 1919px) 100vw, 1920px"
              srcSet="/images/dot-p-500.webp 500w, /images/dot-p-800.webp 800w, /images/dot-p-1080.webp 1080w, /images/dot.webp 1920w"
              alt="dot"
              className="dot-bg"
            />
            <div className="hth-faqs">
              <div className="faqs-item-1 _1">
                <div
                  data-wf--accordion-item--variant="background-color-2"
                  data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                  data-wf-variant-state="c45ad5af-8b9b-f26f-8e8b-2d16cce0d565"
                  className="accordion-item w-variant-c45ad5af-8b9b-f26f-8e8b-2d16cce0d565"
                >
                  <div className="accordion-item-inner">
                    <div className="bg-acc"></div>
                    <div className="accordion-header accordion-action1 w-variant-c45ad5af-8b9b-f26f-8e8b-2d16cce0d565">
                      <div className="step w-variant-c45ad5af-8b9b-f26f-8e8b-2d16cce0d565">
                        <div>
                          01
                          <br
                            data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                            data-wf-variant-state="base"
                          />
                        </div>
                      </div>
                      <div className="accordion-title w-variant-c45ad5af-8b9b-f26f-8e8b-2d16cce0d565">
                        How do we get started?
                      </div>
                      <div className="accordion-icon">
                        <div className="accordion-icon-plus _1"></div>
                        <div className="accordion-icon-plus _2"></div>
                      </div>
                    </div>
                    <div className="accordion-content w-variant-c45ad5af-8b9b-f26f-8e8b-2d16cce0d565">
                      <div className="accordion-content-inner w-variant-c45ad5af-8b9b-f26f-8e8b-2d16cce0d565">
                        <div>
                          We keep you involved at key stages, sharing progress, gathering feedback, and making
                          sure the creative direction stays aligned with your goals, expectations, and overall
                          vision.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="faqs-item-1 _2">
                <div
                  data-wf--accordion-item--variant="background-color-3"
                  data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                  data-wf-variant-state="1502dfa8-2591-4f9e-7a34-1147b76028c8"
                  className="accordion-item w-variant-1502dfa8-2591-4f9e-7a34-1147b76028c8"
                >
                  <div className="accordion-item-inner">
                    <div className="bg-acc"></div>
                    <div className="accordion-header accordion-action1 w-variant-1502dfa8-2591-4f9e-7a34-1147b76028c8">
                      <div className="step w-variant-1502dfa8-2591-4f9e-7a34-1147b76028c8">
                        <div>
                          01
                          <br
                            data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                            data-wf-variant-state="base"
                          />
                        </div>
                      </div>
                      <div className="accordion-title w-variant-1502dfa8-2591-4f9e-7a34-1147b76028c8">
                        What services do you offer?
                      </div>
                      <div className="accordion-icon">
                        <div className="accordion-icon-plus _1"></div>
                        <div className="accordion-icon-plus _2"></div>
                      </div>
                    </div>
                    <div className="accordion-content w-variant-1502dfa8-2591-4f9e-7a34-1147b76028c8">
                      <div className="accordion-content-inner w-variant-1502dfa8-2591-4f9e-7a34-1147b76028c8">
                        <div>
                          Yes, we work with clients remotely through clear communication, regular updates, and
                          collaborative tools, making it easy to stay connected throughout every stage of the
                          project
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="faqs-item-1 _3">
                <div
                  data-wf--accordion-item--variant="background-color-4"
                  data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                  data-wf-variant-state="a61a07b8-1b14-5a16-baf2-0910d7110a0c"
                  className="accordion-item w-variant-a61a07b8-1b14-5a16-baf2-0910d7110a0c"
                >
                  <div className="accordion-item-inner">
                    <div className="bg-acc"></div>
                    <div className="accordion-header accordion-action1 w-variant-a61a07b8-1b14-5a16-baf2-0910d7110a0c">
                      <div className="step w-variant-a61a07b8-1b14-5a16-baf2-0910d7110a0c">
                        <div>
                          01
                          <br
                            data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                            data-wf-variant-state="base"
                          />
                        </div>
                      </div>
                      <div className="accordion-title w-variant-a61a07b8-1b14-5a16-baf2-0910d7110a0c">
                        What services do you offer clients?
                      </div>
                      <div className="accordion-icon">
                        <div className="accordion-icon-plus _1"></div>
                        <div className="accordion-icon-plus _2"></div>
                      </div>
                    </div>
                    <div className="accordion-content w-variant-a61a07b8-1b14-5a16-baf2-0910d7110a0c">
                      <div className="accordion-content-inner w-variant-a61a07b8-1b14-5a16-baf2-0910d7110a0c">
                        <div>
                          Absolutely. We work closely with our clients throughout the project and provide
                          opportunities for feedback.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="faqs-item-1 _4">
                <div
                  data-wf--accordion-item--variant="background-color-5"
                  data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                  data-wf-variant-state="80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d"
                  className="accordion-item w-variant-80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d"
                >
                  <div className="accordion-item-inner">
                    <div className="bg-acc"></div>
                    <div className="accordion-header accordion-action1 w-variant-80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d">
                      <div className="step w-variant-80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d">
                        <div>
                          01
                          <br
                            data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                            data-wf-variant-state="base"
                          />
                        </div>
                      </div>
                      <div className="accordion-title w-variant-80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d">
                        Can I request revisions?
                      </div>
                      <div className="accordion-icon">
                        <div className="accordion-icon-plus _1"></div>
                        <div className="accordion-icon-plus _2"></div>
                      </div>
                    </div>
                    <div className="accordion-content w-variant-80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d">
                      <div className="accordion-content-inner w-variant-80ba6a5e-dbef-f2fd-8bbc-ddd6c0d1218d">
                        <div>
                          Yes, we can provide ongoing creative support after launch, helping with updates, new
                          content, design improvements, and additional creative needs as your business
                          continues to grow.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="faqs-content">
                <div className="faqc-title">Can’t find your answer?</div>
                <div className="faqc-description">
                  If you have questions or need more details,
                  <br />
                  feel free to reach out.
                </div>
                <Button href="/contact-us" label="Let's talk today" variant="full-width-left" />
              </div>
            </div>
          </section>
        </div>
        <SiteFooter currentPath={currentPath} pageId={SERVICE_PAGE_ID} />
        <SiteMobileNav currentPath={currentPath} />
        <SiteSidebarDrawer socialLinks={[{ href: '#' }, { href: '#' }, { href: '#' }, { href: '#' }]} />
      </div>
    </>
  );
}
