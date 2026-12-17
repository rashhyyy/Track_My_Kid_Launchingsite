export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  email: string;
  /** Temporary placeholder flag — set true if using an example.com placeholder */
  isPlaceholderEmail?: boolean;
  /** Optional real profile photo URL to replace the initials avatar */
  avatarUrl?: string;
  /** Optional real GitHub profile URL (leave undefined until ready) */
  githubUrl?: string;
  /** Optional real Instagram profile URL (leave undefined until ready) */
  instagramUrl?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'rashmi',
    name: 'Rashmi',
    initials: 'RA',
    email: 'rashminishadini2002@gmail.com',
    isPlaceholderEmail: false,
  },
  {
    id: 'lakshani',
    name: 'Lakshani',
    initials: 'LA',
    email: 'lakshaninavoda@gmail.com',
    isPlaceholderEmail: false,
  },
  {
    id: 'uwasara',
    name: 'Uwasara',
    initials: 'UW',
    email: 'uwasaragunathunga@gmail.com',
    isPlaceholderEmail: false,
  },
];
