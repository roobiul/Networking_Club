export type NoticeItem = {
  id: string;
  title: string;
  body: string;
  date: string; // ISO
  pinned?: boolean;
};

export const notices: NoticeItem[] = [
  {
    id: "n1",
    title: "Membership Drive 2026 — Now Open",
    body: "Applications for new members are open until Aug 31. Form available inside the member portal.",
    date: "2026-07-15T09:00:00+06:00",
    pinned: true,
  },
  {
    id: "n2",
    title: "Cisco CCNA Bootcamp Series",
    body: "Eight-week bootcamp starting Aug 8. Limited seats — register early.",
    date: "2026-07-10T10:30:00+06:00",
  },
  {
    id: "n3",
    title: "Lab Equipment Donation Drive",
    body: "We are collecting decommissioned routers and switches for the lab. See committee for drop-off details.",
    date: "2026-07-02T16:00:00+06:00",
  },
  {
    id: "n4",
    title: "Alumni Talk — Network Engineering at Scale",
    body: "Join us for a fireside chat with alumni working at international ISPs.",
    date: "2026-06-25T19:00:00+06:00",
  },
];