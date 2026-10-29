import { Button } from '../components/ui/Button';
import { SiteSidebarDrawer } from '../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteMobileNav } from '../components/layout/SiteMobileNav';
import { SiteHeader } from '../components/layout/SiteHeader';
export default function Careers() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/careers" />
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
              <img src="/images/p12-2.webp" loading="lazy" alt="PTT IMG1" className="ptt-img2" />
            </div>
            <div className="ptt-title-wrap">
              <h1 className="heading-page-title">Careers</h1>
              <div className="ptt-title-wrap-bottom">
                <div className="ptt-description">
                  Join our creative team and help shape bold ideas, meaningful brands, and digital
                  experiences.
                </div>
                <div className="ptt-phone">{'+1 (213) 555-5555 '}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="main-content">
          <section>
            <div className="space-135px responsive"></div>
            <div className="cr-text-1">
              {"We're a small studio "}
              <span className="bg-text-1">building brands</span>
              {' and digital '}
              <span className="bg-text-1 _2">products for companies</span>
              {
                " that refuse to blend in. If you care about craft as much as outcomes, you'll feel at home here."
              }
            </div>
            <div className="space-135px responsive"></div>
          </section>
          <section className="bg-dark">
            <div className="process-testimonial-wrapper">
              <div className="process-sticky-wrapper">
                <div className="process-section">
                  <div className="clvl-overlay"></div>
                  <div className="prc-subtitle">
                    <div
                      data-wf--subtitle-slip--variant="color-white"
                      className="subtitle-slip subtitle w-variant-c59f5906-e8ab-454f-c89b-beebd4c41610"
                    >
                      <div className="partner-image-list">
                        <div>values — values —</div>
                        <div>values — values —</div>
                        <div>values — values —</div>
                        <div>values — values —</div>
                      </div>
                      <div className="partner-image-list">
                        <div>values — values —</div>
                        <div>values — values —</div>
                        <div>values — values —</div>
                        <div>values — values —</div>
                      </div>
                    </div>
                  </div>
                  <div className="process-block">
                    <div className="process-cube-wrapper">
                      <div className="cube-block">
                        <div className="cube-title">
                          <div className="cb-title _1">Meaningful Work</div>
                          <div className="cb-title _2">
                            Purposeful Ideas
                            <br />
                          </div>
                          <div className="cb-title _3">Creative Impact</div>
                          <div className="cb-title _4">Thoughtful Results</div>
                        </div>
                        <div className="cube-wrapper">
                          <div className="cube-bottom">
                            <img
                              src="/images/cr6.webp"
                              loading="lazy"
                              alt="Digital art of a back view of a person with short hair, wearing a face mask, surrounded by glowing orange and blue aura-like waves."
                              className="cube-image"
                            />
                          </div>
                          <div className="cube-top">
                            <img
                              src="/images/cr5.webp"
                              loading="lazy"
                              alt="Cube Image"
                              className="cube-image"
                            />
                          </div>
                          <div className="cube-left">
                            <img
                              src="/images/cr6.webp"
                              loading="lazy"
                              alt="Digital art of a back view of a person with short hair, wearing a face mask, surrounded by glowing orange and blue aura-like waves."
                              className="cube-image"
                            />
                          </div>
                          <div className="cube-back">
                            <img
                              src="/images/cr5.webp"
                              loading="lazy"
                              alt="Cube Image"
                              className="cube-image"
                            />
                          </div>
                          <div className="cube-right">
                            <img
                              src="/images/cr8.webp"
                              loading="lazy"
                              alt="Cube Image"
                              className="cube-image"
                            />
                          </div>
                          <div className="cube-front">
                            <img
                              src="/images/cr7.webp"
                              loading="lazy"
                              alt="Cube Image"
                              className="cube-image"
                            />
                          </div>
                        </div>
                        <div className="cube-description">
                          <div className="cb-description _1">
                            We create purposeful work that brings together strategy, creativity, and
                            thoughtful execution to solve real challenges and create lasting value for brands
                            and their audiences.
                          </div>
                          <div className="cb-description _2">
                            We develop thoughtful ideas that connect strategy, creativity, and real-world
                            impact to help brands move forward with clarity and confidence.
                          </div>
                          <div className="cb-description _3">
                            We turn meaningful insights into purposeful experiences, combining creative
                            thinking and strategic direction to build lasting value for brands.
                          </div>
                          <div className="cb-description _4">
                            We create work that balances bold ideas with thoughtful execution, helping brands
                            solve challenges and build stronger connections with their audiences.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="w-layout-blockcontainer container w-container">
                    <div className="prc-line-wrap">
                      <div className="prc-line-scroll">
                        <div className="text-block">keep scrolling</div>
                        <div className="prc-line"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section>
            <div className="space-140px responsive"></div>
            <div className="w-layout-blockcontainer container w-container">
              <div data-wf--subtitle-slip--variant="base" className="subtitle-slip subtitle">
                <div className="partner-image-list">
                  <div>{'Hiring Procedure \u2014 Hiring Procedure \u2014 '}</div>
                  <div>{'Hiring Procedure \u2014 Hiring Procedure \u2014 '}</div>
                  <div>{'Hiring Procedure \u2014 Hiring Procedure \u2014 '}</div>
                  <div>{'Hiring Procedure \u2014 Hiring Procedure \u2014 '}</div>
                </div>
                <div className="partner-image-list">
                  <div>{'Hiring Procedure \u2014 Hiring Procedure \u2014 '}</div>
                  <div>{'Hiring Procedure \u2014 Hiring Procedure \u2014 '}</div>
                  <div>{'Hiring Procedure \u2014 Hiring Procedure \u2014 '}</div>
                  <div>{'Hiring Procedure \u2014 Hiring Procedure \u2014 '}</div>
                </div>
              </div>
              <div className="hp-top">
                <div className="hp-left">
                  <h2 {...{ splittext: '' }} className="heading">
                    Your Journey Starts Here
                  </h2>
                </div>
                <div className="si-right">
                  <div className="fade-in-right-2">
                    Get to know our process, meet the team, and discover how your skills and perspective
                    could.
                  </div>
                </div>
              </div>
              <div className="cr-list-box">
                <div className="cr-box fade-in-up">
                  <div className="crb-title">Find the Right Role That Fits You</div>
                  <div className="crb-description">
                    Explore the opportunities that fit your skills and interests, then submit your application
                    with your CV and portfolio through our careers page.
                  </div>
                  <img src="/images/cr9.webp" loading="lazy" alt="CRB Image" className="crb-image" />
                </div>
                <div className="cr-box _2 fade-in-up">
                  <div className="crb-title">Meet the Team and Share Your Story</div>
                  <div className="crb-description">
                    Join a conversation with our team to share your experience, creative perspective, and
                    learn more about how we work together.
                  </div>
                  <img src="/images/cr10.webp" loading="lazy" alt="CRB Image" className="crb-image" />
                </div>
                <div className="cr-box _3 fade-in-up">
                  <div className="crb-title">Take the Next Step in Your Journey</div>
                  <div className="crb-description">
                    After reviewing your experience and conversations with the team, we’ll reach out with the
                    next steps if we feel there’s a strong match.
                  </div>
                  <img src="/images/cr11.webp" loading="lazy" alt="CRB Image" className="crb-image" />
                </div>
              </div>
            </div>
            <div className="space-150px responsive"></div>
          </section>
          <section className="bg-dark">
            <div className="wrap-text-slip _2">
              <div className="text-slip big _2">
                <div className="text-slip-big-2">{'- Open Positions - Open Positions '}</div>
                <div className="text-slip-big-2">{'- Open Positions - Open Positions '}</div>
              </div>
            </div>
            <div className="w-layout-blockcontainer container w-container">
              <div className="career-list-wrap w-dyn-list">
                <div role="list" className="career-list w-dyn-items">
                  <div role="listitem" className="career-item w-dyn-item">
                    <div className="career-item-inner">
                      <div className="cri-time">Full-Time / Berlin</div>
                      <div className="cri-title">Product Designer</div>
                      <div className="cri-meta">
                        <div className="cri-meta-col">
                          <div className="cri-meta-label">
                            <div className="pm-dot-2 _2"></div>
                            <div>Guidelines</div>
                          </div>
                          <div className="cri-meta-text">$5.5k / Month</div>
                        </div>
                        <div className="cri-meta-col _2">
                          <div className="cri-meta-label">
                            <div className="pm-dot-2 _2"></div>
                            <div>SKILLS</div>
                          </div>
                          <div className="cri-meta-text">Product Design, Figma, Research, Prototyping</div>
                        </div>
                      </div>
                      <Button
                        href="/careers/product-designer"
                        label="APPLY NOW"
                        variant="base-light-full-width"
                      />
                    </div>
                  </div>
                  <div role="listitem" className="career-item w-dyn-item">
                    <div className="career-item-inner">
                      <div className="cri-time">Full-Time / New York Hub</div>
                      <div className="cri-title">Backend Engineer</div>
                      <div className="cri-meta">
                        <div className="cri-meta-col">
                          <div className="cri-meta-label">
                            <div className="pm-dot-2 _2"></div>
                            <div>Guidelines</div>
                          </div>
                          <div className="cri-meta-text">$8k / Month</div>
                        </div>
                        <div className="cri-meta-col _2">
                          <div className="cri-meta-label">
                            <div className="pm-dot-2 _2"></div>
                            <div>SKILLS</div>
                          </div>
                          <div className="cri-meta-text">Node.js, PostgreSQL, APIs</div>
                        </div>
                      </div>
                      <Button
                        href="/careers/backend-engineer"
                        label="APPLY NOW"
                        variant="base-light-full-width"
                      />
                    </div>
                  </div>
                  <div role="listitem" className="career-item w-dyn-item">
                    <div className="career-item-inner">
                      <div className="cri-time">Part-Time / New York Hub</div>
                      <div className="cri-title">Content Strategist</div>
                      <div className="cri-meta">
                        <div className="cri-meta-col">
                          <div className="cri-meta-label">
                            <div className="pm-dot-2 _2"></div>
                            <div>Guidelines</div>
                          </div>
                          <div className="cri-meta-text">$4k / Month</div>
                        </div>
                        <div className="cri-meta-col _2">
                          <div className="cri-meta-label">
                            <div className="pm-dot-2 _2"></div>
                            <div>SKILLS</div>
                          </div>
                          <div className="cri-meta-text">Copywriting, SEO, Content Strategy, Editing</div>
                        </div>
                      </div>
                      <Button
                        href="/careers/content-strategist"
                        label="APPLY NOW"
                        variant="base-light-full-width"
                      />
                    </div>
                  </div>
                  <div role="listitem" className="career-item w-dyn-item">
                    <div className="career-item-inner">
                      <div className="cri-time">Full-Time / New York Hub</div>
                      <div className="cri-title">Creative Strategist</div>
                      <div className="cri-meta">
                        <div className="cri-meta-col">
                          <div className="cri-meta-label">
                            <div className="pm-dot-2 _2"></div>
                            <div>Guidelines</div>
                          </div>
                          <div className="cri-meta-text">$6k / Month</div>
                        </div>
                        <div className="cri-meta-col _2">
                          <div className="cri-meta-label">
                            <div className="pm-dot-2 _2"></div>
                            <div>SKILLS</div>
                          </div>
                          <div className="cri-meta-text">
                            Brand Strategy, Research, Positioning, Storytelling
                          </div>
                        </div>
                      </div>
                      <Button
                        href="/careers/creative-strategist"
                        label="APPLY NOW"
                        variant="base-light-full-width"
                      />
                    </div>
                  </div>
                  <div role="listitem" className="career-item w-dyn-item">
                    <div className="career-item-inner">
                      <div className="cri-time">Part-Time / New York Hub</div>
                      <div className="cri-title">Content Designer</div>
                      <div className="cri-meta">
                        <div className="cri-meta-col">
                          <div className="cri-meta-label">
                            <div className="pm-dot-2 _2"></div>
                            <div>Guidelines</div>
                          </div>
                          <div className="cri-meta-text">$8k / Month</div>
                        </div>
                        <div className="cri-meta-col _2">
                          <div className="cri-meta-label">
                            <div className="pm-dot-2 _2"></div>
                            <div>SKILLS</div>
                          </div>
                          <div className="cri-meta-text">
                            Copywriting, Content Strategy, Editorial, Social
                          </div>
                        </div>
                      </div>
                      <Button
                        href="/careers/content-designer"
                        label="APPLY NOW"
                        variant="base-light-full-width"
                      />
                    </div>
                  </div>
                  <div role="listitem" className="career-item w-dyn-item">
                    <div className="career-item-inner">
                      <div className="cri-time">Full-Time / New York Hub</div>
                      <div className="cri-title">Art Director</div>
                      <div className="cri-meta">
                        <div className="cri-meta-col">
                          <div className="cri-meta-label">
                            <div className="pm-dot-2 _2"></div>
                            <div>Guidelines</div>
                          </div>
                          <div className="cri-meta-text">$8k / Month</div>
                        </div>
                        <div className="cri-meta-col _2">
                          <div className="cri-meta-label">
                            <div className="pm-dot-2 _2"></div>
                            <div>SKILLS</div>
                          </div>
                          <div className="cri-meta-text">
                            Art Direction, Campaigns, Visual Concepts, Branding
                          </div>
                        </div>
                      </div>
                      <Button
                        href="/careers/art-director"
                        label="APPLY NOW"
                        variant="base-light-full-width"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-150px responsive"></div>
          </section>
          <section className="bg-gray">
            <div className="space-140px responsive"></div>
            <div className="w-layout-blockcontainer container w-container">
              <div className="op1-wrap">
                <div className="op1-left">
                  <div data-wf--subtitle-slip--variant="base" className="subtitle-slip subtitle">
                    <div className="partner-image-list">
                      <div>WHAT WE DO — WHAT WE DO —</div>
                      <div>WHAT WE DO — WHAT WE DO —</div>
                      <div>WHAT WE DO — WHAT WE DO —</div>
                      <div>WHAT WE DO — WHAT WE DO —</div>
                    </div>
                    <div className="partner-image-list">
                      <div>WHAT WE DO — WHAT WE DO —</div>
                      <div>WHAT WE DO — WHAT WE DO —</div>
                      <div>WHAT WE DO — WHAT WE DO —</div>
                      <div>WHAT WE DO — WHAT WE DO —</div>
                    </div>
                  </div>
                </div>
                <div className="op1-right">
                  <div {...{ splittext: '' }} className="op-text">
                    We collaborate with forward-thinking brands to build lasting creative impact.
                  </div>
                </div>
              </div>
              <div className="list-partner">
                <div className="item-partner fade-in-up">
                  <img src="/images/ab4.webp" loading="lazy" alt="partner" />
                </div>
                <div className="item-partner fade-in-up-1">
                  <img src="/images/ab5.webp" loading="lazy" alt="partner" />
                </div>
                <div className="item-partner fade-in-up-2">
                  <img src="/images/ab6.webp" loading="lazy" alt="partner" />
                </div>
                <div className="item-partner fade-in-up-3">
                  <img src="/images/ab7.webp" loading="lazy" alt="partner" />
                </div>
                <div className="item-partner fade-in-up-4">
                  <img src="/images/a8.webp" loading="lazy" alt="partner" />
                </div>
              </div>
            </div>
            <div className="space-150px responsive"></div>
          </section>
        </div>
        <SiteFooter currentPath="/careers" pageId="6aa0ce503436baa432cd57a8" />
        <SiteMobileNav currentPath="/careers" />
        <SiteSidebarDrawer socialLinks={[{ href: '#' }, { href: '#' }, { href: '#' }, { href: '#' }]} />
      </div>
    </>
  );
}
