import { SiteSidebarDrawer } from '../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteMobileNav } from '../components/layout/SiteMobileNav';
import { SiteHeader } from '../components/layout/SiteHeader';
export default function News() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/news" />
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
              <img src="/images/p2.webp" loading="lazy" alt="PTT IMG1" className="ptt-img2" />
            </div>
            <div className="ptt-title-wrap">
              <h1 className="heading-page-title">News</h1>
              <div className="ptt-title-wrap-bottom">
                <div className="ptt-description">
                  Discover creative insights, studio updates, industry trends, and stories behind our latest
                  work.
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
              <div
                data-current="All"
                data-easing="ease"
                data-duration-in="300"
                data-duration-out="100"
                className="post-tab w-tabs"
              >
                <div className="tab-wrap-title w-tab-menu">
                  <a data-w-tab="All" className="tab-title w-inline-block w-tab-link w--current">
                    <div>
                      All
                      <br />
                    </div>
                  </a>
                  <a data-w-tab="Tab 3" className="tab-title w-inline-block w-tab-link">
                    <div>Innovation</div>
                  </a>
                  <a data-w-tab="Tab 4" className="tab-title w-inline-block w-tab-link">
                    <div>Development</div>
                  </a>
                  <a data-w-tab="Tab 5" className="tab-title w-inline-block w-tab-link">
                    <div>Design</div>
                  </a>
                  <a data-w-tab="Tab 6" className="tab-title w-inline-block w-tab-link">
                    <div>Strategy</div>
                  </a>
                </div>
                <div className="w-tab-content">
                  <div data-w-tab="All" className="w-tab-pane w--tab-active">
                    <div className="post-list-wrap w-dyn-list">
                      <div role="list" className="post-list w-dyn-items">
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
                                src="/images/p8.webp"
                                loading="lazy"
                                alt="From Concept To Digital Experience"
                                className="pl-main-image"
                              />
                            </div>
                          </div>
                          <a
                            href="/post/from-concept-to-digital-experience"
                            className="post-link-box w-inline-block"
                          >
                            <div>Link box</div>
                          </a>
                        </div>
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
                                src="/images/p7.webp"
                                loading="lazy"
                                alt="Why Great Brands Feel Different"
                                className="pl-main-image"
                              />
                            </div>
                          </div>
                          <a
                            href="/post/why-great-brands-feel-different"
                            className="post-link-box w-inline-block"
                          >
                            <div>Link box</div>
                          </a>
                        </div>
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
                                Learn how thoughtful design and strategy can transform ideas into distinctive
                                .
                              </div>
                            </div>
                            <div className="pl-image">
                              <img
                                src="/images/p6.webp"
                                loading="lazy"
                                alt="Designing Experiences That Matter"
                                className="pl-main-image"
                              />
                            </div>
                          </div>
                          <a
                            href="/post/designing-experiences-that-matter"
                            className="post-link-box w-inline-block"
                          >
                            <div>Link box</div>
                          </a>
                        </div>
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
                                src="/images/p5.webp"
                                loading="lazy"
                                alt="Ideas That Shape What Comes Next"
                                className="pl-main-image"
                              />
                            </div>
                          </div>
                          <a
                            href="/post/ideas-that-shape-what-comes-next"
                            className="post-link-box w-inline-block"
                          >
                            <div>Link box</div>
                          </a>
                        </div>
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
                                src="/images/p4.webp"
                                loading="lazy"
                                alt="The Art of Meaningful Digital Design"
                                className="pl-main-image"
                              />
                            </div>
                          </div>
                          <a
                            href="/post/the-art-of-meaningful-digital-design"
                            className="post-link-box w-inline-block"
                          >
                            <div>Link box</div>
                          </a>
                        </div>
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
                                src="/images/p3.webp"
                                loading="lazy"
                                alt="Building Brands That Truly Stand Out"
                                className="pl-main-image"
                              />
                            </div>
                          </div>
                          <a
                            href="/post/building-brands-that-truly-stand-out"
                            className="post-link-box w-inline-block"
                          >
                            <div>Link box</div>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-w-tab="Tab 3" className="w-tab-pane">
                    <div className="post-list-wrap w-dyn-list">
                      <div role="list" className="post-list w-dyn-items">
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
                                Learn how thoughtful design and strategy can transform ideas into distinctive
                                .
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
                        </div>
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
                        </div>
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
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-w-tab="Tab 4" className="w-tab-pane">
                    <div className="post-list-wrap w-dyn-list">
                      <div role="list" className="post-list w-dyn-items">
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
                        </div>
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
                        </div>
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
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-w-tab="Tab 5" className="w-tab-pane">
                    <div className="post-list-wrap w-dyn-list">
                      <div role="list" className="post-list w-dyn-items">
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
                        </div>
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
                                Learn how thoughtful design and strategy can transform ideas into distinctive
                                .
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
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-w-tab="Tab 6" className="w-tab-pane">
                    <div className="post-list-wrap w-dyn-list">
                      <div role="list" className="post-list w-dyn-items">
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
                        </div>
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
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <div className="space-150px responsive"></div>
        </div>
        <SiteFooter currentPath="/news" pageId="6aa0c7492b94bb20b5eeee83" />
        <SiteMobileNav currentPath="/news" />
        <SiteSidebarDrawer socialLinks={[{ href: '#' }, { href: '#' }, { href: '#' }, { href: '#' }]} />
      </div>
    </>
  );
}
