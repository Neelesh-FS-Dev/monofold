import { SiteHeader } from '../components/layout/SiteHeader';
import { Button } from '../components/ui/Button';
import { SiteSidebarDrawer } from '../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteMobileNav } from '../components/layout/SiteMobileNav';
export default function Studio() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/studio" variant="compact" />
        <div className="main-content">
          <section className="section-ab1">
            <div className="ab1">
              <h1 className="ab-text">About</h1>
              <img
                src="/images/ab1.webp"
                loading="lazy"
                sizes="(max-width: 1919px) 100vw, 1920px"
                srcSet="/images/ab1-p-500.webp 500w, /images/ab1-p-800.webp 800w, /images/ab1-p-1080.webp 1080w, /images/ab1-p-1600.webp 1600w, /images/ab1.webp 1920w"
                alt="ab"
                className="image-ab"
              />
              <div className="ab-text">Studio</div>
            </div>
            <div className="hrab-text-after">
              <div className="hrab-text-bg"></div>
              <div className="hrab-text">
                We believe great work starts with curiosity, shaped by strategy, and brought to life through
                thoughtful design. By combining fresh perspectives, purposeful ideas, and a deep understanding
                of people.
              </div>
            </div>
          </section>
          <section>
            <div className="space-150px responsive"></div>
            <div className="w-layout-blockcontainer container w-container">
              <div className="ab-number-wrap">
                <div className="ab-number fade-in-up">
                  <div data-wf--counter--variant="2-numbers-sufix" className="counter">
                    <div className="counter-number-wrap">
                      <div className="counter-prefix">+</div>
                      <div className="counter-number-item _1">
                        <div className="counter-number-value">0</div>
                        <div className="counter-number-value">1</div>
                        <div className="counter-number-value">2</div>
                        <div className="counter-number-value">3</div>
                        <div className="counter-number-value">4</div>
                        <div className="counter-number-value">5</div>
                        <div className="counter-number-value">6</div>
                        <div className="counter-number-value">1</div>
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
                      <div className="counter-number-item _3 w-variant-054192cc-12ae-2346-a40a-3b899a5029ce">
                        <div className="counter-number-value">0</div>
                        <div className="counter-number-value">1</div>
                        <div className="counter-number-value">2</div>
                        <div className="counter-number-value">3</div>
                        <div className="counter-number-value">4</div>
                        <div className="counter-number-value">5</div>
                        <div className="counter-number-value">6</div>
                        <div className="counter-number-value">1</div>
                        <div className="counter-number-value">8</div>
                        <div className="counter-number-value">9</div>
                      </div>
                      <div className="counter-suffix">+</div>
                    </div>
                    <div className="counter-title">Years of experience creating meaningful brands.</div>
                  </div>
                </div>
                <div className="ab-number _2 fade-in-up">
                  <div
                    data-wf--counter--variant="hide-sufix"
                    className="counter w-variant-00b47f99-e948-987d-b69c-cdbd535d7f27"
                  >
                    <div className="counter-number-wrap">
                      <div className="counter-prefix w-variant-00b47f99-e948-987d-b69c-cdbd535d7f27">+</div>
                      <div className="counter-number-item _1">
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
                        <div className="counter-number-value">2</div>
                        <div className="counter-number-value">4</div>
                        <div className="counter-number-value">5</div>
                        <div className="counter-number-value">6</div>
                        <div className="counter-number-value">7</div>
                        <div className="counter-number-value">8</div>
                        <div className="counter-number-value">9</div>
                      </div>
                      <div className="counter-number-item _3">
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
                      <div className="counter-suffix w-variant-00b47f99-e948-987d-b69c-cdbd535d7f27"></div>
                    </div>
                    <div className="counter-title">
                      Projects shaped with purpose
                      <br />
                      across diverse industries.
                    </div>
                  </div>
                </div>
                <div className="ab-number _3 fade-in-up">
                  <div data-wf--counter--variant="2-numbers-sufix" className="counter">
                    <div className="counter-number-wrap">
                      <div className="counter-prefix">+</div>
                      <div className="counter-number-item _1">
                        <div className="counter-number-value">0</div>
                        <div className="counter-number-value">1</div>
                        <div className="counter-number-value">2</div>
                        <div className="counter-number-value">3</div>
                        <div className="counter-number-value">4</div>
                        <div className="counter-number-value">5</div>
                        <div className="counter-number-value">6</div>
                        <div className="counter-number-value">9</div>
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
                      <div className="counter-number-item _3 w-variant-054192cc-12ae-2346-a40a-3b899a5029ce">
                        <div className="counter-number-value">0</div>
                        <div className="counter-number-value">1</div>
                        <div className="counter-number-value">2</div>
                        <div className="counter-number-value">3</div>
                        <div className="counter-number-value">4</div>
                        <div className="counter-number-value">5</div>
                        <div className="counter-number-value">6</div>
                        <div className="counter-number-value">1</div>
                        <div className="counter-number-value">8</div>
                        <div className="counter-number-value">9</div>
                      </div>
                      <div className="counter-suffix">%</div>
                    </div>
                    <div className="counter-title">
                      Building lasting relationships
                      <br />
                      through trusted creative partnerships.
                    </div>
                  </div>
                </div>
                <div className="ab-number _4 fade-in-up">
                  <div data-wf--counter--variant="2-numbers-sufix" className="counter">
                    <div className="counter-number-wrap">
                      <div className="counter-prefix">+</div>
                      <div className="counter-number-item _1">
                        <div className="counter-number-value">0</div>
                        <div className="counter-number-value">1</div>
                        <div className="counter-number-value">2</div>
                        <div className="counter-number-value">3</div>
                        <div className="counter-number-value">4</div>
                        <div className="counter-number-value">5</div>
                        <div className="counter-number-value">6</div>
                        <div className="counter-number-value">3</div>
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
                        <div className="counter-number-value">0</div>
                        <div className="counter-number-value">4</div>
                        <div className="counter-number-value">5</div>
                        <div className="counter-number-value">6</div>
                        <div className="counter-number-value">7</div>
                        <div className="counter-number-value">8</div>
                        <div className="counter-number-value">9</div>
                      </div>
                      <div className="counter-number-item _3 w-variant-054192cc-12ae-2346-a40a-3b899a5029ce">
                        <div className="counter-number-value">0</div>
                        <div className="counter-number-value">1</div>
                        <div className="counter-number-value">2</div>
                        <div className="counter-number-value">3</div>
                        <div className="counter-number-value">4</div>
                        <div className="counter-number-value">5</div>
                        <div className="counter-number-value">6</div>
                        <div className="counter-number-value">1</div>
                        <div className="counter-number-value">8</div>
                        <div className="counter-number-value">9</div>
                      </div>
                      <div className="counter-suffix">+</div>
                    </div>
                    <div className="counter-title">
                      Recognized for creative excellence across diverse projects.
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-150px responsive"></div>
          </section>
          <section className="section z-index-2">
            <div className="bg-custom">
              <img
                src="/images/ab2.webp"
                loading="lazy"
                sizes="100vw"
                srcSet="/images/ab2-p-500.webp 500w, /images/ab2-p-800.webp 800w, /images/ab2-p-1080.webp 1080w, /images/ab2-p-1600.webp 1600w, /images/ab2.webp 1920w"
                alt="bgg"
                className="bgct-image"
              />
              <div className="bgct-overlay"></div>
            </div>
            <div className="space-150px responsive"></div>
            <div className="w-layout-blockcontainer container w-container">
              <div
                data-wf--subtitle-slip--variant="color-white"
                className="subtitle-slip subtitle w-variant-c59f5906-e8ab-454f-c89b-beebd4c41610"
              >
                <div className="partner-image-list">
                  <div>{'Our Values \u2014 Our Values \u2014 '}</div>
                  <div>{'Our Values \u2014 Our Values \u2014 '}</div>
                  <div>{'Our Values \u2014 Our Values \u2014 '}</div>
                  <div>{'Our Values \u2014 Our Values \u2014 '}</div>
                </div>
                <div className="partner-image-list">
                  <div>{'Our Values \u2014 Our Values \u2014 '}</div>
                  <div>{'Our Values \u2014 Our Values \u2014 '}</div>
                  <div>{'Our Values \u2014 Our Values \u2014 '}</div>
                  <div>{'Our Values \u2014 Our Values \u2014 '}</div>
                </div>
              </div>
              <div className="ww-top">
                <div className="wwt-left">
                  <h2 {...{ splittext: '' }} className="heading ol">
                    Values that represent us
                  </h2>
                </div>
                <div className="wwt-right _2">
                  <div className="ol-text">
                    By combining strategy, design, and technology, we transform ideas into meaningful digital.
                  </div>
                </div>
              </div>
              <div className="ol-wrap">
                <div className="ol-text-wrap fade-zoom-in">
                  <div className="ol-title">Understanding People Beyond The Surface</div>
                  <div className="ol-description">
                    We believe great work begins with understanding. By listening closely to our clients and
                    their audiences, we uncover the needs, challenges, and opportunities that shape each
                    project.
                    <br />
                    This deeper understanding helps us look beyond the surface and create thoughtful solutions
                    that connect with people, support real goals
                  </div>
                </div>
                <div className="ol-text-wrap fade-zoom-in-2">
                  <div className="ol-title">Understanding People Beyond The Surface</div>
                  <div className="ol-description">
                    We believe great work begins with understanding. By listening closely to our clients and
                    their audiences, we uncover the needs, challenges, and opportunities that shape each
                    project.
                    <br />
                    This deeper understanding helps us look beyond the surface and create thoughtful solutions
                    that connect with people, support real goals
                  </div>
                </div>
                <div className="ol-text-wrap _3 fade-zoom-in-4">
                  <div className="ol-title">Exploring New Ideas And Future Possibilities</div>
                  <div className="ao-col-1 _2">
                    <div className="pl-list _2">
                      <div className="pm-dot-2"></div>
                      <div>Embrace fresh perspectives</div>
                    </div>
                    <div className="pl-list _2">
                      <div className="pm-dot-2"></div>
                      <div>Challenging familiar ideas with fresh thinking</div>
                    </div>
                    <div className="pl-list _2">
                      <div className="pm-dot-2"></div>
                      <div>Challenging familiar ideas with fresh thinking</div>
                    </div>
                    <div className="pl-list _2">
                      <div className="pm-dot-2"></div>
                      <div>Refining concepts through curiosity</div>
                    </div>
                    <div className="pl-list _2">
                      <div className="pm-dot-2"></div>
                      <div>Creating solutions that stay relevant</div>
                    </div>
                  </div>
                  <div className="olcc"></div>
                </div>
              </div>
            </div>
            <div className="space-150px responsive"></div>
          </section>
          <section>
            <div className="wcu-wrap">
              <div className="wcu-text">
                <div className="wcu-text-first">Why Choose Us to Shape Ideas Into Meaningful Work</div>
              </div>
              <div className="card-wrap-list">
                <div className="w-layout-blockcontainer container _2 w-container">
                  <div className="card-wrap">
                    <div className="cart-item-1">
                      <div data-wf--cart-item--variant="base" className="cart-item">
                        <div className="card-title">Strategic Thinking</div>
                        <div className="card-image-wrap">
                          <img loading="lazy" src="/images/c1.png" alt="card image" className="card-image" />
                        </div>
                        <div className="card-step">01</div>
                        <div className="card-description">
                          We look beyond the brief to understand your goals, audience, and opportunities,
                          creating ideas with a clear strategic direction that brings focus, purpose.
                        </div>
                      </div>
                    </div>
                    <div className="cart-item-2">
                      <div
                        data-wf--cart-item--variant="background-2"
                        className="cart-item w-variant-81e5b04a-b458-5da3-87d5-b1a177aad301"
                      >
                        <div className="card-title w-variant-81e5b04a-b458-5da3-87d5-b1a177aad301">
                          Creative Perspective
                        </div>
                        <div className="card-image-wrap">
                          <img loading="lazy" src="/images/c2.png" alt="card image" className="card-image" />
                        </div>
                        <div className="card-step w-variant-81e5b04a-b458-5da3-87d5-b1a177aad301">02</div>
                        <div className="card-description">
                          We explore fresh perspectives and unexpected ideas, turning thoughtful concepts into
                          distinctive visual experiences that feel relevant.
                        </div>
                      </div>
                    </div>
                    <div className="cart-item-3">
                      <div
                        data-wf--cart-item--variant="background-3"
                        className="cart-item w-variant-87010278-b2de-0a30-778d-2810a7dcbf61"
                      >
                        <div className="card-title">Collaborative Process</div>
                        <div className="card-image-wrap">
                          <img loading="lazy" src="/images/c3.png" alt="card image" className="card-image" />
                        </div>
                        <div className="card-step">03</div>
                        <div className="card-description">
                          We work closely with our clients at every stage, keeping communication open and
                          ideas moving forward through a collaborative and thoughtful process.
                        </div>
                      </div>
                    </div>
                    <div className="cart-item-4">
                      <div
                        data-wf--cart-item--variant="background-4"
                        className="cart-item w-variant-3067824b-efb3-7f61-6601-332d3045970c"
                      >
                        <div className="card-title">Built to Make an Impact</div>
                        <div className="card-image-wrap">
                          <img loading="lazy" src="/images/c4.png" alt="card image" className="card-image" />
                        </div>
                        <div className="card-step">
                          04
                          <br />
                        </div>
                        <div className="card-description">
                          We create work that goes beyond looking good, connecting with people, strengthening
                          your brand, and delivering meaningful value.
                        </div>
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
              <div className="aa-wrap">
                <div className="aa-left">
                  <div data-wf--subtitle-slip--variant="base" className="subtitle-slip subtitle">
                    <div className="partner-image-list">
                      <div>AWARDS — AWARDS — AWARDS — AWARDS —</div>
                      <div>AWARDS — AWARDS — AWARDS — AWARDS —</div>
                      <div>AWARDS — AWARDS — AWARDS — AWARDS —</div>
                      <div>AWARDS — AWARDS — AWARDS — AWARDS —</div>
                    </div>
                    <div className="partner-image-list">
                      <div>AWARDS — AWARDS — AWARDS — AWARDS —</div>
                      <div>AWARDS — AWARDS — AWARDS — AWARDS —</div>
                      <div>AWARDS — AWARDS — AWARDS — AWARDS —</div>
                      <div>AWARDS — AWARDS — AWARDS — AWARDS —</div>
                    </div>
                  </div>
                </div>
                <div className="aa-right">
                  <h2 {...{ splittext: '' }} className="heading fade-in-up">
                    Awards Achievement
                  </h2>
                </div>
              </div>
              <div className="aa-list-wrap">
                <div className="aa-list">
                  <div className="aa-item _1 fade-in-right">
                    <div className="aa-bg-hover"></div>
                    <div className="aa-date">2023</div>
                    <div className="aa-title">CSS Design Awards</div>
                    <div className="aa-description">Special Kudos — Website Design</div>
                  </div>
                  <div className="aa-item _2 fade-in-right-1">
                    <div className="aa-bg-hover"></div>
                    <div className="aa-date">2024</div>
                    <div className="aa-title">The D&AD Awards</div>
                    <div className="aa-description">Honorable Mention — Digital Experience</div>
                  </div>
                  <div className="aa-item _3 fade-in-right-2">
                    <div className="aa-bg-hover"></div>
                    <div className="aa-date">2017</div>
                    <div className="aa-title">FWA</div>
                    <div className="aa-description">Site of the Day — Digital Experience</div>
                  </div>
                  <div className="aa-item _4">
                    <div className="aa-bg-hover"></div>
                    <div className="aa-date">2019</div>
                    <div className="aa-title">The Webby Awards</div>
                    <div className="aa-description">Special Kudos — Website Design</div>
                  </div>
                  <div className="aa-item last fade-in-right-4">
                    <div className="aa-bg-hover"></div>
                    <div className="aa-date">2020</div>
                    <div className="aa-title">Awwwards</div>
                    <div className="aa-description">Honorable Mention — Digital Experience</div>
                  </div>
                </div>
                <div className="aa-image-wrap">
                  <img src="/images/ab3.webp" loading="lazy" alt="â" className="aa-image _1" />
                  <img src="/images/aw2.png" loading="lazy" alt="â" className="aa-image _2" />
                  <img src="/images/aw3.png" loading="lazy" alt="â" className="aa-image _3" />
                  <img src="/images/aw4.png" loading="lazy" alt="â" className="aa-image _4" />
                  <img src="/images/aw5.png" loading="lazy" alt="â" className="aa-image _5" />
                </div>
              </div>
            </div>
            <div className="space-150px responsive"></div>
          </section>
          <section className="section-history">
            <div className="w-layout-blockcontainer container w-container">
              <div className="history">
                <div className="hi-content">
                  <div className="hi-image-list-1">
                    <img src="/images/h1-1.png" loading="lazy" alt="IMGl1d" className="hil1 _1" />
                    <img src="/images/h1-2.png" loading="lazy" alt="IMGl1d" className="hil1 _2" />
                    <img src="/images/h1-3.png" loading="lazy" alt="IMGl1d" className="hil1 _3" />
                    <img src="/images/h1-4.png" loading="lazy" alt="IMGl1d" className="hil1 _4" />
                    <img src="/images/h1-5.png" loading="lazy" alt="IMGl1d" className="hil1 _5" />
                  </div>
                  <div className="hi-image-list-2">
                    <img src="/images/h2-1.png" loading="lazy" alt="IMGl1d" className="hil2 _1" />
                    <img src="/images/h2-2.png" loading="lazy" alt="IMGl1d" className="hil2 _2" />
                    <img src="/images/h2-3.png" loading="lazy" alt="IMGl1d" className="hil2 _3" />
                    <img src="/images/h2-4.png" loading="lazy" alt="IMGl1d" className="hil2 _4" />
                    <img src="/images/h2-5.png" loading="lazy" alt="IMGl1d" className="hil2 _5" />
                  </div>
                  <div className="hi-date-list">
                    <div className="hi-date-list-wrap">
                      <div className="hict-date">1990</div>
                      <div className="hict-date">2000</div>
                      <div className="hict-date">2010</div>
                      <div className="hict-date">2020</div>
                      <div className="hict-date">2025</div>
                    </div>
                  </div>
                  <div className="hict-title-list">
                    <div className="hict-title-list-wrap">
                      <div className="hict-title">Innovation — Always Moving Forward</div>
                      <div className="hict-title">Growth — Building New Possibilities</div>
                      <div className="hict-title">Evolution — Shaping a Better Future</div>
                      <div className="hict-title">Transformation — Embracing New Challenges</div>
                      <div className="hict-title">Future — Creating What Comes Next</div>
                    </div>
                  </div>
                  <div className="hict-description-list">
                    <div className="hict-description-list-wrap">
                      <div className="hict-description">
                        We stay curious, open to new ideas, and willing to challenge familiar ways of
                        thinking. By exploring emerging technologies, fresh perspectives, and evolving
                        creative approaches.
                      </div>
                      <div className="hict-description _2">
                        Growth — Building New Possibilities We expanded our vision, embraced new
                        opportunities, and continued to refine our approach. By combining experience,
                        creativity, and a commitment to meaningful progress.
                      </div>
                      <div className="hict-description _3">
                        We adapted to changing needs, explored new directions, and strengthened our
                        capabilities. By connecting innovative ideas, thoughtful strategies, and practical
                        solutions.
                      </div>
                      <div className="hict-description _4">
                        We entered a new era of possibilities, responding to change with confidence and
                        purpose. By adopting smarter methods, digital solutions, and fresh creative thinking.
                      </div>
                      <div className="hict-description _5">
                        We continue to look ahead, explore new opportunities, and push beyond expectations. By
                        combining innovation, experience, and bold ideas to shape what comes next.
                      </div>
                    </div>
                  </div>
                </div>
                <div className="hi-date-line">
                  <div className="hidl-dot-wrap">
                    <div className="hidl-dot _1"></div>
                    <div>1990</div>
                  </div>
                  <div className="hidl-dot-wrap">
                    <div className="hidl-dot _2"></div>
                    <div>2000</div>
                  </div>
                  <div className="hidl-dot-wrap">
                    <div className="hidl-dot _3"></div>
                    <div>2010</div>
                  </div>
                  <div className="hidl-dot-wrap _4">
                    <div className="hidl-dot _4"></div>
                    <div>2020</div>
                  </div>
                  <div className="hidl-dot-wrap _5">
                    <div className="hidl-dot _5"></div>
                    <div>2025</div>
                  </div>
                  <div className="hidl-line"></div>
                  <div className="hidl-line scroll"></div>
                </div>
              </div>
            </div>
          </section>
          <section>
            <div className="space-140px responsive"></div>
            <div className="w-layout-blockcontainer container w-container">
              <div data-wf--subtitle-slip--variant="base" className="subtitle-slip subtitle">
                <div className="partner-image-list">
                  <div>our team — our team — our team — our team —</div>
                  <div>our team — our team — our team — our team —</div>
                  <div>our team — our team — our team — our team —</div>
                  <div>our team — our team — our team — our team —</div>
                </div>
                <div className="partner-image-list">
                  <div>our team — our team — our team — our team —</div>
                  <div>our team — our team — our team — our team —</div>
                  <div>our team — our team — our team — our team —</div>
                  <div>our team — our team — our team — our team —</div>
                </div>
              </div>
              <div className="ot-top">
                <div className="ot-left">
                  <h2 {...{ splittext: '' }} className="heading">
                    Meet The People Behind The Work.
                  </h2>
                </div>
                <div className="wwt-right fade-in-right-2">
                  <div>
                    A diverse team of thinkers, makers, and creatives united by a shared passion for
                    meaningful work.
                  </div>
                  <Button href="/our-team" label="ALL MEMBERS" />
                </div>
              </div>
              <div className="ot-bottom">
                <div className="drag-wrap">
                  <div>
                    {'drag to '}
                    <br />
                    move
                  </div>
                </div>
                <div
                  data-delay="4000"
                  data-animation="slide"
                  className="ot-slider-wrap w-slider"
                  data-autoplay="true"
                  data-easing="ease"
                  data-hide-arrows="false"
                  data-disable-swipe="false"
                  data-autoplay-limit="0"
                  data-nav-spacing="3"
                  data-duration="500"
                  data-infinite="true"
                >
                  <div className="ot-slider-mask w-slider-mask">
                    <div className="ot-slider w-slide">
                      <div className="team-list-wrap _2 w-dyn-list">
                        <div role="list" className="team-list _2 w-dyn-items">
                          <div role="listitem" className="team-item w-dyn-item">
                            <div className="team-item-inner">
                              <a href="/team/olivia-parker" className="post-link-box w-inline-block">
                                <div>Link Box</div>
                              </a>
                              <img
                                alt="Olivia Parker"
                                loading="lazy"
                                src="/images/t2-2.webp"
                                className="team-item-image _2"
                              />
                              <div className="team-item-content _2">
                                <div className="ti-skill-content _2">
                                  <div className="ti-skill-wrap _2">
                                    <div className="pm-dot-2"></div>
                                    <div className="ti-skill">Creative Director</div>
                                  </div>
                                  <div className="ti-name _2">Olivia Parker</div>
                                </div>
                              </div>
                              <a href="/team/olivia-parker" className="ot-btn-more w-inline-block">
                                <img loading="lazy" src="/images/au.svg" alt="au" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ot-slider w-slide">
                      <div className="team-list-wrap _2 w-dyn-list">
                        <div role="list" className="team-list _2 w-dyn-items">
                          <div role="listitem" className="team-item w-dyn-item">
                            <div className="team-item-inner">
                              <a href="/team/lucas-anderson" className="post-link-box w-inline-block">
                                <div>Link Box</div>
                              </a>
                              <img
                                alt="Lucas Anderson"
                                loading="lazy"
                                src="/images/t3-2.webp"
                                className="team-item-image _2"
                              />
                              <div className="team-item-content _2">
                                <div className="ti-skill-content _2">
                                  <div className="ti-skill-wrap _2">
                                    <div className="pm-dot-2"></div>
                                    <div className="ti-skill">UX/UI Designer</div>
                                  </div>
                                  <div className="ti-name _2">Lucas Anderson</div>
                                </div>
                              </div>
                              <a href="/team/lucas-anderson" className="ot-btn-more w-inline-block">
                                <img loading="lazy" src="/images/au.svg" alt="au" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ot-slider w-slide">
                      <div className="team-list-wrap _2 w-dyn-list">
                        <div role="list" className="team-list _2 w-dyn-items">
                          <div role="listitem" className="team-item w-dyn-item">
                            <div className="team-item-inner">
                              <a href="/team/daniel-carter" className="post-link-box w-inline-block">
                                <div>Link Box</div>
                              </a>
                              <img
                                alt="Daniel Carter"
                                loading="lazy"
                                src="/images/t4-2.webp"
                                className="team-item-image _2"
                              />
                              <div className="team-item-content _2">
                                <div className="ti-skill-content _2">
                                  <div className="ti-skill-wrap _2">
                                    <div className="pm-dot-2"></div>
                                    <div className="ti-skill">Design Director</div>
                                  </div>
                                  <div className="ti-name _2">Daniel Carter</div>
                                </div>
                              </div>
                              <a href="/team/daniel-carter" className="ot-btn-more w-inline-block">
                                <img loading="lazy" src="/images/au.svg" alt="au" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ot-slider w-slide">
                      <div className="team-list-wrap _2 w-dyn-list">
                        <div role="list" className="team-list _2 w-dyn-items">
                          <div role="listitem" className="team-item w-dyn-item">
                            <div className="team-item-inner">
                              <a href="/team/maya-bennet" className="post-link-box w-inline-block">
                                <div>Link Box</div>
                              </a>
                              <img
                                alt="Maya Bennet"
                                loading="lazy"
                                src="/images/t5.webp"
                                className="team-item-image _2"
                              />
                              <div className="team-item-content _2">
                                <div className="ti-skill-content _2">
                                  <div className="ti-skill-wrap _2">
                                    <div className="pm-dot-2"></div>
                                    <div className="ti-skill">Creative Developer</div>
                                  </div>
                                  <div className="ti-name _2">Maya Bennet</div>
                                </div>
                              </div>
                              <a href="/team/maya-bennet" className="ot-btn-more w-inline-block">
                                <img loading="lazy" src="/images/au.svg" alt="au" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ot-slider w-slide">
                      <div className="team-list-wrap _2 w-dyn-list">
                        <div role="list" className="team-list _2 w-dyn-items">
                          <div role="listitem" className="team-item w-dyn-item">
                            <div className="team-item-inner">
                              <a href="/team/ethan-brooks" className="post-link-box w-inline-block">
                                <div>Link Box</div>
                              </a>
                              <img
                                alt="Ethan Brooks"
                                loading="lazy"
                                src="/images/t6-2.webp"
                                className="team-item-image _2"
                              />
                              <div className="team-item-content _2">
                                <div className="ti-skill-content _2">
                                  <div className="ti-skill-wrap _2">
                                    <div className="pm-dot-2"></div>
                                    <div className="ti-skill">Brand Strategist</div>
                                  </div>
                                  <div className="ti-name _2">Ethan Brooks</div>
                                </div>
                              </div>
                              <a href="/team/ethan-brooks" className="ot-btn-more w-inline-block">
                                <img loading="lazy" src="/images/au.svg" alt="au" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ot-slider w-slide">
                      <div className="team-list-wrap _2 w-dyn-list">
                        <div role="list" className="team-list _2 w-dyn-items">
                          <div role="listitem" className="team-item w-dyn-item">
                            <div className="team-item-inner">
                              <a href="/team/noah-williams" className="post-link-box w-inline-block">
                                <div>Link Box</div>
                              </a>
                              <img
                                alt="Noah Williams"
                                loading="lazy"
                                src="/images/t7.webp"
                                className="team-item-image _2"
                              />
                              <div className="team-item-content _2">
                                <div className="ti-skill-content _2">
                                  <div className="ti-skill-wrap _2">
                                    <div className="pm-dot-2"></div>
                                    <div className="ti-skill">Creative Developer</div>
                                  </div>
                                  <div className="ti-name _2">Noah Williams</div>
                                </div>
                              </div>
                              <a href="/team/noah-williams" className="ot-btn-more w-inline-block">
                                <img loading="lazy" src="/images/au.svg" alt="au" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="left-arrow w-slider-arrow-left">
                    <div className="w-icon-slider-left"></div>
                  </div>
                  <div className="right-arrow w-slider-arrow-right">
                    <div className="w-icon-slider-right"></div>
                  </div>
                  <div className="slide-nav w-slider-nav w-round w-num"></div>
                </div>
              </div>
            </div>
            <div className="space-150px responsive"></div>
          </section>
          <section className="bg-gray">
            <div className="space-150px responsive"></div>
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
        <SiteFooter currentPath="/studio" pageId="6aa0c73543e8c4024a37bfe1" />
        <SiteMobileNav currentPath="/studio" />
        <SiteSidebarDrawer socialLinks={[{ href: '#' }, { href: '#' }, { href: '#' }, { href: '#' }]} />
      </div>
    </>
  );
}
