import { Button } from '../components/ui/Button';
import { SiteSidebarDrawer } from '../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteMobileNav } from '../components/layout/SiteMobileNav';
import { SiteHeader } from '../components/layout/SiteHeader';
export default function StyleGuide() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/style-guide" />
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
              <h1 className="heading-page-title">Style Guide</h1>
              <div className="ptt-title-wrap-bottom">
                <div className="ptt-description">
                  Explore our visual system, typography, colors, components, and carefully crafted design
                  elements.
                </div>
                <div className="ptt-phone">{'+1 (213) 555-5555 '}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="main-content">
          <div className="style-color">
            <div className="w-layout-blockcontainer container w-container">
              <div className="space-135px responsive"></div>
              <div className="title-style-guide">
                Color
                <br />
              </div>
              <div className="guide-content">
                <div className="box_styleguide primary">
                  <div className="b_title">Primary Color</div>
                  <div className="b_title">#0e0e0e</div>
                </div>
                <div className="box_styleguide secondary">
                  <div className="b_title">Secondary Color</div>
                  <div className="b_title">#0e0e0e</div>
                </div>
                <div className="box_styleguide body">
                  <div className="b_title">Body Color</div>
                  <div className="b_title">#626262</div>
                </div>
                <div className="box_styleguide border">
                  <div className="b_title _03">Border Color</div>
                  <div className="b_title _03">#DBDBDB</div>
                </div>
              </div>
              <div className="space-135px responsive"></div>
            </div>
          </div>
          <div className="style-typography">
            <div className="w-layout-blockcontainer container w-container">
              <div className="space-135px responsive"></div>
              <div className="title-style-guide _02">Typography</div>
              <div className="guide-content _02">
                <div className="box_styleguide typography first">
                  <h1 className="heading-main">H1 Heading</h1>
                  <div className="heading-info">
                    <div>Weight</div>
                    <div className="fw_heading">Semi Bold</div>
                  </div>
                  <div className="heading-info">
                    <div className="heading-info-inner">
                      <div>Size</div>
                      <div className="fw_heading">140px</div>
                    </div>
                  </div>
                </div>
                <div className="box_styleguide typography">
                  <h2 className="heading-main">H2 Heading</h2>
                  <div className="heading-info">
                    <div>Weight</div>
                    <div className="fw_heading">Semi Bold</div>
                  </div>
                  <div className="heading-info">
                    <div className="heading-info-inner">
                      <div>Size</div>
                      <div className="fw_heading">70px</div>
                    </div>
                  </div>
                </div>
                <div className="box_styleguide typography">
                  <h3 className="heading-main">H3 Heading</h3>
                  <div className="heading-info">
                    <div>Weight</div>
                    <div className="fw_heading">Semi Bold</div>
                  </div>
                  <div className="heading-info">
                    <div className="heading-info-inner">
                      <div>Size</div>
                      <div className="fw_heading">45px</div>
                    </div>
                  </div>
                </div>
                <div className="box_styleguide typography">
                  <h4 className="heading-main">H4 Heading</h4>
                  <div className="heading-info">
                    <div>Weight</div>
                    <div className="fw_heading">Semi Bold</div>
                  </div>
                  <div className="heading-info">
                    <div className="heading-info-inner">
                      <div>Size</div>
                      <div className="fw_heading">35px</div>
                    </div>
                  </div>
                </div>
                <div className="box_styleguide typography">
                  <h5 className="heading-main">H5 Heading</h5>
                  <div className="heading-info">
                    <div>Weight</div>
                    <div className="fw_heading">Semi Bold</div>
                  </div>
                  <div className="heading-info">
                    <div className="heading-info-inner">
                      <div>Size</div>
                      <div className="fw_heading">30px</div>
                    </div>
                  </div>
                </div>
                <div className="box_styleguide typography">
                  <h6 className="heading-main">H6 Heading</h6>
                  <div className="heading-info">
                    <div>Weight</div>
                    <div className="fw_heading">Semi Bold</div>
                  </div>
                  <div className="heading-info">
                    <div className="heading-info-inner">
                      <div>Size</div>
                      <div className="fw_heading">22px</div>
                    </div>
                  </div>
                </div>
                <div className="box_styleguide typography">
                  <div className="heading-main">Body</div>
                  <div className="heading-info">
                    <div>Weight</div>
                    <div className="fw_heading">Normal</div>
                  </div>
                  <div className="heading-info">
                    <div className="heading-info-inner">
                      <div>Size</div>
                      <div className="fw_heading">15px</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-135px responsive"></div>
            </div>
          </div>
          <div className="style-color _02">
            <div className="space-135px responsive"></div>
            <div className="w-layout-blockcontainer container w-container">
              <div className="title-style-guide _02">Button</div>
              <div className="guide-content _03">
                <Button href="#" label="Read More" />
              </div>
              <div className="space-135px responsive"></div>
            </div>
          </div>
        </div>
        <SiteFooter currentPath="/style-guide" pageId="6a9fe26ea1a780f1be3dbd80" />
        <SiteMobileNav currentPath="/style-guide" />
        <SiteSidebarDrawer socialLinks={[{ href: '#' }, { href: '#' }, { href: '#' }, { href: '#' }]} />
      </div>
    </>
  );
}
