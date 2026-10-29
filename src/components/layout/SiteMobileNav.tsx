export function SiteMobileNav({ currentPath }: { currentPath: string }) {
  const current = (href: string) => (href === currentPath ? { 'aria-current': 'page' as const } : {});
  const navClass = (base: string, href: string) => (href === currentPath ? `${base} w--current` : base);
  return (
    <div className="mobile-navigation-panel">
      <div className="mobile-navigation-wrap">
        <div className="mobile-navigation-scroll">
          <div className="mobile-navigation-inner">
            <div className="navigation-branding">
              <a href="/" {...current('/')} className={navClass('site-logo-link w-inline-block', '/')}>
                <img
                  src="/images/logo.png"
                  loading="lazy"
                  sizes="100vw"
                  srcSet="/images/logo-p-500.png 500w, /images/logo-p-800.png 800w, /images/logo.png 932w"
                  alt="MonoFold Studio logo with a stylized 'M' icon on the left."
                  className="mobile-logo"
                />
              </a>
            </div>
            <div className="primary-mobile-navigation">
              <div className="primary-navigation-inner">
                <a href="/" {...current('/')} className={navClass('mobile-item-menu w-inline-block', '/')}>
                  <div>Home</div>
                </a>
                <a
                  href="/studio"
                  {...current('/studio')}
                  className={navClass('mobile-item-menu w-inline-block', '/studio')}
                >
                  <div>Studio</div>
                </a>
                <div data-hover="false" data-delay="0" className="mobile-item-menu parent w-dropdown">
                  <div className="mobile-dropdown-header w-dropdown-toggle">
                    <div>Pages</div>
                    <div className="mobile-dropdown-icon w-icon-dropdown-toggle"></div>
                  </div>
                  <nav className="mobile-dropdown-main w-dropdown-list">
                    <a
                      href="/"
                      {...current('/')}
                      className={navClass('mobile-menu-link first w-dropdown-link', '/')}
                    >
                      Home
                    </a>
                    <a
                      href="/studio"
                      {...current('/studio')}
                      className={navClass('mobile-menu-link w-dropdown-link', '/studio')}
                    >
                      Studio
                    </a>
                    <a
                      href="/our-services"
                      {...current('/our-services')}
                      className={navClass('mobile-menu-link w-dropdown-link', '/our-services')}
                    >
                      Our Services
                    </a>
                    <a
                      href="/portfolio"
                      {...current('/portfolio')}
                      className={navClass('mobile-menu-link w-dropdown-link', '/portfolio')}
                    >
                      Portfolio
                    </a>
                    <a
                      href="/our-team"
                      {...current('/our-team')}
                      className={navClass('mobile-menu-link w-dropdown-link', '/our-team')}
                    >
                      Our Team
                    </a>
                    <a
                      href="/pricing"
                      {...current('/pricing')}

                      className={navClass('mobile-menu-link w-dropdown-link', '/pricing')}
                    >
                      Pricing
                    </a>
                    <a
                      href="/careers"
                      {...current('/careers')}
                      className={navClass('mobile-menu-link w-dropdown-link', '/careers')}
                    >
                      Career
                    </a>
                    <a
                      href="/news"
                      {...current('/news')}
                      className={navClass('mobile-menu-link w-dropdown-link', '/news')}
                    >
                      News
                    </a>
                    <a
                      href="/faqs"
                      {...current('/faqs')}
                      className={navClass('mobile-menu-link w-dropdown-link', '/faqs')}
                    >
                      FAQs
                    </a>
                    <a
                      href="/contact-us"
                      {...current('/contact-us')}
                      className={navClass('mobile-menu-link w-dropdown-link', '/contact-us')}
                    >
                      Contact Us
                    </a>
                  </nav>
                </div>
                <div data-hover="false" data-delay="0" className="mobile-item-menu parent w-dropdown">
                  <div className="mobile-dropdown-header w-dropdown-toggle">
                    <div>CMS Pages</div>
                    <div className="mobile-dropdown-icon w-icon-dropdown-toggle"></div>
                  </div>
                  <nav className="mobile-dropdown-main w-dropdown-list">
                    <a
                      href="/services/visual-identity"
                      {...current('/services/visual-identity')}
                      className={navClass(
                        'mobile-menu-link first w-dropdown-link',
                        '/services/visual-identity',
                      )}
                    >
                      Service Details
                    </a>
                    <a
                      href="/portfolio/crafting-ideas-into-meaningful-digital-experiences"
                      {...current('/portfolio/crafting-ideas-into-meaningful-digital-experiences')}
                      className={navClass(
                        'mobile-menu-link w-dropdown-link',
                        '/portfolio/crafting-ideas-into-meaningful-digital-experiences',
                      )}
                    >
                      Portfolio Details
                    </a>
                    <a
                      href="/post/ideas-that-shape-what-comes-next"
                      {...current('/post/ideas-that-shape-what-comes-next')}
                      className={navClass(
                        'mobile-menu-link w-dropdown-link',
                        '/post/ideas-that-shape-what-comes-next',
                      )}
                    >
                      Blog Details
                    </a>
                    <a
                      href="/team/daniel-carter"
                      {...current('/team/daniel-carter')}
                      className={navClass('mobile-menu-link w-dropdown-link', '/team/daniel-carter')}
                    >
                      Team Details
                    </a>
                    <a
                      href="/careers/backend-engineer"
                      {...current('/careers/backend-engineer')}
                      className={navClass('mobile-menu-link w-dropdown-link', '/careers/backend-engineer')}
                    >
                      Career Details
                    </a>
                  </nav>
                </div>
                <a
                  href="/contact-us"
                  {...current('/contact-us')}
                  className={navClass('mobile-item-menu w-inline-block', '/contact-us')}
                >
                  <div>Contact Us</div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
