import type { ReactNode } from 'react';
import { Button } from '../ui/Button';

type HeaderVariant = 'default' | 'overlay' | 'compact';

type SiteHeaderProps = {
  /** Route of the page that renders the header, for example "/pricing". Its menu link is marked active. */
  currentPath: string;
  /** Layout used by the page: the default bar, the transparent overlay on the home page, or the compact bar. */
  variant?: HeaderVariant;
};

const OVERLAY_CLASS = 'w-variant-e82ed5de-d386-747f-81d3-7c3cb273d25f';

const classes = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ');

/** Marks the menu link for the current route, as the legacy export does. */
function activeHelpers(currentPath: string) {
  return {
    current: (href: string) => (href === currentPath ? { 'aria-current': 'page' as const } : {}),
    navClass: (base: string, href: string) => (href === currentPath ? `${base} w--current` : base),
  };
}

function HeaderLogo({ currentPath, variantClass }: { currentPath: string; variantClass?: string }) {
  const { current, navClass } = activeHelpers(currentPath);
  return (
    <div className={classes('header-logo', variantClass)}>
      <a href="/" {...current('/')} className={navClass('site-logo w-inline-block', '/')}>
        <img
          src="/images/logo.png"
          loading="lazy"
          alt="logo"
          sizes="100vw"
          srcSet="/images/logo-p-500.png 500w, /images/logo-p-800.png 800w, /images/logo.png 932w"
          className="logo-icon"
        />
      </a>
    </div>
  );
}

function PrimaryMenu({ currentPath }: { currentPath: string }) {
  const { current, navClass } = activeHelpers(currentPath);
  return (
    <ul role="list" className="primary-menu">
      <li className="primary-menu-item">
        <a href="/" {...current('/')} className={navClass('menu-item-link w-inline-block', '/')}>
          <div>Home</div>
        </a>
      </li>
      <li className="primary-menu-item">
        <a
          href="/studio"
          {...current('/studio')}
          className={navClass('menu-item-link w-inline-block', '/studio')}
        >
          <div>Studio</div>
        </a>
      </li>
      <li className="primary-menu-item">
        <a href="#" {...current('#')} className={navClass('menu-item-link w-inline-block', '#')}>
          <div>Pages</div>
        </a>
        <div className="mega-menu _2-columns">
          <div className="mega-menu-col">
            <div className="sub-menu-heading">Main Pages</div>
            <a href="/" {...current('/')} className={navClass('sub-menu-item-link w-inline-block', '/')}>
              <div>Home</div>
            </a>
            <a
              href="/studio"
              {...current('/studio')}
              className={navClass('sub-menu-item-link w-inline-block', '/studio')}
            >
              <div>Studio</div>
            </a>
            <a
              href="/our-team"
              {...current('/our-team')}
              className={navClass('sub-menu-item-link w-inline-block', '/our-team')}
            >
              <div>Our Team</div>
            </a>
            <a
              href="/our-services"
              {...current('/our-services')}
              className={navClass('sub-menu-item-link w-inline-block', '/our-services')}
            >
              <div>Services</div>
            </a>
            <a
              href="/portfolio"
              {...current('/portfolio')}
              className={navClass('sub-menu-item-link w-inline-block', '/portfolio')}
            >
              <div>Portfolio</div>
            </a>
            <a
              href="/news"
              {...current('/news')}
              className={navClass('sub-menu-item-link w-inline-block', '/news')}
            >
              <div>News</div>
            </a>
            <a
              href="/careers"
              {...current('/careers')}

              className={navClass('sub-menu-item-link w-inline-block', '/careers')}
            >
              <div>Careers</div>
            </a>
            <a
              href="/pricing"
              {...current('/pricing')}
              className={navClass('sub-menu-item-link w-inline-block', '/pricing')}
            >
              <div>Pricing</div>
            </a>
            <a
              href="/faqs"
              {...current('/faqs')}
              className={navClass('sub-menu-item-link w-inline-block', '/faqs')}
            >
              <div>FAQs</div>
            </a>
            <a
              href="/contact-us"
              {...current('/contact-us')}
              className={navClass('sub-menu-item-link w-inline-block', '/contact-us')}
            >
              <div>Contact</div>
            </a>
          </div>
          <div className="mega-menu-col">
            <div className="sub-menu-heading">CMS Pages</div>
            <a
              href="/services/visual-identity"
              {...current('/services/visual-identity')}
              className={navClass('sub-menu-item-link w-inline-block', '/services/visual-identity')}
            >
              <div>Service Details</div>
            </a>
            <a
              href="/portfolio/crafting-ideas-into-meaningful-digital-experiences"
              {...current('/portfolio/crafting-ideas-into-meaningful-digital-experiences')}
              className={navClass(
                'sub-menu-item-link w-inline-block',
                '/portfolio/crafting-ideas-into-meaningful-digital-experiences',
              )}
            >
              <div>Portfolio Details</div>
            </a>
            <a
              href="/post/the-art-of-meaningful-digital-design"
              {...current('/post/the-art-of-meaningful-digital-design')}
              className={navClass(
                'sub-menu-item-link w-inline-block',
                '/post/the-art-of-meaningful-digital-design',
              )}
            >
              <div>Blog Details</div>
            </a>
            <a
              href="/team/noah-williams"
              {...current('/team/noah-williams')}
              className={navClass('sub-menu-item-link w-inline-block', '/team/noah-williams')}
            >
              <div>Team Details</div>
            </a>
            <a
              href="/careers/backend-engineer"
              {...current('/careers/backend-engineer')}
              className={navClass('sub-menu-item-link w-inline-block', '/careers/backend-engineer')}
            >
              <div>Career Details</div>
            </a>
            <div className="space-24px"></div>
            <div className="sub-menu-heading">Utility Pages</div>
            <a
              href="/401"
              {...current('/401')}
              className={navClass('sub-menu-item-link w-inline-block', '/401')}
            >
              <div>Password</div>
            </a>
            <a
              href="/style-guide"
              {...current('/style-guide')}
              className={navClass('sub-menu-item-link w-inline-block', '/style-guide')}
            >
              <div>Style Guide</div>
            </a>
            <a
              href="/licenses"
              {...current('/licenses')}
              className={navClass('sub-menu-item-link w-inline-block', '/licenses')}
            >
              <div>Licences</div>
            </a>
            <a
              href="/changelog"
              {...current('/changelog')}
              className={navClass('sub-menu-item-link w-inline-block', '/changelog')}
            >
              <div>Changelog</div>
            </a>
            <a
              href="/404"
              {...current('/404')}
              className={navClass('sub-menu-item-link w-inline-block', '/404')}
            >
              <div>404 Error</div>
            </a>
          </div>
        </div>
      </li>
      <li className="primary-menu-item">
        <a href="/news" {...current('/news')} className={navClass('menu-item-link w-inline-block', '/news')}>
          <div>News</div>
        </a>
      </li>
      <li className="primary-menu-item">
        <a
          href="/contact-us"
          {...current('/contact-us')}
          className={navClass('menu-item-link w-inline-block', '/contact-us')}
        >
          <div>Contact Us</div>
        </a>
      </li>
    </ul>
  );
}

