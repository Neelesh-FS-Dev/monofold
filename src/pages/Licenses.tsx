import { Button } from '../components/ui/Button';
import { SiteSidebarDrawer } from '../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteMobileNav } from '../components/layout/SiteMobileNav';
import { SiteHeader } from '../components/layout/SiteHeader';
export default function Licenses() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/licenses" />
        <div className="page-title">
          <div className="page-title-wrap">
            <img
              sizes="(max-width: 1860px) 100vw, 1860px"
              srcSet="/images/ba3fb4976aa138ada37a8eef2a836b82_pagett-p-500.webp 500w, /images/ba3fb4976aa138ada37a8eef2a836b82_pagett-p-800.webp 800w, /images/ba3fb4976aa138ada37a8eef2a836b82_pagett-p-1080.webp 1080w, /images/ba3fb4976aa138ada37a8eef2a836b82_pagett-p-1600.webp 1600w, /images/ba3fb4976aa138ada37a8eef2a836b82_pagett.webp 1860w"
              alt="BG PTt"
              src="/images/ba3fb4976aa138ada37a8eef2a836b82_pagett.webp"
              loading="lazy"
              className="ptt-image"
            />
            <div className="ptt-image-wrap">
              <img src="/images/f1.webp" loading="lazy" alt="PTT IMG1" className="ptt-img1" />
              <img src="/images/f2.webp" loading="lazy" alt="PTT IMG1" className="ptt-img2" />
            </div>
            <div className="ptt-title-wrap">
              <h1 className="heading-page-title">Licenses</h1>
              <div className="ptt-title-wrap-bottom">
                <div className="ptt-description li">
                  All graphical assets in this template are licensed for personal and commercial use. If you'd
                  like to use a specific asset, please check the license below.
                  <br />
                </div>
                <div className="ptt-phone">{'+1 (213) 555-5555 '}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="main-content">
          <div className="section-ct">
            <div className="container">
              <div className="space-110px responsive"></div>
              <div className="lc-content">
                <div className="lc-top">
                  <h2 className="heading">All Asset’s License</h2>
                  <div className="ld-des">
                    All graphical assets in this template are licensed for personal and commercial use. If
                    you'd like to use a specific asset, please check the license below.
                  </div>
                </div>
                <div className="lc-bottom">
                  <div className="lc-col">
                    <div className="lcc-title">images</div>
                    <div className="lcc-des">
                      This page is password protected. If you are the website admin, or have access to this
                      page, please type your password below.
                    </div>
                    <Button href="https://www.magnific.com/" label="READ MORE" external />
                  </div>
                  <div className="lc-col _2">
                    <div className="lcc-title">Fonts</div>
                    <div className="lcc-des">
                      Two fonts are used in the MonoFold template. The two fonts are Jost and Italiana.
                    </div>
                    <Button href="https://fonts.google.com/" label="READ MORE" external />
                  </div>
                  <div className="lc-col _3">
                    <div className="lcc-title">Illustrations</div>
                    <div className="lcc-des">
                      The MonoFold template uses Blush illustrations. Find Blush Design license information
                      here.
                    </div>
                    <Button href="https://blush.design/" label="READ MORE" external />
                  </div>
                  <div className="lc-col _4">
                    <div className="lcc-title">Icons</div>
                    <div className="lcc-des">
                      The MonoFold template uses SVG image format for all Icon font icons. Find license
                      information.
                    </div>
                    <Button href="https://www.flaticon.com/" label="READ MORE" external />
                  </div>
                </div>
              </div>
              <div className="space-150px responsive"></div>
            </div>
          </div>
        </div>
        <SiteFooter currentPath="/licenses" pageId="6a9fe26ea1a780f1be3dbd7f" />
        <SiteMobileNav currentPath="/licenses" />
        <SiteSidebarDrawer socialLinks={[{ href: '#' }, { href: '#' }, { href: '#' }, { href: '#' }]} />
      </div>
    </>
  );
}
