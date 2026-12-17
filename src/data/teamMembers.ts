export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  email: string;
  /** Temporary placeholder flag — replace example.com emails before public launch */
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
    name: 'Rashmi G. R. N. Gamage',
    initials: 'RG',
    email: 'rashminishadini2002@gmail.com',
    isPlaceholderEmail: false,
  },
  {
    id: 'lakshani',
    name: 'Lakshani',
    initials: 'LA',
    email: 'lakshani@example.com', // Temporary placeholder — update before public release
    isPlaceholderEmail: true,
  },
  {
    id: 'uwasara',
    name: 'Uwasara',
    initials: 'UW',
    email: 'uwasara@example.com', // Temporary placeholder — update before public release
    isPlaceholderEmail: true,
  },
];