function SidebarToggle({ compact }: { compact: boolean }) {
  if (compact) {
    return (
      <div
        data-wf--sidebar-toggle--variant="light"
        data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"
        data-wf-variant-state="0a50037c-9178-0340-3752-7905852730dc"
        className="sidebar-toggle w-variant-0a50037c-9178-0340-3752-7905852730dc"
      >
        <SidebarToggleIcon lineClass="w-variant-0a50037c-9178-0340-3752-7905852730dc" />
      </div>
    );
  }
  return (
    <div
      data-wf--sidebar-toggle--variant="base"
      data-wf-component-id="88e02f5b-d7ab-b58b-d10b-bb7078f2a71c"
      data-wf-variant-state="base"
      className="sidebar-toggle"
    >
      <SidebarToggleIcon />
    </div>
  );
}

function SidebarToggleIcon({ lineClass }: { lineClass?: string }) {
  return (
    <div className="sidebar-toggle-icon">
      <div className={classes('hdp-line', lineClass, '_1')}></div>
      <div className={classes('hdp-line', lineClass, '_2-2')}></div>
      <div className={classes('hdp-line', lineClass, '_2-1')}></div>
      <div className={classes('hdp-line', lineClass, '_3')}></div>
    </div>
  );
}

function MobileToggle({ variantClass }: { variantClass?: string }) {
  return (
    <div className={classes('hamburger-menu-mobile', variantClass)}>
      <div className="sidebar-toggle _2">
        <SidebarToggleIcon />
      </div>
    </div>
  );
}

export function SiteHeader({ currentPath, variant = 'default' }: SiteHeaderProps): ReactNode {
  const overlay = variant === 'overlay';
  const compact = variant === 'compact';
  const variantClass = overlay ? OVERLAY_CLASS : undefined;

  const outer = overlay
    ? { 'data-wf--main-header-default--variant': 'position-absolute' }
    : compact
      ? {}
      : { 'data-wf--main-header-default--variant': 'base' };

  return (
    <div
      {...outer}
      id=""
      className={compact ? 'main-header-1 style-2' : classes('main-header-1', variantClass)}
    >
      <div className="w-layout-blockcontainer header-container w-container">
        {compact ? (
          <div className="header-menu">
            <HeaderLogo currentPath={currentPath} />
            <PrimaryMenu currentPath={currentPath} />
          </div>
        ) : (
          <>
            <HeaderLogo currentPath={currentPath} variantClass={variantClass} />
            <div className="header-menu">
              <PrimaryMenu currentPath={currentPath} />
            </div>
          </>
        )}
        <div className="wrap-button-header">
          <Button
            href="/contact-us"
            label="Contact us"
            variant={compact ? 'base-light' : 'base'}
            active={currentPath === '/contact-us'}
          />
        </div>
        <SidebarToggle compact={compact} />
        <MobileToggle variantClass={overlay ? variantClass : undefined} />
      </div>
    </div>
  );
}
