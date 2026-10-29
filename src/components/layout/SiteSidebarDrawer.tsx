export type SocialLink = {
  href: string;
  target?: '_blank';
};

type SiteSidebarDrawerProps = {
  /** Four social links, in the order they appear in the drawer. */
  socialLinks: [SocialLink, SocialLink, SocialLink, SocialLink];
};

export function SiteSidebarDrawer({ socialLinks }: SiteSidebarDrawerProps) {
  return (
    <div className="sidebar-drawer">
      <div className="sidebar-drawer-header">
        <div className="pm-dot-2 green flicker"></div>
        <div>Available For Work 24/7</div>
      </div>
      <div className="sidebar-drawer-content">
        <div className="sb-title">Get in touch</div>
        <div className="sb-mail">hello@MonoFold.com</div>
        <div className="sb-phone">+1 (213) 555-5555</div>
        <div className="sb-address">Address: 128 Creative Avenue, Manhattan, New York, NY</div>
        <div className="sb-label">Social links</div>
        <div className="footer-social-wrap">
          <a
            href={socialLinks[0].href}
            target={socialLinks[0].target}
            rel="noopener noreferrer"
            className="icon-link has-a-border w-inline-block"
          >
            <img src="/images/be2.svg" loading="lazy" alt="Behance" className="ic1 has-a-border-2" />
            <img src="/images/be1.svg" loading="lazy" alt="Behance" className="ic2 has-a-border-3" />
          </a>
          <a
            href={socialLinks[1].href}
            target={socialLinks[1].target}
            rel="noopener noreferrer"
            className="icon-link has-a-border-4 w-inline-block"
          >
            <img src="/images/in2.svg" loading="lazy" alt="LinkedIn" className="ic1 has-a-border-5" />
            <img src="/images/in1.svg" loading="lazy" alt="LinkedIn" className="ic2 has-a-border-6" />
          </a>
          <a
            href={socialLinks[2].href}
            target={socialLinks[2].target}
            rel="noopener noreferrer"
            className="icon-link has-a-border-7 w-inline-block"
          >
            <img src="/images/f2.svg" loading="lazy" alt="FaceBook" className="ic1 has-a-border-8" />
            <img src="/images/f1.svg" loading="lazy" alt="FaceBook" className="ic2 has-a-border-9" />
          </a>
          <a
            href={socialLinks[3].href}
            target={socialLinks[3].target}
            rel="noopener noreferrer"
            className="icon-link has-a-border-10 w-inline-block"
          >
            <img src="/images/x2.svg" loading="lazy" alt="X" className="ic1 has-a-border-11" />
            <img src="/images/x1.svg" loading="lazy" alt="ic2" className="ic2 has-a-border-12" />
          </a>
        </div>
      </div>
    </div>
  );
}
