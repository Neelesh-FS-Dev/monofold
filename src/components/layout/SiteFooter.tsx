export function SiteFooter({ currentPath, pageId }: { currentPath: string; pageId: string }) {
  const current = (href: string) => (href === currentPath ? { 'aria-current': 'page' as const } : {});
  const navClass = (base: string, href: string) => (href === currentPath ? `${base} w--current` : base);
  return (
    <div className="main-footer">
      <div className="main-footer-wrap">
        <div className="footer-top">
          <div className="footer-top-wrap">
            <div className="wrap-logo-footer">
              <img src="/images/logo.svg" loading="lazy" alt="logo" className="logo-footer" />
            </div>
            <div className="footer-social-wrap">
              <a
                href="https://www.behance.net/"
                {...current('https://www.behance.net/')}
                target="_blank"
                rel="noopener noreferrer"
                className={navClass('icon-link w-inline-block', 'https://www.behance.net/')}
              >
                <img src="/images/be2.svg" loading="lazy" alt="behance" className="ic1" />
                <img src="/images/be1.svg" loading="lazy" alt="behance" className="ic2" />
              </a>
              <a
                href="https://www.linkedin.com/"
                {...current('https://www.linkedin.com/')}
                target="_blank"
                rel="noopener noreferrer"
                className={navClass('icon-link w-inline-block', 'https://www.linkedin.com/')}
              >
                <img src="/images/in2.svg" loading="lazy" alt="linkedin" className="ic1" />
                <img src="/images/in1.svg" loading="lazy" alt="linkedin" className="ic2" />
              </a>
              <a
                href="https://www.facebook.com/"
                {...current('https://www.facebook.com/')}
                target="_blank"
                rel="noopener noreferrer"
                className={navClass('icon-link w-inline-block', 'https://www.facebook.com/')}
              >
                <img src="/images/f2.svg" loading="lazy" alt="facebook" className="ic1" />
                <img src="/images/f1.svg" loading="lazy" alt="facebook" className="ic2" />
              </a>
              <a
                href="https://x.com/"
                {...current('https://x.com/')}
                target="_blank"
                rel="noopener noreferrer"
                className={navClass('icon-link w-inline-block', 'https://x.com/')}
              >
                <img src="/images/x2.svg" loading="lazy" alt="X" className="ic1" />
                <img src="/images/x1.svg" loading="lazy" alt="X" className="ic2" />
              </a>
            </div>
            <div className="text-big-footer">
              <span className="hover-text-up">l</span>
              <span className="hover-text-up">e</span>
              <span className="hover-text-up">t</span>’<span className="hover-text-up">s</span>{' '}
              <span className="hover-text-up">t</span>
              <span className="hover-text-up">a</span>
              <span className="hover-text-up">l</span>
              <span className="hover-text-up">k</span>
            </div>
            <a
              href="/contact-us"
              {...current('/contact-us')}
              className={navClass('button-footer w-inline-block', '/contact-us')}
            >
              <img src="/images/ar2.svg" loading="lazy" alt="ic" />
              <div>
                get in
                <br />
                {'touch '}
              </div>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="ftb-col _1">
            <div className="title-footer">subscribe news</div>
            <div className="small-title-footer">Join the newsletter</div>
            <div className="form-footer w-form">
              <form
                id="wf-form-Newsletter-Form"
                name="wf-form-Newsletter-Form"
                data-name="Newsletter Form"
                method="post"
                data-wf-page-id={pageId}
                data-wf-element-id="b39cd53f-3487-29f8-2f25-3ebcb892694b"
              >
                <input
                  className="tf-footer w-input"
                  maxLength={256}
                  name="email"
                  data-name="Email"
                  aria-label="Email"
                  placeholder="Email*"
                  type="email"
                  id="email-footer"
                  required
                />
                <input
                  type="submit"
                  data-wait="Please wait..."
                  className="sm-footer w-button"
                  defaultValue="Subscribe"
                />
              </form>
              <div className="success-message w-form-done">
                <div>Thank you for reaching out. We’ll get back to you shortly.</div>
              </div>
              <div className="w-form-fail">
                <div>Something went wrong. Please try again or contact us directly.</div>
              </div>
            </div>
          </div>
          <div className="ftb-col _2">
            <div className="ftmt">
              <div className="ftmt-col">
                <div className="sm2-title-footer">EXPLORE</div>
                <div className="wrap-link-list">
                  <a href="/" {...current('/')} className={navClass('link-style-1 w-inline-block', '/')}>
                    <div>Home</div>
                    <div className="link-line-hover"></div>
                  </a>
                  <a
                    href="/studio"
                    {...current('/studio')}
                    className={navClass('link-style-1 w-inline-block', '/studio')}
                  >
                    <div>About Studio</div>
                    <div className="link-line-hover"></div>
                  </a>
                  <a
                    href="/our-services"
                    {...current('/our-services')}
                    className={navClass('link-style-1 w-inline-block', '/our-services')}
                  >
                    <div>Services</div>
                    <div className="link-line-hover"></div>
                  </a>
                  <a
                    href="/portfolio"
                    {...current('/portfolio')}
                    className={navClass('link-style-1 w-inline-block', '/portfolio')}
                  >
                    <div>Projects</div>
                    <div className="link-line-hover"></div>
                  </a>
                  <a
                    href="/contact-us"
                    {...current('/contact-us')}
                    className={navClass('link-style-1 w-inline-block', '/contact-us')}
                  >
                    <div>Contact</div>
                    <div className="link-line-hover"></div>
                  </a>
                </div>
              </div>
              <div className="ftmt-col">
                <div className="sm2-title-footer">SERVICES</div>
                <div className="wrap-link-list">
                  <a
                    href="/services/web-design"
                    {...current('/services/web-design')}
                    className={navClass('link-style-1 w-inline-block', '/services/web-design')}
                  >
                    <div>Web Design</div>
                    <div className="link-line-hover"></div>
                  </a>
                  <a
                    href="/services/brand-strategy"
                    {...current('/services/brand-strategy')}
                    className={navClass('link-style-1 w-inline-block', '/services/brand-strategy')}
                  >
                    <div>Brand Strategy</div>
                    <div className="link-line-hover"></div>
                  </a>
                  <a
                    href="/services/visual-identity"
                    {...current('/services/visual-identity')}
                    className={navClass('link-style-1 w-inline-block', '/services/visual-identity')}
                  >
                    <div>Visual Identity</div>
                    <div className="link-line-hover"></div>
                  </a>
                  <a
                    href="/services/web-development"
                    {...current('/services/web-development')}
                    className={navClass('link-style-1 w-inline-block', '/services/web-development')}
                  >
                    <div>Web Development</div>
                    <div className="link-line-hover"></div>
                  </a>
                </div>
              </div>
              <div className="ftmt-col">
                <div className="sm2-title-footer">RESOURCES</div>
                <div className="wrap-link-list">
                  <a
                    href="/our-services"
                    {...current('/our-services')}
                    className={navClass('link-style-1 w-inline-block', '/our-services')}
                  >
                    <div>Our Work</div>
                    <div className="link-line-hover"></div>
                  </a>
                  <a
                    href="/portfolio"
                    {...current('/portfolio')}
                    className={navClass('link-style-1 w-inline-block', '/portfolio')}
                  >
                    <div>Case Studies</div>
                    <div className="link-line-hover"></div>
                  </a>
                  <a
                    href="/news"
                    {...current('/news')}
                    className={navClass('link-style-1 w-inline-block', '/news')}
                  >
                    <div>Insights</div>
                    <div className="link-line-hover"></div>
                  </a>
                  <a
                    href="/faqs"
                    {...current('/faqs')}
                    className={navClass('link-style-1 w-inline-block', '/faqs')}
                  >
                    <div>FAQs</div>
                    <div className="link-line-hover"></div>
                  </a>
                  <a
                    href="/licenses"
                    {...current('/licenses')}
                    className={navClass('link-style-1 w-inline-block', '/licenses')}
                  >
                    <div>Licenses</div>
                    <div className="link-line-hover"></div>
                  </a>
                </div>
              </div>
            </div>
            <div className="ftmb">
              <a
                href="https://monofold.invalid/templates/designers/caseflow"
                {...current('https://monofold.invalid/templates/designers/caseflow')}
                target="_blank"
                rel="noopener noreferrer"
                className={navClass('link-brand', 'https://monofold.invalid/templates/designers/caseflow')}
              >
                © 2026 CaseFlow. All Rights Reserved.
              </a>
              <a
                href="https://monofold.invalid/"
                {...current('https://monofold.invalid/')}
                target="_blank"
                rel="noopener noreferrer"
                className={navClass('link-brand', 'https://monofold.invalid/')}
              >
                Powered by MonoFold
              </a>
            </div>
          </div>
          <div className="ftb-col _3">
            <div className="sm2-title-footer">contact us:</div>
            <div className="mail-footer">hello@MonoFold.com</div>
            <div className="phone-footer">+1 (213) 555-5555</div>
            <div className="address-footer">128 Creative Avenue NY</div>
          </div>
        </div>
      </div>
    </div>
  );
}
