import { Button } from '../components/ui/Button';
import { SiteSidebarDrawer } from '../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteMobileNav } from '../components/layout/SiteMobileNav';
import { SiteHeader } from '../components/layout/SiteHeader';
export default function Pricing() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/pricing" />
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
              <h1 className="heading-page-title">Pricing</h1>
              <div className="ptt-title-wrap-bottom">
                <div className="ptt-description">
                  Explore flexible creative packages designed to support ambitious brands and evolving
                  business needs.
                </div>
                <div className="ptt-phone">{'+1 (213) 555-5555 '}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="main-content">
          <section className="op-scroll">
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
                  <div className="op-text">
                    We believe great work starts with curiosity, shaped by strategy, and brought to life
                    through thoughtful design. By combining fresh perspectives, purposeful ideas, and a deep
                    understanding of people.
                  </div>
                </div>
                <div className="op-image-wrap">
                  <img
                    src="/images/pr2.webp"
                    loading="lazy"
                    sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"
                    srcSet="/images/pr2-p-500.webp 500w, /images/pr2-p-800.webp 800w, /images/pr2-p-1080.webp 1080w, /images/pr2.webp 1380w"
                    alt="opimage"
                    className="op-image fade-in-up-2"
                  />
                </div>
              </div>
            </div>
            <div className="space-140px responsive"></div>
          </section>
          <section className="bg-dark">
            <div className="space-140px responsive"></div>
            <div className="w-layout-blockcontainer container w-container">
              <div className="op2-wrap">
                <div data-wf--heading-component--variant="light" className="heading-component">
                  <div className="subtitle-slip subtitle w-variant-c59e5cb0-7848-1d51-47c7-68296b4870a3">
                    <div className="partner-image-list">
                      <div>pricing plans — pricing plans —</div>
                      <div>pricing plans — pricing plans —</div>
                      <div>pricing plans — pricing plans —</div>
                      <div>pricing plans — pricing plans —</div>
                    </div>
                    <div className="partner-image-list">
                      <div>pricing plans — pricing plans —</div>
                      <div>pricing plans — pricing plans —</div>
                      <div>pricing plans — pricing plans —</div>
                      <div>pricing plans — pricing plans —</div>
                    </div>
                  </div>
                  <h2
                    {...{ splittext: '' }}
                    className="heading w-variant-c59e5cb0-7848-1d51-47c7-68296b4870a3"
                  >
                    Choose Your Creative Plan
                  </h2>
                </div>
                <div className="wrap-pricing">
                  <div className="pr-item fade-in-up">
                    <div className="pricing-item">
                      <div className="pi-top">
                        <div className="pr-icon">
                          <img src="/images/p1.svg" loading="lazy" alt="ic" />
                        </div>
                        <div className="pr-plan">Starter</div>
                      </div>
                      <div className="pi-price">
                        <div className="pi-pr">$299</div>
                        <div className="pi-time">/ Month</div>
                      </div>
                      <div className="pi-description">
                        A focused creative package for brands looking to establish a distinctive and
                        consistent digital presence.
                      </div>
                      <div className="pi-feature">
                        <img src="/images/check.svg" loading="lazy" alt="check" />
                        <div>Creative direction & strategy</div>
                      </div>
                      <div className="pi-feature">
                        <img src="/images/check.svg" loading="lazy" alt="check" />
                        <div>Custom visual design</div>
                      </div>
                      <div className="pi-feature">
                        <img src="/images/check.svg" loading="lazy" alt="check" />
                        <div>Up to 2 revision rounds</div>
                      </div>
                      <div className="pi-feature last">
                        <img src="/images/check.svg" loading="lazy" alt="check" />
                        <div>Project delivery support</div>
                      </div>
                      <Button href="/contact-us" label="Get started now" variant="full-width" />
                    </div>
                  </div>
                  <div className="pr-item fade-in-up-2">
                    <div className="pricing-item _2">
                      <div className="pi-top">
                        <div className="pr-icon">
                          <img src="/images/p2.svg" loading="lazy" alt="ic" />
                        </div>
                        <div className="pr-plan">Signature</div>
                      </div>
                      <div className="pi-price">
                        <div className="pi-pr">$399</div>
                        <div className="pi-time">/ Month</div>
                      </div>
                      <div className="pi-description">
                        A complete creative experience for ambitious brands seeking a refined digital presence
                        built.
                      </div>
                      <div className="pi-feature">
                        <img src="/images/check.svg" loading="lazy" alt="check" />
                        <div>Full creative direction</div>
                      </div>
                      <div className="pi-feature">
                        <img src="/images/check.svg" loading="lazy" alt="check" />
                        <div>Brand & visual identity</div>
                      </div>
                      <div className="pi-feature">
                        <img src="/images/check.svg" loading="lazy" alt="check" />
                        <div>Custom website design</div>
                      </div>
                      <div className="pi-feature last">
                        <img src="/images/check.svg" loading="lazy" alt="check" />
                        <div>Motion & interaction</div>
                      </div>
                      <Button href="/contact-us" label="Get started now" variant="full-width" />
                    </div>
                  </div>
                  <div className="pr-item _3 fade-in-up-4">
                    <div className="pricing-item _3">
                      <div className="pi-top">
                        <div className="pr-icon">
                          <img src="/images/p3.svg" loading="lazy" alt="ic" />
                        </div>
                        <div className="pr-plan">Scale</div>
                      </div>
                      <div className="pi-price">
                        <div className="pi-pr">$599</div>
                        <div className="pi-time">/ Month</div>
                      </div>
                      <div className="pi-description">
                        A flexible creative package for growing brands ready to expand their digital presence.
                      </div>
                      <div className="pi-feature">
                        <img src="/images/check.svg" loading="lazy" alt="check" />
                        <div>Extended creative direction</div>
                      </div>
                      <div className="pi-feature">
                        <img src="/images/check.svg" loading="lazy" alt="check" />
                        <div>Brand & visual identity</div>
                      </div>
                      <div className="pi-feature">
                        <img src="/images/check.svg" loading="lazy" alt="check" />
                        <div>Custom website design</div>
                      </div>
                      <div className="pi-feature last">
                        <img src="/images/check.svg" loading="lazy" alt="check" />
                        <div>Ongoing design support</div>
                      </div>
                      <Button href="/contact-us" label="Get started now" variant="full-width" />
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
              <div
                data-wf--heading-component--variant="base-left"
                className="heading-component w-variant-13199adc-f7a6-96f2-7dbd-4d2e05d7aecc"
              >
                <div className="subtitle-slip subtitle">
                  <div className="partner-image-list">
                    <div>ADD-ONS — ADD-ONS —</div>
                    <div>ADD-ONS — ADD-ONS —</div>
                    <div>ADD-ONS — ADD-ONS —</div>
                    <div>ADD-ONS — ADD-ONS —</div>
                  </div>
                  <div className="partner-image-list">
                    <div>ADD-ONS — ADD-ONS —</div>
                    <div>ADD-ONS — ADD-ONS —</div>
                    <div>ADD-ONS — ADD-ONS —</div>
                    <div>ADD-ONS — ADD-ONS —</div>
                  </div>
                </div>
                <h2 {...{ splittext: '' }} className="heading">
                  Every Plan Includes
                </h2>
              </div>
              <div className="ao-wrap">
                <div className="ao-col-1">
                  <div className="pl-list fade-in-right">
                    <div className="pm-dot-2"></div>
                    <div>Design intuitive digital products</div>
                  </div>
                  <div className="pl-list fade-in-right-1">
                    <div className="pm-dot-2"></div>
                    <div>Create wireframes, prototypes</div>
                  </div>
                  <div className="pl-list fade-in-right-2">
                    <div className="pm-dot-2"></div>
                    <div>Use research, insights</div>
                  </div>
                  <div className="pl-list fade-in-right-3">
                    <div className="pm-dot-2"></div>
                    <div>Present ideas clearly</div>
                  </div>
                  <div className="pl-list fade-in-right-4">
                    <div className="pm-dot-2"></div>
                    <div>Contribute to design</div>
                  </div>
                </div>
                <div className="ao-col-2">
                  <div className="pl-list-top">
                    <div className="pl-item fade-in-up">
                      <div className="pl-price">
                        <span className="pl-from">From</span>
                        {' $1,200'}
                      </div>
                      <div className="plpr-title">Copywriting messaging</div>
                    </div>
                    <div className="pl-item fade-in-up-1">
                      <div className="pl-price">
                        <span className="pl-from">From</span>
                        {' $1,500'}
                      </div>
                      <div className="plpr-title">
                        Brand Strategy
                        <br />
                        Positioning
                      </div>
                    </div>
                  </div>
                  <div className="pl-list-bottom">
                    <div className="pl-item fade-in-up-2">
                      <div className="pl-price">
                        <span className="pl-from">From</span>
                        {' $1,800'}
                      </div>
                      <div className="plpr-title">Creative Consultation</div>
                    </div>
                    <div className="pl-item fade-in-up-3">
                      <div className="pl-price">
                        <span className="pl-from">From</span>
                        {' $900'}
                      </div>
                      <div className="plpr-title">Social Media Design</div>
                    </div>
                    <div className="pl-item fade-in-up-4">
                      <div className="pl-price">
                        <span className="pl-from">From</span>
                        {' $1,000'}
                      </div>
                      <div className="plpr-title">
                        {'Brand Guidelines '}
                        <br />
                        Systems
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-150px responsive"></div>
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
                          project.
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
        <SiteFooter currentPath="/pricing" pageId="6aa0ce744829aeef3f74dfb4" />
        <SiteMobileNav currentPath="/pricing" />
        <SiteSidebarDrawer socialLinks={[{ href: '#' }, { href: '#' }, { href: '#' }, { href: '#' }]} />
      </div>
    </>
  );
}
