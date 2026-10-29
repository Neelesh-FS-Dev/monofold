import { Button } from '../components/ui/Button';
import { SiteSidebarDrawer } from '../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteMobileNav } from '../components/layout/SiteMobileNav';
import { SiteHeader } from '../components/layout/SiteHeader';
export default function Faqs() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/faqs" />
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
              <h1 className="heading-page-title">FAQs</h1>
              <div className="ptt-title-wrap-bottom">
                <div className="ptt-description">
                  Find clear answers about our creative process, services, collaboration, timelines, and
                  projects.
                </div>
                <div className="ptt-phone">{'+1 (213) 555-5555 '}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="main-content">
          <div className="space-150px responsive"></div>
          <section>
            <div className="container">
              <div className="faqs-col-wrap">
                <div className="faqs-col-1">
                  <h2 className="heading title-faq _1">Everything You Need To Know</h2>
                  <div
                    data-wf--accordion-item--variant="base"
                    data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                    data-wf-variant-state="base"
                    className="accordion-item"
                  >
                    <div className="accordion-item-inner">
                      <div className="bg-acc"></div>
                      <div className="accordion-header accordion-action1">
                        <div className="step">
                          <div>
                            01
                            <br
                              data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                              data-wf-variant-state="base"
                            />
                          </div>
                        </div>
                        <div className="accordion-title">
                          What Industries Do You Work With?
                          <br />
                        </div>
                        <div className="accordion-icon">
                          <div className="accordion-icon-plus _1"></div>
                          <div className="accordion-icon-plus _2"></div>
                        </div>
                      </div>
                      <div className="accordion-content">
                        <div className="accordion-content-inner">
                          <div>
                            Absolutely. We can tailor our services and deliverables to match your specific
                            needs, goals, timeline, and budget, creating a package that fits your project
                            perfectly.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-wf--accordion-item--variant="base"
                    data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                    data-wf-variant-state="base"
                    className="accordion-item"
                  >
                    <div className="accordion-item-inner">
                      <div className="bg-acc"></div>
                      <div className="accordion-header accordion-action1">
                        <div className="step">
                          <div>02</div>
                        </div>
                        <div className="accordion-title">Can I request a custom package?</div>
                        <div className="accordion-icon">
                          <div className="accordion-icon-plus _1"></div>
                          <div className="accordion-icon-plus _2"></div>
                        </div>
                      </div>
                      <div className="accordion-content">
                        <div className="accordion-content-inner">
                          <div>
                            We keep you involved at key stages, sharing progress, gathering feedback, and
                            making sure the creative direction stays aligned with your goals, expectations,
                            and overall vision.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-wf--accordion-item--variant="base"
                    data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                    data-wf-variant-state="base"
                    className="accordion-item"
                  >
                    <div className="accordion-item-inner">
                      <div className="bg-acc"></div>
                      <div className="accordion-header accordion-action1">
                        <div className="step">
                          <div>03</div>
                        </div>
                        <div className="accordion-title">Do you work with clients remotely?</div>
                        <div className="accordion-icon">
                          <div className="accordion-icon-plus _1"></div>
                          <div className="accordion-icon-plus _2"></div>
                        </div>
                      </div>
                      <div className="accordion-content">
                        <div className="accordion-content-inner">
                          <div>
                            Yes, we work with clients remotely through clear communication, regular updates,
                            and collaborative tools, making it easy to stay connected throughout every stage
                            of the project.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-wf--accordion-item--variant="base"
                    data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                    data-wf-variant-state="base"
                    className="accordion-item"
                  >
                    <div className="accordion-item-inner">
                      <div className="bg-acc"></div>
                      <div className="accordion-header accordion-action1">
                        <div className="step">
                          <div>04</div>
                        </div>
                        <div className="accordion-title">Do you offer ongoing creative support?</div>
                        <div className="accordion-icon">
                          <div className="accordion-icon-plus _1"></div>
                          <div className="accordion-icon-plus _2"></div>
                        </div>
                      </div>
                      <div className="accordion-content">
                        <div className="accordion-content-inner">
                          <div>
                            Yes, we can provide ongoing creative support after launch, helping with updates,
                            new content, design improvements, and additional creative needs as your business
                            continues to grow.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-wf--accordion-item--variant="base"
                    data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                    data-wf-variant-state="base"
                    className="accordion-item"
                  >
                    <div className="accordion-item-inner">
                      <div className="bg-acc"></div>
                      <div className="accordion-header accordion-action1">
                        <div className="step">
                          <div>05</div>
                        </div>
                        <div className="accordion-title">Can you help with strategy as well as design?</div>
                        <div className="accordion-icon">
                          <div className="accordion-icon-plus _1"></div>
                          <div className="accordion-icon-plus _2"></div>
                        </div>
                      </div>
                      <div className="accordion-content">
                        <div className="accordion-content-inner">
                          <div>
                            Absolutely. We combine creative thinking with strategic insights to build
                            solutions that not only look great but also support your brand, audience, and
                            long-term business goals.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <h2 className="heading title-faq _2">Answers That Matter</h2>
                  <div
                    data-wf--accordion-item--variant="base"
                    data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                    data-wf-variant-state="base"
                    className="accordion-item"
                  >
                    <div className="accordion-item-inner">
                      <div className="bg-acc"></div>
                      <div className="accordion-header accordion-action1">
                        <div className="step">
                          <div>
                            01
                            <br
                              data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                              data-wf-variant-state="base"
                            />
                          </div>
                        </div>
                        <div className="accordion-title">What kind of clients do you work with?</div>
                        <div className="accordion-icon">
                          <div className="accordion-icon-plus _1"></div>
                          <div className="accordion-icon-plus _2"></div>
                        </div>
                      </div>
                      <div className="accordion-content">
                        <div className="accordion-content-inner">
                          <div>
                            We work with ambitious businesses, growing brands, and creative teams looking for
                            thoughtful design solutions that communicate their ideas clearly and create
                            meaningful experiences for their audiences.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-wf--accordion-item--variant="base"
                    data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                    data-wf-variant-state="base"
                    className="accordion-item"
                  >
                    <div className="accordion-item-inner">
                      <div className="bg-acc"></div>
                      <div className="accordion-header accordion-action1">
                        <div className="step">
                          <div>02</div>
                        </div>
                        <div className="accordion-title">What services do you offer?</div>
                        <div className="accordion-icon">
                          <div className="accordion-icon-plus _1"></div>
                          <div className="accordion-icon-plus _2"></div>
                        </div>
                      </div>
                      <div className="accordion-content">
                        <div className="accordion-content-inner">
                          <div>
                            Our services cover strategy, branding, digital design, creative direction, and
                            visual experiences, providing flexible solutions tailored to each project's unique
                            goals, audience, and requirements.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-wf--accordion-item--variant="base"
                    data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                    data-wf-variant-state="base"
                    className="accordion-item"
                  >
                    <div className="accordion-item-inner">
                      <div className="bg-acc"></div>
                      <div className="accordion-header accordion-action1">
                        <div className="step">
                          <div>03</div>
                        </div>
                        <div className="accordion-title">How do you approach each project?</div>
                        <div className="accordion-icon">
                          <div className="accordion-icon-plus _1"></div>
                          <div className="accordion-icon-plus _2"></div>
                        </div>
                      </div>
                      <div className="accordion-content">
                        <div className="accordion-content-inner">
                          <div>
                            We start by understanding your goals, audience, and challenges before developing a
                            clear creative direction, refining ideas through collaboration, and delivering a
                            thoughtful, purposeful final solution.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-wf--accordion-item--variant="base"
                    data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                    data-wf-variant-state="base"
                    className="accordion-item"
                  >
                    <div className="accordion-item-inner">
                      <div className="bg-acc"></div>
                      <div className="accordion-header accordion-action1">
                        <div className="step">
                          <div>04</div>
                        </div>
                        <div className="accordion-title">How long does a project usually take?</div>
                        <div className="accordion-icon">
                          <div className="accordion-icon-plus _1"></div>
                          <div className="accordion-icon-plus _2"></div>
                        </div>
                      </div>
                      <div className="accordion-content">
                        <div className="accordion-content-inner">
                          <div>
                            Project timelines vary depending on the scope and complexity, but we establish
                            clear milestones from the beginning to keep the process organized, transparent,
                            and moving forward efficiently.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="faqs-col-2">
                  <img src="/images/f3.webp" loading="lazy" alt="Faq" />
                  <div className="fc2-title">Can’t find your answer?</div>
                  <div className="fc2-description">
                    If you have questions or need more details,
                    <br />
                    feel free to reach out.
                  </div>
                  <div className="faqs-col-2-button">
                    <Button href="/contact-us" label="Let's talk today" variant="full-width" />
                  </div>
                </div>
              </div>
            </div>
          </section>
          <div className="space-150px responsive"></div>
        </div>
        <SiteFooter currentPath="/faqs" pageId="6aa0ce82ca834542e1d83cc4" />
        <SiteMobileNav currentPath="/faqs" />
        <SiteSidebarDrawer socialLinks={[{ href: '#' }, { href: '#' }, { href: '#' }, { href: '#' }]} />
      </div>
    </>
  );
}
