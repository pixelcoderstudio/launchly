// SIMULATED integrations. Names are generic/fictional; connecting only toggles local state.
export type Integration = { id: string; name: string; category: string; description: string; color: string; letter: string; popular?: boolean };

export const INTEGRATION_CATEGORIES = ["All", "Communication", "Project Management", "Productivity", "File Storage", "Marketing", "Analytics"];

export const INTEGRATIONS: Integration[] = [
  { id: "chatwave", name: "ChatWave", category: "Communication", description: "Post task updates and approvals to team channels.", color: "#685BFF", letter: "C", popular: true },
  { id: "mailpost", name: "MailPost", category: "Communication", description: "Turn emails into tasks and send digest summaries.", color: "#FF6B6B", letter: "M" },
  { id: "meetly", name: "Meetly", category: "Communication", description: "Attach meeting notes and recordings to projects.", color: "#2EC4B6", letter: "M" },
  { id: "trackboard", name: "TrackBoard", category: "Project Management", description: "Two-way sync issues and boards with Launchly.", color: "#3A86FF", letter: "T", popular: true },
  { id: "sprintly", name: "Sprintly", category: "Project Management", description: "Import sprints, epics and story points.", color: "#8338EC", letter: "S" },
  { id: "notepad", name: "NotePad Pro", category: "Productivity", description: "Embed docs and wikis directly in tasks.", color: "#111329", letter: "N" },
  { id: "calendr", name: "Calendr", category: "Productivity", description: "Show due dates and milestones on your calendar.", color: "#4ED6A0", letter: "C", popular: true },
  { id: "cloudbox", name: "CloudBox", category: "File Storage", description: "Attach and preview files from cloud folders.", color: "#0096FF", letter: "C" },
  { id: "drivehub", name: "DriveHub", category: "File Storage", description: "Sync project folders automatically.", color: "#F5B83D", letter: "D" },
  { id: "campaignr", name: "Campaignr", category: "Marketing", description: "Link campaign performance to marketing projects.", color: "#FF8A5B", letter: "C" },
  { id: "socialsuite", name: "SocialSuite", category: "Marketing", description: "Plan and schedule social posts from tasks.", color: "#E63E8C", letter: "S" },
  { id: "metricly", name: "Metricly", category: "Analytics", description: "Pipe Launchly data into BI dashboards.", color: "#A99CFF", letter: "M", popular: true },
];
