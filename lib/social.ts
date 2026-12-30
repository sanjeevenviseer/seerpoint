/**
 * Social profile URLs shown in the footer strip.
 * Paste the full profile URL for each network. Leave a value empty
 * to keep the icon visible until the live link is ready.
 */
export const social = {
  linkedin: "https://www.linkedin.com/company/enviseer",
  facebook: "https://www.facebook.com/enviseer/",
  instagram: "https://www.instagram.com/enviseer/",
} as const;

export type SocialNetwork = keyof typeof social;

export const socialLinks: ReadonlyArray<{
  id: SocialNetwork;
  label: string;
  href: string;
}> = [
  { id: "linkedin", label: "LinkedIn", href: social.linkedin },
  { id: "facebook", label: "Facebook", href: social.facebook },
  { id: "instagram", label: "Instagram", href: social.instagram },
];
