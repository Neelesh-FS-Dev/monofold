export interface TeamMember {
  slug: string;
  name: string;
  email: string;
  role: string;
  photo: string;
  headline: string;
  bio: string[];
  experience: string[];
  achievements: string[];
}

export interface TeamPaneMember {
  slug: string;
  name: string;
  role: string;
  image: string;
}

export interface TeamPane {
  /** Webflow tab name, matching the tab-title link that opens this pane. */
  tab: string;
  active: boolean;
  members: TeamPaneMember[];
}
