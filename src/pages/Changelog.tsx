import { SiteSidebarDrawer } from '../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteMobileNav } from '../components/layout/SiteMobileNav';
import { SiteHeader } from '../components/layout/SiteHeader';
export default function Changelog() {
  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath="/changelog" />
        <div className="main-content">
          <section>
            <div className="wrap-team-effect">
              <div className="image-efffect-ptt-1">
                <img src="/images/t11.webp" loading="eager" alt="pttt" className="ieptt-image-1" />
                <img src="/images/1a.png" loading="eager" alt="pttt" className="ieptt-image-2" />
              </div>
              <div className="image-efffect-ptt-1 _2">
                <img src="/images/t12.webp" loading="eager" alt="pttt" className="ieptt-image-1" />
                <img src="/images/2.png" loading="eager" alt="pttt" className="ieptt-image-2" />
              </div>
              <div className="image-efffect-ptt-1 _3">
                <img src="/images/t2.webp" loading="eager" alt="pttt" className="ieptt-image-1" />
                <img src="/images/3.png" loading="eager" alt="pttt" className="ieptt-image-2" />
              </div>
              <div className="image-efffect-ptt-1 _4">
                <img src="/images/t13.webp" loading="eager" alt="pttt" className="ieptt-image-1" />
                <img src="/images/4.png" loading="eager" alt="pttt" className="ieptt-image-2" />
              </div>
              <div className="wrap-changelog">
                <h1 className="version">Version: 1.0</h1>
                <div className="cl-date">
                  <div className="cl-label">Initial released:</div>
                  <div className="cl-time">September 12, 2026</div>
                </div>
                <div className="cl-description">The template has been released!</div>
              </div>
              <img
                src="/images/bgl.webp"
                loading="lazy"
                sizes="(max-width: 1860px) 100vw, 1860px"
                srcSet="/images/bgl-p-500.webp 500w, /images/bgl-p-800.webp 800w, /images/bgl-p-1080.webp 1080w, /images/bgl-p-1600.webp 1600w, /images/bgl.webp 1860w"
                alt="bggg"
                className="bgl"
              />
            </div>
          </section>
          <div className="space-30px"></div>
        </div>
        <SiteFooter currentPath="/changelog" pageId="6a9fe26ea1a780f1be3dbd7e" />
        <SiteMobileNav currentPath="/changelog" />
        <SiteSidebarDrawer socialLinks={[{ href: '#' }, { href: '#' }, { href: '#' }, { href: '#' }]} />
      </div>
    </>
  );
}
