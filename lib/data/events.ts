export type EventItem = {
  id: string;
  title: string;
  description: string;
  date: string; // ISO
  location: string;
  category: "Workshop" | "CTF" | "Seminar" | "Industrial Visit" | "Hackathon";
  status: "upcoming" | "past";
};

export const events: EventItem[] = [
  {
    id: "e1",
    title: "Cisco CCNA Bootcamp — Day 1",
    description:
      "OSI model, TCP/IP, subnetting refresh, and your first router configuration.",
    date: "2026-08-08T10:00:00+06:00",
    location: "JSTU CSE Lab 3",
    category: "Workshop",
    status: "upcoming",
  },
  {
    id: "e2",
    title: "Campus CTF 2026",
    description:
      "24-hour Jeopardy-style CTF covering web, crypto, network, and forensics tracks.",
    date: "2026-09-12T09:00:00+06:00",
    location: "Online + On-site",
    category: "CTF",
    status: "upcoming",
  },
  {
    id: "e3",
    title: "Industrial Visit — BTCL NOC",
    description:
      "Behind the scenes of a tier-3 telecom Network Operations Center.",
    date: "2026-10-05T13:00:00+06:00",
    location: "BTCL, Dhaka",
    category: "Industrial Visit",
    status: "upcoming",
  },
  {
    id: "e4",
    title: "MikroTik Scripting Night",
    description:
      "Write production-grade RouterOS scripts together — from backups to failover.",
    date: "2026-07-22T19:00:00+06:00",
    location: "JSTU Auditorium",
    category: "Workshop",
    status: "upcoming",
  },
  {
    id: "p1",
    title: "Network Security 101",
    description: "Introduction to firewalls, IDS, and ethical hacking mindset.",
    date: "2026-05-20T10:00:00+06:00",
    location: "JSTU CSE Lab 2",
    category: "Seminar",
    status: "past",
  },
  {
    id: "p2",
    title: "Intra-University Hackathon",
    description: "48 hours, 12 teams, one mission — build something that helps students connect.",
    date: "2026-04-10T09:00:00+06:00",
    location: "JSTU",
    category: "Hackathon",
    status: "past",
  },
];