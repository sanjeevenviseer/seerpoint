export const contactInterests = [
  "AI strategy and adoption",
  "AI-native products and agents",
  "Enterprise Data Foundry",
  "Technology modernization",
  "Business process reengineering",
  "AI platforms and operations",
  "Forward Deployed Engineering partnership",
  "Something else",
] as const;

export type ContactInterest = (typeof contactInterests)[number];
