import { Button } from '../components/ui/Button';
import { SiteSidebarDrawer } from '../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteMobileNav } from '../components/layout/SiteMobileNav';
import { SiteHeader } from '../components/layout/SiteHeader';
export default function OurTeam() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/our-team" />
        <div className="main-content">
          <section>
            <div className="wrap-team-effect">
              <div className="wrap-ptt-team-text">
                <h1 className="ptt-team-title">People Behind</h1>
                <div className="ptt-team-title">The Work</div>
              </div>
              <div className="image-efffect-ptt-1">
                <img src="/images/t11.webp" loading="eager" alt="pttt" className="ieptt-image-1" />
                <img src="/images/t7-2.webp" loading="eager" alt="pttt" className="ieptt-image-2" />
              </div>
              <div className="image-efffect-ptt-1 _2">
                <img src="/images/t12.webp" loading="eager" alt="pttt" className="ieptt-image-1" />
                <img src="/images/t4.webp" loading="eager" alt="pttt" className="ieptt-image-2" />
              </div>
              <div className="image-efffect-ptt-1 _3">
                <img src="/images/t2.webp" loading="eager" alt="pttt" className="ieptt-image-1" />
                <img src="/images/t3.webp" loading="eager" alt="pttt" className="ieptt-image-2" />
              </div>
              <div className="image-efffect-ptt-1 _4">
                <img src="/images/t13.webp" loading="eager" alt="pttt" className="ieptt-image-1" />
                <img src="/images/t6.webp" loading="eager" alt="pttt" className="ieptt-image-2" />
              </div>
            </div>
            <div className="team-value">
              <div className="tv-wrap-image">
                <img
                  src="/images/t1.webp"
                  loading="lazy"
                  sizes="100vw"
                  srcSet="/images/t1-p-500.webp 500w, /images/t1-p-800.webp 800w, /images/t1.webp 915w"
                  alt="tim"
                  className="tv-image"
                />
              </div>
              <div className="tv-value">
                <div className="tvv-title">Values & Beliefs</div>
                <div className="tvv-description">
                  We believe great work starts with curiosity and a clear understanding of people. By
                  listening closely to our clients, their audiences, and the world around them, we uncover
                  meaningful insights.
                </div>
              </div>
              <div className="tv-list">
                <div className="ctitle-wrap">
                  <img src="/images/cc.png" loading="lazy" alt="check" />
                  <div className="tt-team">Bold Creativity</div>
                </div>
                <div className="tvv-description">
                  We turn fresh ideas into distinctive and meaningful work that helps every brand stand apart.
                </div>
                <div className="ctitle-wrap">
                  <img src="/images/cc.png" loading="lazy" alt="check" />
                  <div>Honest By Nature</div>
                </div>
                <div className="tvv-description">
                  We act with honesty, transparency, and care in every project, building trust through clear
                  communication.
                </div>
                <div className="ctitle-wrap">
                  <img src="/images/cc.png" loading="lazy" alt="check" />
                  <div>Better Together</div>
                </div>
                <div className="tvv-description">
                  We collaborate openly, share ideas, and work together to create stronger results for every
                  project.
                </div>
              </div>
            </div>
          </section>
          <div className="space-140px responsive"></div>
          <section>
            <div className="w-layout-blockcontainer container w-container">
              <div data-wf--heading-component--variant="base" className="heading-component">
                <div className="subtitle-slip subtitle">
                  <div className="partner-image-list">
                    <div>Meet The teams — Meet The teams —</div>
                    <div>Meet The teams — Meet The teams —</div>
                    <div>Meet The teams — Meet The teams —</div>
                    <div>Meet The teams — Meet The teams —</div>
                  </div>
                  <div className="partner-image-list">
                    <div>Meet The teams — Meet The teams —</div>
                    <div>Meet The teams — Meet The teams —</div>
                    <div>Meet The teams — Meet The teams —</div>
                    <div>Meet The teams — Meet The teams —</div>
                  </div>
                </div>
                <h2 {...{ splittext: '' }} className="heading">
                  Our Creative Team
                </h2>
              </div>
              <div
                data-current="All"
                data-easing="ease"
                data-duration-in="300"
                data-duration-out="100"
                className="post-tab team w-tabs"
              >
                <div className="tab-wrap-title team w-tab-menu">
                  <a data-w-tab="All" className="tab-title w-inline-block w-tab-link w--current">
                    <div>
                      All
                      <br />
                    </div>
                  </a>
                  <a data-w-tab="Tab 3" className="tab-title w-inline-block w-tab-link">
                    <div>Creative</div>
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
                    <div className="team-list-wrap w-dyn-list">
                      <div role="list" className="team-list w-dyn-items">
                        <div role="listitem" className="team-item fade-in-up w-dyn-item">
                          <div className="team-item-inner">
                            <a href="/team/olivia-parker" className="post-link-box w-inline-block">
                              <div>Link Box</div>
                            </a>
                            <img
                              src="/images/t2-2.webp"
                              loading="lazy"
                              alt="Olivia Parker"
                              className="team-item-image"
                            />
                            <div className="team-item-content">
                              <div className="ti-skill-content">
                                <div className="ti-name">Olivia Parker</div>
                                <div className="ti-skill-wrap">
                                  <div className="pm-dot-2"></div>
                                  <div className="ti-skill">Creative Director</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div role="listitem" className="team-item fade-in-up w-dyn-item">
                          <div className="team-item-inner">
                            <a href="/team/lucas-anderson" className="post-link-box w-inline-block">
                              <div>Link Box</div>
                            </a>
                            <img
                              src="/images/t3-2.webp"
                              loading="lazy"
                              alt="Lucas Anderson"
                              className="team-item-image"
                            />
                            <div className="team-item-content">
                              <div className="ti-skill-content">
                                <div className="ti-name">Lucas Anderson</div>
                                <div className="ti-skill-wrap">
                                  <div className="pm-dot-2"></div>
                                  <div className="ti-skill">UX/UI Designer</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div role="listitem" className="team-item fade-in-up w-dyn-item">
                          <div className="team-item-inner">
                            <a href="/team/daniel-carter" className="post-link-box w-inline-block">
                              <div>Link Box</div>
                            </a>
                            <img
                              src="/images/t4-2.webp"
                              loading="lazy"
                              alt="Daniel Carter"
                              className="team-item-image"
                            />
                            <div className="team-item-content">
                              <div className="ti-skill-content">
                                <div className="ti-name">Daniel Carter</div>
                                <div className="ti-skill-wrap">
                                  <div className="pm-dot-2"></div>
                                  <div className="ti-skill">Design Director</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div role="listitem" className="team-item fade-in-up w-dyn-item">
                          <div className="team-item-inner">
                            <a href="/team/maya-bennet" className="post-link-box w-inline-block">
                              <div>Link Box</div>
                            </a>
                            <img
                              src="/images/t5.webp"
                              loading="lazy"
                              alt="Maya Bennet"
                              className="team-item-image"
                            />
                            <div className="team-item-content">
                              <div className="ti-skill-content">
                                <div className="ti-name">Maya Bennet</div>
                                <div className="ti-skill-wrap">
                                  <div className="pm-dot-2"></div>
                                  <div className="ti-skill">Creative Developer</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div role="listitem" className="team-item fade-in-up w-dyn-item">
                          <div className="team-item-inner">
                            <a href="/team/ethan-brooks" className="post-link-box w-inline-block">
                              <div>Link Box</div>
                            </a>
                            <img
                              src="/images/t6-2.webp"
                              loading="lazy"
                              alt="Ethan Brooks"
                              className="team-item-image"
                            />
                            <div className="team-item-content">
                              <div className="ti-skill-content">
                                <div className="ti-name">Ethan Brooks</div>
                                <div className="ti-skill-wrap">
                                  <div className="pm-dot-2"></div>
                                  <div className="ti-skill">Brand Strategist</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div role="listitem" className="team-item fade-in-up w-dyn-item">
                          <div className="team-item-inner">
                            <a href="/team/noah-williams" className="post-link-box w-inline-block">
                              <div>Link Box</div>
                            </a>
                            <img
                              src="/images/t7.webp"
                              loading="lazy"
                              alt="Noah Williams"
                              className="team-item-image"
                            />
                            <div className="team-item-content">
                              <div className="ti-skill-content">
                                <div className="ti-name">Noah Williams</div>
                                <div className="ti-skill-wrap">
                                  <div className="pm-dot-2"></div>
                                  <div className="ti-skill">Creative Developer</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-w-tab="Tab 3" className="w-tab-pane">
                    <div className="team-list-wrap w-dyn-list">
                      <div role="list" className="team-list w-dyn-items">
                        <div role="listitem" className="team-item fade-in-up w-dyn-item">
                          <div className="team-item-inner">
                            <a href="/team/olivia-parker" className="post-link-box w-inline-block">
                              <div>Link Box</div>
                            </a>
                            <img
                              src="/images/t2-2.webp"
                              loading="lazy"
                              alt="Olivia Parker"
                              className="team-item-image"
                            />
                            <div className="team-item-content">
                              <div className="ti-skill-content">
                                <div className="ti-name">Olivia Parker</div>
                                <div className="ti-skill-wrap">
                                  <div className="pm-dot-2"></div>
                                  <div className="ti-skill">Creative Director</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div role="listitem" className="team-item fade-in-up w-dyn-item">
                          <div className="team-item-inner">
                            <a href="/team/maya-bennet" className="post-link-box w-inline-block">
                              <div>Link Box</div>
                            </a>
                            <img
                              src="/images/t5.webp"
                              loading="lazy"
                              alt="Maya Bennet"
                              className="team-item-image"
                            />
                            <div className="team-item-content">
                              <div className="ti-skill-content">
                                <div className="ti-name">Maya Bennet</div>
                                <div className="ti-skill-wrap">
                                  <div className="pm-dot-2"></div>
                                  <div className="ti-skill">Creative Developer</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div role="listitem" className="team-item fade-in-up w-dyn-item">
                          <div className="team-item-inner">
                            <a href="/team/noah-williams" className="post-link-box w-inline-block">
                              <div>Link Box</div>
                            </a>
                            <img
                              src="/images/t7.webp"
                              loading="lazy"
                              alt="Noah Williams"
                              className="team-item-image"
                            />
                            <div className="team-item-content">
                              <div className="ti-skill-content">
                                <div className="ti-name">Noah Williams</div>
                                <div className="ti-skill-wrap">
                                  <div className="pm-dot-2"></div>
                                  <div className="ti-skill">Creative Developer</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-w-tab="Tab 4" className="w-tab-pane">
                    <div className="team-list-wrap w-dyn-list">
                      <div role="list" className="team-list w-dyn-items">
                        <div role="listitem" className="team-item fade-in-up w-dyn-item">
                          <div className="team-item-inner">
                            <a href="/team/maya-bennet" className="post-link-box w-inline-block">
                              <div>Link Box</div>
                            </a>
                            <img
                              src="/images/t5.webp"
                              loading="lazy"
                              alt="Maya Bennet"
                              className="team-item-image"
                            />
                            <div className="team-item-content">
                              <div className="ti-skill-content">
                                <div className="ti-name">Maya Bennet</div>
                                <div className="ti-skill-wrap">
                                  <div className="pm-dot-2"></div>
                                  <div className="ti-skill">Creative Developer</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div role="listitem" className="team-item fade-in-up w-dyn-item">
                          <div className="team-item-inner">
                            <a href="/team/noah-williams" className="post-link-box w-inline-block">
                              <div>Link Box</div>
                            </a>
                            <img
                              src="/images/t7.webp"
                              loading="lazy"
                              alt="Noah Williams"
                              className="team-item-image"
                            />
                            <div className="team-item-content">
                              <div className="ti-skill-content">
                                <div className="ti-name">Noah Williams</div>
                                <div className="ti-skill-wrap">
                                  <div className="pm-dot-2"></div>
                                  <div className="ti-skill">Creative Developer</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-w-tab="Tab 5" className="w-tab-pane">
                    <div className="team-list-wrap w-dyn-list">
                      <div role="list" className="team-list w-dyn-items">
                        <div role="listitem" className="team-item fade-in-up w-dyn-item">
                          <div className="team-item-inner">
                            <a href="/team/lucas-anderson" className="post-link-box w-inline-block">
                              <div>Link Box</div>
                            </a>
                            <img
                              src="/images/t3-2.webp"
                              loading="lazy"
                              alt="Lucas Anderson"
                              className="team-item-image"
                            />
                            <div className="team-item-content">
                              <div className="ti-skill-content">
                                <div className="ti-name">Lucas Anderson</div>
                                <div className="ti-skill-wrap">
                                  <div className="pm-dot-2"></div>
                                  <div className="ti-skill">UX/UI Designer</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-w-tab="Tab 6" className="w-tab-pane">
                    <div className="team-list-wrap w-dyn-list">
                      <div role="list" className="team-list w-dyn-items">
                        <div role="listitem" className="team-item fade-in-up w-dyn-item">
                          <div className="team-item-inner">
                            <a href="/team/ethan-brooks" className="post-link-box w-inline-block">
                              <div>Link Box</div>
                            </a>
                            <img
                              src="/images/t6-2.webp"
                              loading="lazy"
                              alt="Ethan Brooks"
                              className="team-item-image"
                            />
                            <div className="team-item-content">
                              <div className="ti-skill-content">
                                <div className="ti-name">Ethan Brooks</div>
                                <div className="ti-skill-wrap">
                                  <div className="pm-dot-2"></div>
                                  <div className="ti-skill">Brand Strategist</div>
                                </div>
                              </div>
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
          <section className="section-ww">
            <div className="space-140px responsive"></div>
            <div className="w-layout-blockcontainer container w-container">
              <div data-wf--subtitle-slip--variant="base" className="subtitle-slip subtitle">
                <div className="partner-image-list">
                  <div>WORK WITH US — WORK WITH US —</div>
                  <div>WORK WITH US — WORK WITH US —</div>
                  <div>WORK WITH US — WORK WITH US —</div>
                  <div>WORK WITH US — WORK WITH US —</div>
                </div>
                <div className="partner-image-list">
                  <div>WORK WITH US — WORK WITH US —</div>
                  <div>WORK WITH US — WORK WITH US —</div>
                  <div>WORK WITH US — WORK WITH US —</div>
                  <div>WORK WITH US — WORK WITH US —</div>
                </div>
              </div>
              <div className="ww-top-2">
                <div className="wwt-left">
                  <h2 {...{ splittext: '' }} className="heading">
                    Where Imagination Meets Opportunity
                  </h2>
                </div>
                <div className="wwt-right fade-in-right-2">
                  <div>
                    A creative environment built around curiosity, collaboration, growth, and meaningful work.
                  </div>
                  <Button href="#" label="See our recruitment" />
                </div>
              </div>
              <div className="ww-bottom">
                <div className="wwb-left">
                  <img
                    src="/images/t8.webp"
                    loading="lazy"
                    sizes="100vw"
                    srcSet="/images/t8-p-500.webp 500w, /images/t8.webp 793w"
                    alt="tb"
                    className="wwb-image"
                  />
                </div>
                <div className="wwb-right">
                  <div className="td1 _9 fade-in-down-4">
                    <div
                      data-wf--tag-drop--variant="color-2"
                      className="tag-drop w-variant-cc50a159-acce-7ccc-21c5-548d007b4215"
                    >
                      <div className="pm-dot-3"></div>
                      <div>PROMOTION</div>
                    </div>
                  </div>
                  <div className="td1 _2 fade-in-down-1">
                    <div
                      data-wf--tag-drop--variant="color-3"
                      className="tag-drop w-variant-cc1cdfa8-ad0f-dacc-3f9d-1dd7665063da"
                    >
                      <div className="pm-dot-3"></div>
                      <div>THOUGHTFUL</div>
                    </div>
                  </div>
                  <div className="td1 _3 fade-in-down-3">
                    <div data-wf--tag-drop--variant="base" className="tag-drop">
                      <div className="pm-dot-3"></div>
                      <div>ENSURE</div>
                    </div>
                  </div>
                  <div className="td1 _4 fade-in-down-2">
                    <div
                      data-wf--tag-drop--variant="color-2"
                      className="tag-drop w-variant-cc50a159-acce-7ccc-21c5-548d007b4215"
                    >
                      <div className="pm-dot-3"></div>
                      <div>PROFESSIONAL</div>
                    </div>
                  </div>
                  <div className="td1 _5 fade-in-down-4">
                    <div data-wf--tag-drop--variant="base" className="tag-drop">
                      <div className="pm-dot-3"></div>
                      <div>THOUGHTFUL</div>
                    </div>
                  </div>
                  <div className="td1 _6 fade-in-down-3">
                    <div
                      data-wf--tag-drop--variant="color-4"
                      className="tag-drop w-variant-a3a5f33b-7a3c-934a-fb6b-ac2668ced2c0"
                    >
                      <div className="pm-dot-3"></div>
                      <div>PROMOTION</div>
                    </div>
                  </div>
                  <div className="td1 _7 fade-in-down-2">
                    <div
                      data-wf--tag-drop--variant="color-3"
                      className="tag-drop w-variant-cc1cdfa8-ad0f-dacc-3f9d-1dd7665063da"
                    >
                      <div className="pm-dot-3"></div>
                      <div>COLLABORATE</div>
                    </div>
                  </div>
                  <div className="td1 _8 fade-in-down-3">
                    <div
                      data-wf--tag-drop--variant="color-4"
                      className="tag-drop w-variant-a3a5f33b-7a3c-934a-fb6b-ac2668ced2c0"
                    >
                      <div className="pm-dot-3"></div>
                      <div>UNITE</div>
                    </div>
                  </div>
                  <div className="td1 fade-in-down">
                    <div
                      data-wf--tag-drop--variant="color-4"
                      className="tag-drop w-variant-a3a5f33b-7a3c-934a-fb6b-ac2668ced2c0"
                    >
                      <div className="pm-dot-3"></div>
                      <div>CULTURE</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-150px responsive"></div>
          </section>
        </div>
        <SiteFooter currentPath="/our-team" pageId="6aa0ce5d80df7c3341f5355e" />
        <SiteMobileNav currentPath="/our-team" />
        <SiteSidebarDrawer socialLinks={[{ href: '#' }, { href: '#' }, { href: '#' }, { href: '#' }]} />
      </div>
    </>
  );
}
