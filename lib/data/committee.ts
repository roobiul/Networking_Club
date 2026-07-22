export type CommitteeMember = {
  id: string;
  name: string;
  role: string;
  department: string;
  batch: string;
  initials: string;
  accent: string; // gradient class
  socials?: { github?: string; linkedin?: string };
};

export const committee: CommitteeMember[] = [
  {
    id: "president",
    name: "Md. Rahim Uddin",
    role: "President",
    department: "CSE",
    batch: "21st",
    initials: "RU",
    accent: "from-orange-500 to-red-500",
    socials: { github: "rahim", linkedin: "rahim" },
  },
  {
    id: "vp",
    name: "Sumaiya Akter",
    role: "Vice President",
    department: "CSE",
    batch: "21st",
    initials: "SA",
    accent: "from-pink-500 to-rose-500",
    socials: { github: "sumaiya" },
  },
  {
    id: "gs",
    name: "Tanvir Hasan",
    role: "General Secretary",
    department: "EEE",
    batch: "22nd",
    initials: "TH",
    accent: "from-blue-500 to-indigo-500",
    socials: { linkedin: "tanvir" },
  },
  {
    id: "tres",
    name: "Nusrat Jahan",
    role: "Treasurer",
    department: "BBA",
    batch: "22nd",
    initials: "NJ",
    accent: "from-emerald-500 to-teal-500",
  },
  {
    id: "tech",
    name: "Faisal Karim",
    role: "Technical Lead",
    department: "CSE",
    batch: "20th",
    initials: "FK",
    accent: "from-amber-500 to-orange-500",
    socials: { github: "faisal" },
  },
  {
    id: "events",
    name: "Mst. Laboni Akter",
    role: "Event Coordinator",
    department: "CSE",
    batch: "22nd",
    initials: "LA",
    accent: "from-purple-500 to-fuchsia-500",
  },
];