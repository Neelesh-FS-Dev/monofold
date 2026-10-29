import { SiteSidebarDrawer } from '../layout/SiteSidebarDrawer';
import { SiteFooter } from '../layout/SiteFooter';
import { SiteMobileNav } from '../layout/SiteMobileNav';
import { SiteHeader } from '../layout/SiteHeader';
import type { TeamMember } from '../../types/team';

const PHONE = '+1 (213) 555-5555 ';
const TEAM_PAGE_ID = '6a9fe26ea1a780f1be3dbd77';

interface TeamMemberPageProps {
  member: TeamMember;
}

export default function TeamMemberPage({ member }: TeamMemberPageProps) {
  const currentPath = `/team/${member.slug}`;

  return (
    <>
      <div className="page-wrapper">
        <SiteHeader currentPath={currentPath} />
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
              <img src="/images/f3.webp" loading="lazy" alt="PTT IMG1" className="ptt-img2" />
            </div>
            <div className="ptt-title-wrap">
              <h1 className="heading-page-title">{member.name}</h1>
              <div className="ptt-title-wrap-bottom">
                <div className="ptt-description">
                  Discover individual team profiles, creative expertise, professional experience, and the
                  unique role each member brings to our studio.
                </div>
                <div className="ptt-phone">{PHONE}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="main-content">
          <div className="space-150px responsive"></div>
          <section>
            <div className="w-layout-blockcontainer container w-container">
              <div className="team-single-content">
                <div className="team-name">More About</div>
                <div className="team-name">{member.name}</div>
                <div className="team-meta">
                  <div>{member.email}</div>
                  <div className="tt">/</div>
                  <div>{PHONE}</div>
                  <div className="tt">/</div>
                  <div>New York, USA</div>
                  <div className="tt">/</div>
                  <div>{member.role}</div>
                </div>
                <img src={member.photo} loading="lazy" alt="" className="member" />
                <h2 className="medium-title">{member.headline}</h2>
                <div className="pf-content-2 w-richtext">
                  {member.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <h2 className="title-team _1">Experience</h2>
                {member.experience.map((item) => (
                  <div key={item} className="post-list-ct">
                    {item}
                  </div>
                ))}
                <h2 className="title-team _2">Achievement</h2>
                {member.achievements.map((item, index) => (
                  <div key={`${index}-${item}`} className="post-list-ct">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </section>
          <div className="space-150px responsive"></div>
        </div>
        <SiteFooter currentPath={currentPath} pageId={TEAM_PAGE_ID} />
        <SiteMobileNav currentPath={currentPath} />
        <SiteSidebarDrawer
          socialLinks={[
            { href: '#', target: '_blank' },
            { href: 'https://www.linkedin.com/', target: '_blank' },
            { href: 'https://Facebook.com', target: '_blank' },
            { href: 'https://X.com', target: '_blank' },
          ]}
        />
      </div>
    </>
  );
}
