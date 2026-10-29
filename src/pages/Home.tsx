import { SiteHeader } from '../components/layout/SiteHeader';
import { Button } from '../components/ui/Button';
import { SiteSidebarDrawer } from '../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteMobileNav } from '../components/layout/SiteMobileNav';
export default function Home() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/" variant="overlay" />
        <div className="main-content">
          <section>
            <div className="hero">
              <div className="hr-top">
                <div className="hr-title-wrap">
                  <h1 className="tl-effect-1">MonoFold</h1>
                  <img src="/images/star.png" loading="eager" alt="star" className="star-hero" />
                  <div className="tl-effect-2">Studio</div>
                </div>
                <div className="hr-title-sufix">
                  <div>Creative Services</div>
                  <div className="hrtl-line"></div>
                  <div>Ideas in Action</div>
                </div>
              </div>
              <div className="wrap-text-slip _3 hr">
                <div className="text-slip">
                  <div className="text-slip-small hrr">
                    Turning bold ideas into meaningful digital experiences that connect, inspire, and move
                    brands forward.
                  </div>
                </div>
                <div className="text-slip">
                  <div className="text-slip-small hrr">
                    Turning bold ideas into meaningful digital experiences that connect, inspire, and move
                    brands forward.
                  </div>
                </div>
              </div>
              <div className="hr-bottom-content">
                <div className="hrb-content">
                  <div className="hrb-counter">
                    <div className="hrb-number">99%</div>
                    <div className="hrb-title">CLIENT SATISFACTION SUCCESS RATE</div>
                    <div className="hrb-description">
                      From first concept to final delivery, we work closely with our clients to create
                      thoughtful digital experiences.
                    </div>
                  </div>
                  <div className="hrb-overlay"></div>
                  <div className="hrb-slider">
                    <div className="wwdo-wrap">
                      <div className="pm-dot-2 white flicker"></div>
                      <div>What We Do</div>
                    </div>
                    <div
                      data-delay="4000"
                      data-animation="slide"
                      className="box-slider-wrap w-slider"
                      data-autoplay="false"
                      data-easing="ease"
                      data-hide-arrows="false"
                      data-disable-swipe="false"
                      data-autoplay-limit="0"
                      data-nav-spacing="3"
                      data-duration="500"
                      data-infinite="true"
                    >
                      <div className="box-slider-mask w-slider-mask">
                        <div className="box-slider w-slide">
                          <div className="box-item">
                            <div className="box-image-wrap">
                              <img
                                loading="eager"
                                src="/images/22.png"
                                alt="Portrait of a young man in a black shirt looking to the left against an orange background with blurred white clock numbers 12, 3, 6, and 9 around him."
                                className="box-image"
                              />
                            </div>
                            <div className="box-content">
                              <div className="box-subtitle">Guidelines/Deck</div>
                              <div className="box-title">Brand Strategy</div>
                            </div>
                          </div>
                        </div>
                        <div className="box-slider w-slide">
                          <div className="box-item">
                            <div className="box-image-wrap">
                              <img
                                loading="eager"
                                src="/images/cr5.webp"
                                alt="Portrait of a person with short hair against an orange background, featuring a motion blur effect creating multiple overlapping profiles."
                                className="box-image"
                              />
                            </div>
                            <div className="box-content">
                              <div className="box-subtitle">Brand Image</div>
                              <div className="box-title">Visual Identity</div>
                            </div>
                          </div>
                        </div>
                        <div className="box-slider w-slide">
                          <div className="box-item">
                            <div className="box-image-wrap">
                              <img
                                loading="eager"
                                src="/images/h31.webp"
                                alt="Portrait of a man with short black hair and a beard, wearing a black shirt, illuminated by red and blue lighting against a blue background."
                                sizes="(max-width: 802px) 100vw, 802px"
                                srcSet="/images/h31-p-500.webp 500w, /images/h31-p-800.webp 800w, /images/h31.webp 802w"
                                className="box-image"
                              />
                            </div>
                            <div className="box-content">
                              <div className="box-subtitle">Value Proposition</div>
                              <div className="box-title">Market Positioning</div>
                            </div>
                          </div>
                        </div>
                        <div className="box-slider w-slide">
                          <div className="box-item">
                            <div className="box-image-wrap">
                              <img
                                loading="eager"
                                src="/images/h34.webp"
                                alt="Man with dark hair, beard, and mustache wearing a light-colored sweatshirt, illuminated by red light casting a shadow on the wall behind him."
                                sizes="(max-width: 802px) 100vw, 802px"
                                srcSet="/images/h34-p-500.webp 500w, /images/h34-p-800.webp 800w, /images/h34.webp 802w"
                                className="box-image"
                              />
                            </div>
                            <div className="box-content">
                              <div className="box-subtitle">Tone & Style</div>
                              <div className="box-title">Brand Voice</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="box-arrow left w-slider-arrow-left">
                        <img src="/images/al1.svg" loading="lazy" alt="ar" className="arsl _1" />
                        <img src="/images/al2.svg" loading="lazy" alt="ar" className="arsl _2" />
                      </div>
                      <div className="box-arrow right w-slider-arrow-right">
                        <img src="/images/ar1.svg" loading="lazy" alt="ar" className="arsl _1" />
                        <img src="/images/ar2-2.svg" loading="lazy" alt="ar" className="arsl _2" />
                      </div>
                      <div className="slide-nav-6 w-slider-nav w-round w-num"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section>
            <div className="space-140px responsive"></div>
            <div className="wwa">
              <div data-wf--subtitle-slip--variant="base" className="subtitle-slip subtitle">
                <div className="partner-image-list">
                  <div>WHO WE ARE — WHO WE ARE —</div>
                  <div>WHO WE ARE — WHO WE ARE —</div>
                  <div>WHO WE ARE — WHO WE ARE —</div>
                  <div>WHO WE ARE — WHO WE ARE —</div>
                </div>
                <div className="partner-image-list">
                  <div>WHO WE ARE — WHO WE ARE —</div>
                  <div>WHO WE ARE — WHO WE ARE —</div>
                  <div>WHO WE ARE — WHO WE ARE —</div>
                  <div>WHO WE ARE — WHO WE ARE —</div>
                </div>
              </div>
              <div className="wwa-content fade-in-up">
                <div>We believe exceptional digital experiences</div>
                <div className="wrap-text-image">
                  <img src="/images/t1.png" loading="lazy" alt="TI" className="ti-image _1" />
                </div>
                <div>begin with</div>
                <div>a clear vision</div>
                <div className="wrap-text-image _2">
                  <img src="/images/t2.png" loading="lazy" alt="TI" className="ti-image _2" />
                </div>
                <div>and a thoughtful process. By combining</div>
                <div>creativity, strategic thinking</div>
                <div className="wrap-text-image">
                  <img src="/images/t3.png" loading="lazy" alt="TI" className="ti-image _3" />
                </div>
                <div>{'and modern technology, we '}</div>
                <div>transform ambitious ideas into meaningful solutions that</div>
                <div className="wrap-text-image">
                  <img src="/images/t4.png" loading="lazy" alt="TI" className="ti-image _4 star-hero" />
                </div>
                <div>strengthen brands, engage audiences.</div>
                <div className="wrap-text-image">
                  <img src="/images/t5.png" loading="lazy" alt="TI" className="ti-image _5" />
                </div>
              </div>
              <Button href="/studio" label="More about us" />
            </div>
            <div className="space-120px responsive"></div>
            <div className="w-layout-blockcontainer container w-container">
              <div className="abnb-wrap">
                <div
                  id="w-node-a72711fa-a7c4-7dcc-d27b-5e7453ea9e02-be3dbd74"
                  className="abnb-col _1 fade-in-up"
                >
                  <div className="abnb-top">
                    <div className="abnb-title">YEARS OF EXPERIENCE</div>
                    <div>
                      With years of creative experience, we bring strategy, design, and technology together.
                    </div>
                  </div>
                  <div className="abnb-bottom">
                    <div className="abnbb-title">Years</div>
                    <div
                      data-wf--counter--variant="2-numbers-sufix-big"
                      className="counter w-variant-25a1c024-c855-0a4d-169f-5a323829d153"
                    >
                      <div className="counter-number-wrap w-variant-25a1c024-c855-0a4d-169f-5a323829d153">
                        <div className="counter-prefix">+</div>
                        <div className="counter-number-item _1 w-variant-25a1c024-c855-0a4d-169f-5a323829d153">
                          <div className="counter-number-value">0</div>
                          <div className="counter-number-value">1</div>
                          <div className="counter-number-value">2</div>
                          <div className="counter-number-value">3</div>
                          <div className="counter-number-value">4</div>
                          <div className="counter-number-value">5</div>
                          <div className="counter-number-value">6</div>
                          <div className="counter-number-value">2</div>
                          <div className="counter-number-value">8</div>
                          <div className="counter-number-value">9</div>
                        </div>
                        <div className="counter-number-item _2">
                          <div className="counter-number-value">0</div>
                          <div className="counter-number-value">1</div>
                          <div className="counter-number-value">
                            8
                            <br />
                          </div>
                          <div className="counter-number-value">5</div>
                          <div className="counter-number-value">4</div>
                          <div className="counter-number-value">5</div>
                          <div className="counter-number-value">6</div>
                          <div className="counter-number-value">7</div>
                          <div className="counter-number-value">8</div>
                          <div className="counter-number-value">9</div>
                        </div>
                        <div className="counter-number-item _3 w-variant-25a1c024-c855-0a4d-169f-5a323829d153">
                          <div className="counter-number-value">0</div>
                          <div className="counter-number-value">1</div>
                          <div className="counter-number-value">2</div>
                          <div className="counter-number-value">3</div>
                          <div className="counter-number-value">4</div>
                          <div className="counter-number-value">5</div>
                          <div className="counter-number-value">6</div>
                          <div className="counter-number-value">5</div>
                          <div className="counter-number-value">8</div>
                          <div className="counter-number-value">9</div>
                        </div>
                        <div className="counter-suffix">+</div>
                      </div>
                      <div className="counter-title w-variant-25a1c024-c855-0a4d-169f-5a323829d153"></div>
                    </div>
                  </div>
                </div>
                <div className="abnb-col fade-in-down-1">
                  <img src="/images/h2.webp" loading="eager" alt="ABNB Image" className="ab-image" />
                </div>
                <div className="abnb-col fade-in-up-2">
                  <img src="/images/h3.webp" loading="eager" alt="ABNB Image" className="ab-image _2" />
                </div>
                <div className="abnb-col fade-in-down-3">
                  <img src="/images/h4.webp" loading="eager" alt="ABNB Image" className="ab-image" />
                </div>
              </div>
            </div>
            <div className="space-150px responsive"></div>
          </section>
          <section className="bg-dark">
            <div className="space-140px responsive"></div>
            <div className="w-layout-blockcontainer container w-container">
              <div
                data-wf--subtitle-slip--variant="color-white"
                className="subtitle-slip subtitle w-variant-c59f5906-e8ab-454f-c89b-beebd4c41610"
              >
                <div className="partner-image-list">
                  <div>{'our services \u2014 our services \u2014 '}</div>
                  <div>{'our services \u2014 our services \u2014 '}</div>
                  <div>{'our services \u2014 our services \u2014 '}</div>
                  <div>{'our services \u2014 our services \u2014 '}</div>
                </div>
                <div className="partner-image-list">
                  <div>{'our services \u2014 our services \u2014 '}</div>
                  <div>{'our services \u2014 our services \u2014 '}</div>
                  <div>{'our services \u2014 our services \u2014 '}</div>
                  <div>{'our services \u2014 our services \u2014 '}</div>
                </div>
              </div>
              <div className="sv-top">
                <div className="sv-left">
                  <h2 {...{ splittext: '' }} className="heading white">
                    Shape Brands With Intent & Impact.
                  </h2>
                </div>
                <div className="sv-right fade-in-up">
                  <div>
                    By combining strategy, design, and technology, we transform ideas into meaningful digital.
                  </div>
                  <Button href="/our-services" label="more services" variant="base-light" />
                </div>
              </div>
              <div className="sv-bottom">
                <div className="service-list-2-wrap w-dyn-list">
                  <div role="list" className="service-list-2 w-dyn-items">
                    <div role="listitem" className="svl2-item w-dyn-item">
                      <div className="svl2-step">
                        01
                        <br />
                      </div>
                      <div className="svl2-content">
                        <div className="sv-title-2">Brand Strategy</div>
                        <div className="sv-description-2">
                          We define clear brand directions through research, positioning, and strategic
                          thinking that create a strong foundation for growth, helping brands communicate with
                          greater clarity.
                        </div>
                        <div className="svft-list">
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Guidelines</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Mockup</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Deck</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Logo</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Visual identity</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Packaging</div>
                          </div>
                        </div>
                      </div>
                      <div className="svl2-last">
                        <div className="svl2-last-col">
                          <img src="/images/h5.webp" loading="eager" alt="svi" className="svl-image" />
                          <div className="svl-button">
                            <Button href="/services/brand-strategy" label="Contact us" variant="only-icon" />
                          </div>
                        </div>
                        <div className="svl2-last-col">
                          <img src="/images/h6.webp" loading="eager" alt="svi" className="svl-image" />
                        </div>
                        <div className="sv-description-full">
                          We define clear brand directions through research, positioning, and strategic
                          thinking that create a strong foundation for growth, helping brands communicate with
                          greater clarity.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="service-list-2-wrap w-dyn-list">
                  <div role="list" className="service-list-2 w-dyn-items">
                    <div role="listitem" className="svl2-item w-dyn-item">
                      <div className="svl2-step">02</div>
                      <div className="svl2-content">
                        <div className="sv-title-2">Visual Identity</div>
                        <div className="sv-description-2">
                          We create distinctive visual systems that give brands a recognizable and consistent
                          presence, bringing together typography, color, imagery, and detail with purpose.
                        </div>
                        <div className="svft-list">
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Logo</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Guidelines</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Packaging</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Mockup</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Deck</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Visual identity</div>
                          </div>
                        </div>
                      </div>
                      <div className="svl2-last">
                        <div className="sv-description-full">
                          We create distinctive visual systems that give brands a recognizable and consistent
                          presence, bringing together typography, color, imagery, and detail with purpose.
                        </div>
                        <div className="svl2-last-col">
                          <img src="/images/h8.webp" loading="eager" alt="svi" className="svl-image" />
                          <div className="svl-button">
                            <Button href="/services/visual-identity" label="Contact us" variant="only-icon" />
                          </div>
                        </div>
                        <div className="svl2-last-col">
                          <img src="/images/h7.webp" loading="eager" alt="svi" className="svl-image" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="service-list-2-wrap w-dyn-list">
                  <div role="list" className="service-list-2 w-dyn-items">
                    <div role="listitem" className="svl2-item w-dyn-item">
                      <div className="svl2-step">03</div>
                      <div className="svl2-content">
                        <div className="sv-title-2">Web Design</div>
                        <div className="sv-description-2">
                          We craft intuitive digital experiences that balance visual clarity, thoughtful
                          interactions, and seamless navigation while staying true to each brand’s unique
                          character.
                        </div>
                        <div className="svft-list">
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Packaging</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Deck</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Logo</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Mockup</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Visual identity</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Guidelines</div>
                          </div>
                        </div>
                      </div>
                      <div className="svl2-last">
                        <div className="sv-description-full">
                          We craft intuitive digital experiences that balance visual clarity, thoughtful
                          interactions, and seamless navigation while staying true to each brand’s unique
                          character.
                        </div>
                        <div className="svl2-last-col">
                          <img src="/images/h9.webp" loading="eager" alt="svi" className="svl-image" />
                          <div className="svl-button">
                            <Button href="/services/web-design" label="Contact us" variant="only-icon" />
                          </div>
                        </div>
                        <div className="svl2-last-col">
                          <img src="/images/h10.webp" loading="eager" alt="svi" className="svl-image" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="service-list-2-wrap w-dyn-list">
                  <div role="list" className="service-list-2 w-dyn-items">
                    <div role="listitem" className="svl2-item last w-dyn-item">
                      <div className="svl2-step">04</div>
                      <div className="svl2-content">
                        <div className="sv-title-2">Web Development</div>
                        <div className="sv-description-2">
                          We bring ideas to life through responsive, reliable, and high-performing digital
                          experiences, built to work seamlessly across devices, screens, and interactions.
                        </div>
                        <div className="svft-list">
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Logo</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Mockup</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Visual identity</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Guidelines</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Deck</div>
                          </div>
                          <div className="svft-item-2">
                            <div className="pm-dot-4"></div>
                            <div>Packaging</div>
                          </div>
                        </div>
                      </div>
                      <div className="svl2-last">
                        <div className="sv-description-full">
                          We bring ideas to life through responsive, reliable, and high-performing digital
                          experiences, built to work seamlessly across devices, screens, and interactions.
                        </div>
                        <div className="svl2-last-col">
                          <img src="/images/h11.webp" loading="eager" alt="svi" className="svl-image" />
                          <div className="svl-button">
                            <Button href="/services/web-development" label="Contact us" variant="only-icon" />
                          </div>
                        </div>
                        <div className="svl2-last-col">
                          <img src="/images/h12.webp" loading="eager" alt="svi" className="svl-image" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="box-scroll-wrap">
              <div className="wrap-text-slip _2">
                <div className="text-slip big _2">
                  <div className="text-slip-big-2">working process</div>
                  <div className="ic-slip-wrap">
                    <img src="/images/icon.png" loading="lazy" alt="IC Slip" className="ic-slip" />
                  </div>
                  <div className="text-slip-big-2">working process</div>
                  <div className="ic-slip-wrap">
                    <img src="/images/icon.png" loading="lazy" alt="IC Slip" className="ic-slip" />
                  </div>
                  <div className="text-slip-big-2">working process</div>
                  <div className="ic-slip-wrap">
                    <img src="/images/icon.png" loading="lazy" alt="IC Slip" className="ic-slip" />
                  </div>
                  <div className="text-slip-big-2">working process</div>
                </div>
              </div>
              <div className="box-scroll">
                <div className="wp-list">
                  <div className="wpl-item-2 _1">
                    <img src="/images/i1.svg" loading="lazy" alt="ic" className="wpl-image" />
                    <div className="wpl-step-2">Step 01</div>
                    <div className="wpl-title-2">
                      {'Project '}
                      <br />
                      Discovery
                    </div>
                    <div className="wpl-description">
                      We take time to understand your vision, audience, and project requirements to build a
                      thoughtful strategy that guides every key decision.
                    </div>
                  </div>
                  <div className="wpl-item-2 background-color-2 _2">
                    <img
                      src="/images/i2.svg"
                      loading="lazy"
                      alt="ic"
                      className="wpl-image background-color-8"
                    />
                    <div className="wpl-step-2 background-color-9">Step 02</div>
                    <div className="wpl-title-2 background-color-15">
                      {'Creative '}
                      <br />
                      Execution
                    </div>
                    <div className="wpl-description background-color-6">
                      Our team brings ideas to life through engaging designs and high-quality digital
                      solutions, with a strong focus on creativity, usability, and impact.
                    </div>
                  </div>
                  <div className="wpl-item-2 background-color-7 _3">
                    <img
                      src="/images/i3.svg"
                      loading="lazy"
                      alt="ic"
                      className="wpl-image background-color-8"
                    />
                    <div className="wpl-step-2 background-color-9">Step 03</div>
                    <div className="wpl-title-2 background-color-15">
                      {'Successful '}
                      <br />
                      Launch
                    </div>
                    <div className="wpl-description background-color-6">
                      Following thorough testing and final refinements, we launch your project with confidence
                      and deliver ongoing support to help it evolve and grow.
                    </div>
                  </div>
                  <div className="wpl-item-2 background-color-12 _4">
                    <img
                      src="/images/i4.svg"
                      loading="lazy"
                      alt="ic"
                      className="wpl-image background-color-8"
                    />
                    <div className="wpl-step-2 background-color-9">Step 04</div>
                    <div className="wpl-title-2 background-color-15">
                      {'Continuous '}
                      <br />
                      support
                    </div>
                    <div className="wpl-description background-color-6">
                      We provide continuous maintenance, updates, and optimization to ensure your digital
                      solution remains reliable, effective, and ready to grow.
                    </div>
                  </div>
                  <div className="wpl-item-2 background-color-12 _5">
                    <img
                      src="/images/5.svg"
                      loading="lazy"
                      alt="ic"
                      className="wpl-image background-color-8"
                    />
                    <div className="wpl-step-2 background-color-9 _2">Step 05</div>
                    <div className="wpl-title-2 background-color-15">Growth Optimization</div>
                    <div className="wpl-description background-color-6">
                      We continuously optimize and innovate to help your digital presence evolve, adapt, and
                      succeed in an ever-changing digital environment.
                    </div>
                  </div>
                </div>
              </div>
              <div className="box-scroll-button">
                <Button href="/contact-us" label="let’s start" variant="base-light" />
              </div>
            </div>
          </section>
          <section className="ss-pf-wrap">
            <div
              data-wf-target={'[[["6a9fe26ea1a780f1be3dbd74","60c50914-e400-3540-0d1c-338d10fc58bf"],[]]]'}
              className="pf-prefix-wrap"
            >
              <div className="pf-prefix-heading">
                <div data-wf--heading-component--variant="base" className="heading-component">
                  <div className="subtitle-slip subtitle">
                    <div className="partner-image-list">
                      <div>featured project — featured project —</div>
                      <div>featured project — featured project —</div>
                      <div>featured project — featured project —</div>
                      <div>featured project — featured project —</div>
                    </div>
                    <div className="partner-image-list">
                      <div>featured project — featured project —</div>
                      <div>featured project — featured project —</div>
                      <div>featured project — featured project —</div>
                      <div>featured project — featured project —</div>
                    </div>
                  </div>
                  <h2 {...{ splittext: '' }} className="heading">
                    What We’ve Built
                  </h2>
                </div>
              </div>
              <div className="pf-image-prefix-wrap">
                <img
                  src="/images/sv14-2.webp"
                  loading="lazy"
                  sizes="100vw"
                  srcSet="/images/sv14-p-500-2.webp 500w, /images/sv14-p-800-2.webp 800w, /images/sv14-p-1080-2.webp 1080w, /images/sv14-p-1600-2.webp 1600w, /images/sv14-2.webp 1920w"
                  alt="aaa"
                  className="pf-image-prefix"
                />
              </div>
              <div className="pf-img-shape">
                <img
                  src="/images/shape.png"
                  loading="lazy"
                  sizes="100vw"
                  srcSet="/images/shape-p-500.png 500w, /images/shape-p-800.png 800w, /images/shape.png 1380w"
                  alt="aaa"
                  className="img-shape"
                />
              </div>
            </div>
            <div className="pf-wrap">
              <div className="pf-wrap-item _1">
                <div className="pf-scroll-wrap w-dyn-list">
                  <div role="list" className="pf-list w-dyn-items">
                    <div role="listitem" className="pf-item w-dyn-item">
                      <div className="wrap-text-slip _2 sv">
                        <div className="text-slip big _2">
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                        </div>
                        <div className="text-slip big _2">
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                        </div>
                      </div>
                      <div className="pf-content-wrap">
                        <div className="pf-left">
                          <div className="pf-category">
                            <div>Concept • Experience</div>
                          </div>
                          <div className="pf-title">
                            Shaping Bold Visions Into Distinctive Digital Experiences
                          </div>
                        </div>
                        <div className="pf-right">
                          <div className="pf-excerpt">
                            Explore selected projects shaped by thoughtful design, creative direction, and a
                            passion for creating work that leaves a lasting impression.
                          </div>
                          <Button
                            href="/portfolio/shaping-bold-visions-into-distinctive-digital-experiences"
                            label="View more"
                            variant="base-light"
                          />
                        </div>
                      </div>
                      <div className="sv-count _2">1/4</div>
                      <div className="svbg-overlay"></div>
                      <img
                        src="/images/sv14-3.webp"
                        loading="lazy"
                        alt="Shaping Bold Visions Into Distinctive Digital Experiences"
                        sizes="100vw"
                        srcSet="/images/sv14-p-500-3.webp 500w, /images/sv14-p-800-3.webp 800w, /images/sv14-p-1080-3.webp 1080w, /images/sv14-p-1600-3.webp 1600w, /images/sv14-3.webp 1920w"
                        className="sv-background"
                      />
                      <div className="opsc-btn-2">
                        <div className="ks">keep scrolling</div>
                        <div className="opsc-btn-icon _2">
                          <img src="/images/ad-2.svg" loading="lazy" alt="ad" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pf-wrap-item _2">
                <div className="pf-scroll-wrap w-dyn-list">
                  <div role="list" className="pf-list w-dyn-items">
                    <div role="listitem" className="pf-item w-dyn-item">
                      <div className="wrap-text-slip _2 sv">
                        <div className="text-slip big _2">
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                        </div>
                        <div className="text-slip big _2">
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                        </div>
                      </div>
                      <div className="pf-content-wrap">
                        <div className="pf-left">
                          <div className="pf-category">
                            <div>Innovation • Development</div>
                          </div>
                          <div className="pf-title">Crafting Ideas Into Meaningful Digital Experiences</div>
                        </div>
                        <div className="pf-right">
                          <div className="pf-excerpt">
                            Explore a digital experience built around expressive visuals, thoughtful
                            interactions, and a clear creative direction that brings the brand to life.
                          </div>
                          <Button
                            href="/portfolio/crafting-ideas-into-meaningful-digital-experiences"
                            label="View more"
                            variant="base-light"
                          />
                        </div>
                      </div>
                      <div className="sv-count">2/4</div>
                      <div className="svbg-overlay"></div>
                      <img
                        src="/images/h36.webp"
                        loading="lazy"
                        alt="Crafting Ideas Into Meaningful Digital Experiences"
                        sizes="100vw"
                        srcSet="/images/h36-p-500.webp 500w, /images/h36-p-800.webp 800w, /images/h36-p-1080.webp 1080w, /images/h36-p-1600.webp 1600w, /images/h36.webp 1920w"
                        className="sv-background"
                      />
                      <div className="opsc-btn-2">
                        <div className="ks">keep scrolling</div>
                        <div className="opsc-btn-icon _2">
                          <img src="/images/ad-2.svg" loading="lazy" alt="ad" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pf-wrap-item _3">
                <div className="pf-scroll-wrap w-dyn-list">
                  <div role="list" className="pf-list w-dyn-items">
                    <div role="listitem" className="pf-item w-dyn-item">
                      <div className="wrap-text-slip _2 sv">
                        <div className="text-slip big _2">
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                        </div>
                        <div className="text-slip big _2">
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                        </div>
                      </div>
                      <div className="pf-content-wrap">
                        <div className="pf-left">
                          <div className="pf-category">
                            <div>Creative • Technology</div>
                          </div>
                          <div className="pf-title">Creating Visual Stories That Make Brands Memorable</div>
                        </div>
                        <div className="pf-right">
                          <div className="pf-excerpt">
                            A distinctive visual identity combining bold art direction, refined typography,
                            and purposeful design to create a strong and lasting brand presence.
                          </div>
                          <Button
                            href="/portfolio/creating-visual-stories-that-make-brands-memorable"
                            label="View more"
                            variant="base-light"
                          />
                        </div>
                      </div>
                      <div className="sv-count">3/4</div>
                      <div className="svbg-overlay"></div>
                      <img
                        src="/images/h37.webp"
                        loading="lazy"
                        alt="Creating Visual Stories That Make Brands Memorable"
                        sizes="100vw"
                        srcSet="/images/h37-p-500.webp 500w, /images/h37-p-800.webp 800w, /images/h37-p-1080.webp 1080w, /images/h37.webp 1920w"
                        className="sv-background"
                      />
                      <div className="opsc-btn-2">
                        <div className="ks">keep scrolling</div>
                        <div className="opsc-btn-icon _2">
                          <img src="/images/ad-2.svg" loading="lazy" alt="ad" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pf-wrap-item _4">
                <div className="pf-scroll-wrap w-dyn-list">
                  <div role="list" className="pf-list w-dyn-items">
                    <div role="listitem" className="pf-item w-dyn-item">
                      <div className="wrap-text-slip _2 sv">
                        <div className="text-slip big _2">
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                        </div>
                        <div className="text-slip big _2">
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                          <div className="text-slip-big-2">featured project</div>
                        </div>
                      </div>
                      <div className="pf-content-wrap">
                        <div className="pf-left">
                          <div className="pf-category">
                            <div>Art Direction • Design</div>
                          </div>
                          <div className="pf-title">Turning Ideas Into Meaningful Digital Experiences</div>
                        </div>
                        <div className="pf-right">
                          <div className="pf-excerpt">
                            A modern digital platform where strategy, design, and technology come together to
                            create an engaging experience built for both people and brands.
                          </div>
                          <Button
                            href="/portfolio/turning-ideas-into-meaningful-digital-experiences"
                            label="View more"
                            variant="base-light"
                          />
                        </div>
                      </div>
                      <div className="sv-count">4/4</div>
                      <div className="svbg-overlay"></div>
                      <img
                        src="/images/h38.webp"
                        loading="lazy"
                        alt="Turning Ideas Into Meaningful Digital Experiences"
                        sizes="100vw"
                        srcSet="/images/h38-p-500.webp 500w, /images/h38-p-800.webp 800w, /images/h38-p-1080.webp 1080w, /images/h38-p-1600.webp 1600w, /images/h38.webp 1920w"
                        className="sv-background"
                      />
                      <div className="opsc-btn-2">
                        <div className="ks">keep scrolling</div>
                        <div className="opsc-btn-icon _2">
                          <img src="/images/ad-2.svg" loading="lazy" alt="ad" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="bg-dark">
            <div className="space-140px responsive"></div>
            <div className="w-layout-blockcontainer container w-container">
              <div
                data-wf--subtitle-slip--variant="color-white"
                className="subtitle-slip subtitle w-variant-c59f5906-e8ab-454f-c89b-beebd4c41610"
              >
                <div className="partner-image-list">
                  <div>{'testimonials \u2014 testimonials \u2014 '}</div>
                  <div>{'testimonials \u2014 testimonials \u2014 '}</div>
                  <div>{'testimonials \u2014 testimonials \u2014 '}</div>
                  <div>{'testimonials \u2014 testimonials \u2014 '}</div>
                </div>
                <div className="partner-image-list">
                  <div>{'testimonials \u2014 testimonials \u2014 '}</div>
                  <div>{'testimonials \u2014 testimonials \u2014 '}</div>
                  <div>{'testimonials \u2014 testimonials \u2014 '}</div>
                  <div>{'testimonials \u2014 testimonials \u2014 '}</div>
                </div>
              </div>
              <div className="sv-top">
                <div className="sv-left">
                  <h2 {...{ splittext: '' }} className="heading white">
                    What Clients Say
                  </h2>
                </div>
                <div className="sv-right">
                  <div className="fade-in-up-3">
                    By combining strategy, design, and technology, we transform ideas into meaningful digital.
                  </div>
                </div>
              </div>
              <div className="testimonial-wrap">
                <div className="tt-info">
                  <div className="tt-top">
                    <div className="tt-intro">
                      {'We\u2019ve delivered '}
                      <span className="tt-text-hl">{'150+ projects '}</span>
                      that help companies generate real results.
                    </div>
                  </div>
                  <div className="tt-bottom">
                    <div className="tt-image-wrap">
                      <img src="/images/h14.webp" loading="lazy" alt="qt" className="tt-image-circle _1" />
                      <img src="/images/h15.webp" loading="lazy" alt="qt" className="tt-image-circle" />
                      <img src="/images/h14.webp" loading="lazy" alt="qt" className="tt-image-circle" />
                      <img src="/images/h17.webp" loading="lazy" alt="qt" className="tt-image-circle" />
                    </div>
                    <img src="/images/5star.png" loading="lazy" alt="qt" className="tt-image-star" />
                    <div className="tt-title">Trusted by client worldwide</div>
                    <img src="/images/qt.png" loading="lazy" alt="qt" className="tt-quote-image" />
                  </div>
                </div>
                <div
                  data-delay="3000"
                  data-animation="slide"
                  className="testimonial-slider w-slider"
                  data-autoplay="true"
                  data-easing="ease"
                  data-hide-arrows="false"
                  data-disable-swipe="false"
                  data-autoplay-limit="0"
                  data-nav-spacing="3"
                  data-duration="500"
                  data-infinite="true"
                >
                  <div className="testimonial-slider-mask w-slider-mask">
                    <div className="testimonial-item w-slide">
                      <div className="testimonial-inner">
                        <div className="tt-star-wrap">
                          <div className="tt-star-box">
                            <img loading="lazy" src="/images/star.svg" alt="star" />
                            <div className="tt-star">4.9/5.0</div>
                          </div>
                        </div>
                        <div className="testimonial-top">
                          <div className="tt-info-wrap">
                            <div className="tt-image">
                              <img loading="lazy" src="/images/h18.webp" alt="AVatar" className="tt-img" />
                            </div>
                            <div className="tt-content">
                              <div className="tt-name">Sophia Martinez</div>
                              <div className="tt-position">Creative Manager</div>
                            </div>
                            <div className="tt-divider"></div>
                          </div>
                        </div>
                        <div className="tt-description">
                          “Working together felt like a true creative partnership. Their expertise and
                          attention to detail helped us build something that not only looks great but also
                          feels intuitive, engaging, and perfectly aligned.”
                        </div>
                      </div>
                    </div>
                    <div className="testimonial-item w-slide">
                      <div className="testimonial-inner">
                        <div className="tt-star-wrap">
                          <div className="tt-star-box">
                            <img loading="lazy" src="/images/star.svg" alt="star" />
                            <div className="tt-star">4.9/5.0</div>
                          </div>
                        </div>
                        <div className="testimonial-top">
                          <div className="tt-info-wrap">
                            <div className="tt-image">
                              <img loading="lazy" src="/images/h19.webp" alt="AVatar" className="tt-img" />
                            </div>
                            <div className="tt-content">
                              <div className="tt-name">James Carter</div>
                              <div className="tt-position">Founder, North Studio</div>
                            </div>
                            <div className="tt-divider"></div>
                          </div>
                        </div>
                        <div className="tt-description">
                          “They brought clarity to every stage of the project and transformed our ideas into a
                          digital experience that feels both intuitive and memorable.”
                        </div>
                      </div>
                    </div>
                    <div className="testimonial-item w-slide">
                      <div className="testimonial-inner">
                        <div className="tt-star-wrap">
                          <div className="tt-star-box">
                            <img loading="lazy" src="/images/star.svg" alt="star" />
                            <div className="tt-star">4.9/5.0</div>
                          </div>
                        </div>
                        <div className="testimonial-top">
                          <div className="tt-info-wrap">
                            <div className="tt-image">
                              <img
                                loading="lazy"
                                src="/images/h31.webp"
                                alt="AVatar"
                                sizes="100vw"
                                srcSet="/images/h31-p-500.webp 500w, /images/h31-p-800.webp 800w, /images/h31.webp 802w"
                                className="tt-img"
                              />
                            </div>
                            <div className="tt-content">
                              <div className="tt-name">Olivia Parker</div>
                              <div className="tt-position">UX/UI Designer</div>
                            </div>
                            <div className="tt-divider"></div>
                          </div>
                        </div>
                        <div className="tt-description">
                          "This is a first-time founder, I had no idea where to start. This template gave me
                          confidence and made the process smooth."
                        </div>
                      </div>
                    </div>
                    <div className="testimonial-item w-slide">
                      <div className="testimonial-inner">
                        <div className="tt-star-wrap">
                          <div className="tt-star-box">
                            <img loading="lazy" src="/images/star.svg" alt="star" />
                            <div className="tt-star">4.9/5.0</div>
                          </div>
                        </div>
                        <div className="testimonial-top">
                          <div className="tt-info-wrap">
                            <div className="tt-image">
                              <img
                                loading="lazy"
                                src="/images/h32.webp"
                                alt="AVatar"
                                sizes="100vw"
                                srcSet="/images/h32-p-500.webp 500w, /images/h32-p-800.webp 800w, /images/h32.webp 802w"
                                className="tt-img"
                              />
                            </div>
                            <div className="tt-content">
                              <div className="tt-name">Daniel Carter</div>
                              <div className="tt-position">Design Director</div>
                            </div>
                            <div className="tt-divider"></div>
                          </div>
                        </div>
                        <div className="tt-description">
                          "I never imagined building a site could be this easy. The template guided me at
                          every stage, and my website now feels premium."
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="left-arrow-5 w-slider-arrow-left">
                    <div className="w-icon-slider-left"></div>
                  </div>
                  <div className="right-arrow-5 w-slider-arrow-right">
                    <div className="w-icon-slider-right"></div>
                  </div>
                  <div className="slide-nav-5 w-slider-nav w-round w-num"></div>
                </div>
              </div>
              <div className="our-partner">
                <div className="op-top">
                  <div className="pn-text">our partner</div>
                  <div className="divider-partner"></div>
                </div>
                <div className="op-image">
                  <img src="/images/h20.webp" loading="lazy" alt="PN Image" className="pn-img fade-in-up" />
                  <img src="/images/h21.webp" loading="lazy" alt="PN Image" className="pn-img fade-in-up-1" />
                  <img src="/images/h22.webp" loading="lazy" alt="PN Image" className="pn-img fade-in-up-2" />
                  <img src="/images/h23.webp" loading="lazy" alt="PN Image" className="pn-img fade-in-up-3" />
                  <img src="/images/h24.webp" loading="lazy" alt="PN Image" className="pn-img fade-in-up-4" />
                </div>
              </div>
            </div>
            <div className="space-140px responsive"></div>
          </section>
          <section>
            <div className="hth-section">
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
                sizes="100vw"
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
                            Yes, we can provide ongoing creative support after launch, helping with updates,
                            new content, design improvements, and additional creative needs as your business
                            continues to grow.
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
                            Yes, we work with clients remotely through clear communication, regular updates,
                            and collaborative tools, making it easy to stay connected throughout every stage
                            of the project.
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
                            We keep you involved at key stages, sharing progress, gathering feedback, and
                            making sure the creative direction stays aligned with your goals, expectations,
                            and overall vision.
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
            </div>
          </section>
          <section className="bg-dark">
            <div className="th-wrap">
              <div className="team-name-wrap">
                <div
                  data-wf--subtitle-slip--variant="color-white"
                  className="subtitle-slip subtitle w-variant-c59f5906-e8ab-454f-c89b-beebd4c41610"
                >
                  <div className="partner-image-list">
                    <div>{'meet the team \u2014 meet the team \u2014 '}</div>
                    <div>{'meet the team \u2014 meet the team \u2014 '}</div>
                    <div>{'meet the team \u2014 meet the team \u2014 '}</div>
                    <div>{'meet the team \u2014 meet the team \u2014 '}</div>
                  </div>
                  <div className="partner-image-list">
                    <div>{'meet the team \u2014 meet the team \u2014 '}</div>
                    <div>{'meet the team \u2014 meet the team \u2014 '}</div>
                    <div>{'meet the team \u2014 meet the team \u2014 '}</div>
                    <div>{'meet the team \u2014 meet the team \u2014 '}</div>
                  </div>
                </div>
                <div className="th-team-list">
                  <a href="/team/olivia-parker" className="th-team-item _1 w-inline-block">
                    <img src="/images/ar.png" loading="lazy" alt="ar" className="th-arhv" />
                    <div className="th-team-name">Olivia Parker</div>
                    <div className="pm-dot-2 white te"></div>
                    <div className="th-team-position">Creative Director</div>
                  </a>
                  <a href="/team/lucas-anderson" className="th-team-item _2 w-inline-block">
                    <div className="th-team-name">Lucas Anderson</div>
                    <div className="pm-dot-2 white te"></div>
                    <div className="th-team-position">UX/UI Designer</div>
                    <img src="/images/ar.png" loading="lazy" alt="ar" className="th-arhv" />
                  </a>
                  <a href="/team/daniel-carter" className="th-team-item _3 w-inline-block">
                    <div className="th-team-name">Daniel Carter</div>
                    <div className="pm-dot-2 white te"></div>
                    <div className="th-team-position">Design Director</div>
                    <img src="/images/ar.png" loading="lazy" alt="ar" className="th-arhv" />
                  </a>
                  <a href="/team/maya-bennet" className="th-team-item _4 w-inline-block">
                    <img src="/images/ar.png" loading="lazy" alt="ar" className="th-arhv" />
                    <div className="th-team-name">Maya Bennet</div>
                    <div className="pm-dot-2 white te"></div>
                    <div className="th-team-position">Creative Developer</div>
                  </a>
                  <a href="/team/noah-williams" className="th-team-item _5 w-inline-block">
                    <div className="th-team-name">Noah Williams</div>
                    <div className="pm-dot-2 white te"></div>
                    <div className="th-team-position">Creative Developer</div>
                    <img src="/images/ar.png" loading="lazy" alt="ar" className="th-arhv" />
                  </a>
                </div>
              </div>
              <div className="team-image-wrap">
                <img
                  src="/images/h31.webp"
                  loading="eager"
                  sizes="(max-width: 802px) 100vw, 802px"
                  srcSet="/images/h31-p-500.webp 500w, /images/h31-p-800.webp 800w, /images/h31.webp 802w"
                  alt="member"
                  className="th-image _1"
                />
                <img
                  src="/images/h30.webp"
                  loading="eager"
                  sizes="(max-width: 802px) 100vw, 802px"
                  srcSet="/images/h30-p-500.webp 500w, /images/h30-p-800.webp 800w, /images/h30.webp 802w"
                  alt="member"
                  className="th-image _2"
                />
                <img
                  src="/images/h33.webp"
                  loading="eager"
                  sizes="(max-width: 802px) 100vw, 802px"
                  srcSet="/images/h33-p-500.webp 500w, /images/h33-p-800.webp 800w, /images/h33.webp 802w"
                  alt="member"
                  className="th-image _3"
                />
                <img
                  src="/images/h34.webp"
                  loading="eager"
                  sizes="(max-width: 802px) 100vw, 802px"
                  srcSet="/images/h34-p-500.webp 500w, /images/h34-p-800.webp 800w, /images/h34.webp 802w"
                  alt="member"
                  className="th-image _4"
                />
                <img
                  src="/images/h32.webp"
                  loading="eager"
                  sizes="(max-width: 802px) 100vw, 802px"
                  srcSet="/images/h32-p-500.webp 500w, /images/h32-p-800.webp 800w, /images/h32.webp 802w"
                  alt="member"
                  className="th-image _5"
                />
              </div>
            </div>
          </section>
          <section>
            <div className="space-140px responsive"></div>
            <div className="w-layout-blockcontainer container w-container">
              <div data-wf--subtitle-slip--variant="base" className="subtitle-slip subtitle">
                <div className="partner-image-list">
                  <div>{'LATEST NEWs \u2014 LATEST NEWs \u2014 '}</div>
                  <div>{'LATEST NEWs \u2014 LATEST NEWs \u2014 '}</div>
                  <div>{'LATEST NEWs \u2014 LATEST NEWs \u2014 '}</div>
                  <div>{'LATEST NEWs \u2014 LATEST NEWs \u2014 '}</div>
                </div>
                <div className="partner-image-list">
                  <div>{'LATEST NEWs \u2014 LATEST NEWs \u2014 '}</div>
                  <div>{'LATEST NEWs \u2014 LATEST NEWs \u2014 '}</div>
                  <div>{'LATEST NEWs \u2014 LATEST NEWs \u2014 '}</div>
                  <div>{'LATEST NEWs \u2014 LATEST NEWs \u2014 '}</div>
                </div>
              </div>
              <div className="lt-top">
                <div className="lt-left">
                  <h2 {...{ splittext: '' }} className="heading">
                    Perspectives From Our Creative World
                  </h2>
                </div>
                <div className="lt-right fade-in-up-4">
                  <div>
                    By combining strategy, design, and technology, we transform ideas into meaningful digital.
                  </div>
                  <Button href="/news" label="read more" />
                </div>
              </div>
              <div className="lt-bottom">
                <div className="drag-wrap">
                  <div>
                    drag to
                    <br />
                    {' move'}
                  </div>
                </div>
                <div
                  data-delay="4000"
                  data-animation="slide"
                  className="post-slider-wrap w-slider"
                  data-autoplay="false"
                  data-easing="ease"
                  data-hide-arrows="false"
                  data-disable-swipe="false"
                  data-autoplay-limit="0"
                  data-nav-spacing="3"
                  data-duration="500"
                  data-infinite="true"
                >
                  <div className="post-slider-mask w-slider-mask">
                    <div className="post-slider w-slide">
                      <div className="post-list-wrap w-dyn-list">
                        <div role="list" className="post-list carousel w-dyn-items">
                          <div role="listitem" className="post-item w-dyn-item">
                            <div className="post-item-inner">
                              <div className="pl-content">
                                <div className="post-date">
                                  <div className="post-day">12</div>
                                  <div className="divider-post"></div>
                                  <div className="post-month">Sep</div>
                                </div>
                                <div className="space-blank"></div>
                                <div className="post-category">Design / Development</div>
                                <div className="pl-title">From Concept To Digital Experience</div>
                                <div className="pl-excerpt">
                                  Learn how strategic thinking and creative design work together to build
                                  brands.
                                </div>
                              </div>
                              <div className="pl-image">
                                <img
                                  alt="From Concept To Digital Experience"
                                  loading="lazy"
                                  src="/images/p8.webp"
                                  className="pl-main-image"
                                />
                              </div>
                            </div>
                            <a
                              href="/post/from-concept-to-digital-experience"
                              className="post-link-box w-inline-block"
                            ></a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="post-slider w-slide">
                      <div className="post-list-wrap w-dyn-list">
                        <div role="list" className="post-list carousel w-dyn-items">
                          <div role="listitem" className="post-item w-dyn-item">
                            <div className="post-item-inner">
                              <div className="pl-content">
                                <div className="post-date">
                                  <div className="post-day">12</div>
                                  <div className="divider-post"></div>
                                  <div className="post-month">Sep</div>
                                </div>
                                <div className="space-blank"></div>
                                <div className="post-category">Strategy / Branding</div>
                                <div className="pl-title">Why Great Brands Feel Different</div>
                                <div className="pl-excerpt">
                                  Discover practical insights for creating consistent brands ...
                                </div>
                              </div>
                              <div className="pl-image">
                                <img
                                  alt="Why Great Brands Feel Different"
                                  loading="lazy"
                                  src="/images/p7.webp"
                                  className="pl-main-image"
                                />
                              </div>
                            </div>
                            <a
                              href="/post/why-great-brands-feel-different"
                              className="post-link-box w-inline-block"
                            ></a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="post-slider w-slide">
                      <div className="post-list-wrap w-dyn-list">
                        <div role="list" className="post-list carousel w-dyn-items">
                          <div role="listitem" className="post-item w-dyn-item">
                            <div className="post-item-inner">
                              <div className="pl-content">
                                <div className="post-date">
                                  <div className="post-day">12</div>
                                  <div className="divider-post"></div>
                                  <div className="post-month">Sep</div>
                                </div>
                                <div className="space-blank"></div>
                                <div className="post-category">Design / Innovation</div>
                                <div className="pl-title">Designing Experiences That Matter</div>
                                <div className="pl-excerpt">
                                  Learn how thoughtful design and strategy can transform ideas into
                                  distinctive .
                                </div>
                              </div>
                              <div className="pl-image">
                                <img
                                  alt="Designing Experiences That Matter"
                                  loading="lazy"
                                  src="/images/p6.webp"
                                  className="pl-main-image"
                                />
                              </div>
                            </div>
                            <a
                              href="/post/designing-experiences-that-matter"
                              className="post-link-box w-inline-block"
                            ></a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="post-slider w-slide">
                      <div className="post-list-wrap w-dyn-list">
                        <div role="list" className="post-list carousel w-dyn-items">
                          <div role="listitem" className="post-item w-dyn-item">
                            <div className="post-item-inner">
                              <div className="pl-content">
                                <div className="post-date">
                                  <div className="post-day">12</div>
                                  <div className="divider-post"></div>
                                  <div className="post-month">Sep</div>
                                </div>
                                <div className="space-blank"></div>
                                <div className="post-category">Creative / Strategy</div>
                                <div className="pl-title">Ideas That Shape What Comes Next</div>
                                <div className="pl-excerpt">
                                  Explore creative approaches that help businesses build stronger brands .
                                </div>
                              </div>
                              <div className="pl-image">
                                <img
                                  alt="Ideas That Shape What Comes Next"
                                  loading="lazy"
                                  src="/images/p5.webp"
                                  className="pl-main-image"
                                />
                              </div>
                            </div>
                            <a
                              href="/post/ideas-that-shape-what-comes-next"
                              className="post-link-box w-inline-block"
                            ></a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="post-slider w-slide">
                      <div className="post-list-wrap w-dyn-list">
                        <div role="list" className="post-list carousel w-dyn-items">
                          <div role="listitem" className="post-item w-dyn-item">
                            <div className="post-item-inner">
                              <div className="pl-content">
                                <div className="post-date">
                                  <div className="post-day">12</div>
                                  <div className="divider-post"></div>
                                  <div className="post-month">Sep</div>
                                </div>
                                <div className="space-blank"></div>
                                <div className="post-category">Innovation / Development</div>
                                <div className="pl-title">The Art of Meaningful Digital Design</div>
                                <div className="pl-excerpt">
                                  Discover the ideas and strategies behind memorable brands and meaningful .
                                </div>
                              </div>
                              <div className="pl-image">
                                <img
                                  alt="The Art of Meaningful Digital Design"
                                  loading="lazy"
                                  src="/images/p4.webp"
                                  className="pl-main-image"
                                />
                              </div>
                            </div>
                            <a
                              href="/post/the-art-of-meaningful-digital-design"
                              className="post-link-box w-inline-block"
                            ></a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="post-slider w-slide">
                      <div className="post-list-wrap w-dyn-list">
                        <div role="list" className="post-list carousel w-dyn-items">
                          <div role="listitem" className="post-item w-dyn-item">
                            <div className="post-item-inner">
                              <div className="pl-content">
                                <div className="post-date">
                                  <div className="post-day">11</div>
                                  <div className="divider-post"></div>
                                  <div className="post-month">Sep</div>
                                </div>
                                <div className="space-blank"></div>
                                <div className="post-category">Innovation / Development</div>
                                <div className="pl-title">Building Brands That Truly Stand Out</div>
                                <div className="pl-excerpt">
                                  Explore the principles behind distinctive brand identities and how strategic
                                  creativity.
                                </div>
                              </div>
                              <div className="pl-image">
                                <img
                                  alt="Building Brands That Truly Stand Out"
                                  loading="lazy"
                                  src="/images/p3.webp"
                                  className="pl-main-image"
                                />
                              </div>
                            </div>
                            <a
                              href="/post/building-brands-that-truly-stand-out"
                              className="post-link-box w-inline-block"
                            ></a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="left-arrow-4 w-slider-arrow-left">
                    <div className="w-icon-slider-left"></div>
                  </div>
                  <div className="right-arrow-4 w-slider-arrow-right">
                    <div className="w-icon-slider-right"></div>
                  </div>
                  <div className="slide-nav-4 w-slider-nav w-round w-num"></div>
                </div>
              </div>
            </div>
            <div className="space-150px responsive"></div>
          </section>
          <section className="bg-dark">
            <div className="git-scroll-content">
              <div className="git-scroll-image-wrap">
                <img
                  src="/images/h25.webp"
                  loading="lazy"
                  sizes="100vw"
                  srcSet="/images/h25-p-500.webp 500w, /images/h25-p-800.webp 800w, /images/h25-p-1080.webp 1080w, /images/h25-p-1600.webp 1600w, /images/h25.webp 1920w"
                  alt="imscroll"
                  className="git-scroll-image"
                />
                <div className="git-scroll-image overlay"></div>
              </div>
              <div className="git-content">
                <div className="git-subtitle-slip">
                  <div className="subtitle-slip subtitle git">
                    <div className="partner-image-list">
                      <div>{'get in touch - get in touch - '}</div>
                      <div>{'get in touch - get in touch - '}</div>
                      <div>{'get in touch - get in touch - '}</div>
                      <div>{'get in touch - get in touch - '}</div>
                    </div>
                    <div className="partner-image-list">
                      <div>{'get in touch - get in touch - '}</div>
                      <div>{'get in touch - get in touch - '}</div>
                      <div>{'get in touch - get in touch - '}</div>
                      <div>{'get in touch - get in touch - '}</div>
                    </div>
                  </div>
                </div>
                <h2 className="git-title">Start With Us</h2>
                <div className="git-description">
                  We’re passionate about innovation, brilliant ideas and the execution that brings it all
                  together in one beautiful experience.
                </div>
              </div>
              <div className="git-scroll-image-col-1">
                <div className="gits-image">
                  <img src="/images/h26.webp" loading="lazy" alt="asas" className="gits-img" />
                </div>
                <div className="gits-image">
                  <img src="/images/h28.webp" loading="lazy" alt="asas" className="gits-img" />
                </div>
              </div>
              <div className="git-scroll-image-col-1 _2">
                <div className="gits-image">
                  <img src="/images/h27.webp" loading="lazy" alt="asas" className="gits-img" />
                </div>
                <div className="gits-image">
                  <img src="/images/h29.webp" loading="lazy" alt="asas" className="gits-img" />
                </div>
              </div>
            </div>
            <div className="divider-main"></div>
          </section>
        </div>
        <SiteFooter currentPath="/" pageId="6a9fe26ea1a780f1be3dbd74" />
        <SiteMobileNav currentPath="/" />
        <SiteSidebarDrawer
          socialLinks={[
            { href: 'https://www.behance.net/', target: '_blank' },
            { href: 'https://linkedin.com/', target: '_blank' },
            { href: 'https://facebook.com/', target: '_blank' },
            { href: 'https://x.com/', target: '_blank' },
          ]}
        />
      </div>
    </>
  );
}
