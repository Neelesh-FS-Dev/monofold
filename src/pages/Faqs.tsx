import { Fragment } from 'react';
import { faqPageGroups } from '../data/faqPage';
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
                  {faqPageGroups.map((group) => (
                    <Fragment key={group.index}>
                      <h2 className={`heading title-faq _${group.index}`}>{group.heading}</h2>
                      {group.items.map((item, index) => (
                        <div
                          key={item.question}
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
                                  {String(index + 1).padStart(2, '0')}
                                  {index === 0 && (
                                    <br
                                      data-wf-component-id="c477ffc5-8bd0-d991-ed60-a6becf3458c2"
                                      data-wf-variant-state="base"
                                    />
                                  )}
                                </div>
                              </div>
                              <div className="accordion-title">
                                {item.question}
                                {item.titleBreak && <br />}
                              </div>
                              <div className="accordion-icon">
                                <div className="accordion-icon-plus _1"></div>
                                <div className="accordion-icon-plus _2"></div>
                              </div>
                            </div>
                            <div className="accordion-content">
                              <div className="accordion-content-inner">
                                <div>{item.answer}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </Fragment>
                  ))}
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
