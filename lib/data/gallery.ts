export type GalleryItem = {
  id: string;
  title: string;
  category: "Workshop" | "CTF" | "Visit" | "Community";
  gradient: string;
};

export const gallery: GalleryItem[] = [
  { id: "g1", title: "Cisco Lab", category: "Workshop", gradient: "from-orange-500 via-amber-500 to-yellow-500" },
  { id: "g2", title: "CTF Night", category: "CTF", gradient: "from-purple-600 via-fuchsia-500 to-pink-500" },
  { id: "g3", title: "NOC Visit", category: "Visit", gradient: "from-blue-600 via-cyan-500 to-teal-500" },
  { id: "g4", title: "Study Circle", category: "Community", gradient: "from-emerald-500 via-green-500 to-lime-500" },
  { id: "g5", title: "Router Rack", category: "Workshop", gradient: "from-rose-500 via-red-500 to-orange-500" },
  { id: "g6", title: "Award Ceremony", category: "Community", gradient: "from-indigo-600 via-violet-500 to-purple-500" },
  { id: "g7", title: "Subnet Drills", category: "Workshop", gradient: "from-amber-500 via-orange-500 to-red-500" },
  { id: "g8", title: "Hackathon", category: "CTF", gradient: "from-slate-700 via-slate-600 to-slate-500" },
];