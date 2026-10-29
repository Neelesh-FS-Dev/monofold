interface HomeTeamCard {
  slug: string;
  name: string;
  position: string;
  /** Webflow lays out the avatar before the name on some cards and after it on others. */
  avatarFirst: boolean;
}

export const homeTeamCards: HomeTeamCard[] = [
  { slug: 'olivia-parker', name: 'Olivia Parker', position: 'Creative Director', avatarFirst: true },
  { slug: 'lucas-anderson', name: 'Lucas Anderson', position: 'UX/UI Designer', avatarFirst: false },
  { slug: 'daniel-carter', name: 'Daniel Carter', position: 'Design Director', avatarFirst: false },
  { slug: 'maya-bennet', name: 'Maya Bennet', position: 'Creative Developer', avatarFirst: true },
  { slug: 'noah-williams', name: 'Noah Williams', position: 'Creative Developer', avatarFirst: false },
];

/** Portrait image base names (/images/<name>.webp), shown in order. */
export const homeTeamPortraits = ['h31', 'h30', 'h33', 'h34', 'h32'];
