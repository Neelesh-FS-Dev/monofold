import { SiteSidebarDrawer } from '../components/layout/SiteSidebarDrawer';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteMobileNav } from '../components/layout/SiteMobileNav';
import { SiteHeader } from '../components/layout/SiteHeader';
export default function Page401() {
  return (
    <>
      <SiteHeader currentPath="/401" />
      <div className="utility-page-wrap">
        <div className="wrap-team-effect ct">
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
          <img
            src="/images/bgl.webp"
            loading="lazy"
            sizes="(max-width: 1860px) 100vw, 1860px"
            srcSet="/images/bgl-p-500.webp 500w, /images/bgl-p-800.webp 800w, /images/bgl-p-1080.webp 1080w, /images/bgl-p-1600.webp 1600w, /images/bgl.webp 1860w"
            alt="bggg"
            className="bgl"
          />
        </div>
        <div className="utility-page-content w-password-page w-form">
          <form
            action="/.wf_auth"
            method="post"
            id="email-form-pass"
            name="email-form"
            data-name="Email Form"
            className="utility-page-form w-password-page"
            data-wf-page-id="6a9fe26ea1a780f1be3dbd76"
            data-wf-element-id="692fb008161187440bf1dc7500000000000c"
          >
            <div className="icb-form">
              <img src="/images/lock.svg" loading="lazy" alt="ic" />
            </div>
            <h1 className="form-password-heading">Protected Page</h1>
            <div className="form-password-description">
              This page is password protected. If you are the website admin, or have access to this page,
              please type your password below.
            </div>
            <input
              className="form-password-field w-password-page w-input"
              autoFocus
              maxLength={256}
              name="pass"
              data-name="field"
              placeholder="Enter your password"
              type="password"
              id="password"
            />
            <div className="wrap-btn-submit-password">
              <input
                type="submit"
                data-wait="Please wait..."
                className="form-password-button w-password-page w-button"
                defaultValue="Submit"
              />
              <a href="#" className="button-style-2 full-width _2 w-inline-block">
                <div className="btn1-wrap-text-3 full-width-2">
                  <div className="btn-text-6 full-width-3">
                    <div className="btn-text-5 full-width-4">enter now</div>
                    <div className="btn-text-2 full-width-5">enter now</div>
                  </div>
                </div>
                <div className="btn-wrap-icon-3 full-width-6">
                  <img src="/images/btt.svg" loading="lazy" alt="BTN Icon" />
                </div>
              </a>
            </div>
            <label htmlFor="pass" className="field-label w-password-page">
              Password *
            </label>
            <div className="w-password-page w-form-fail">
              <div>Incorrect password. Please try again.</div>
            </div>
            <div style={{ display: 'none' }} className="w-password-page w-embed w-script">
              <input type="hidden" name="path" defaultValue="<%WF_FORM_VALUE_PATH%>" />
              <input type="hidden" name="page" defaultValue="<%WF_FORM_VALUE_PAGE%>" />
            </div>
            <div style={{ display: 'none' }} className="w-password-page w-embed w-script"></div>
          </form>
        </div>
      </div>
      <div className="space-30px"></div>
      <SiteFooter currentPath="/401" pageId="6a9fe26ea1a780f1be3dbd76" />
      <SiteMobileNav currentPath="/401" />
      <SiteSidebarDrawer socialLinks={[{ href: '#' }, { href: '#' }, { href: '#' }, { href: '#' }]} />
    </>
  );
}
