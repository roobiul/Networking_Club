export type LearningDevice = {
  key: string;
  name: string;
  category: "End devices" | "Intermediary" | "Network media" | "Security";
  short: string;
  description: string;
  icon: string;
  color: string;
};

export const LEARNING_DEVICES: LearningDevice[] = [
  {
    key: "router",
    name: "Router",
    category: "Intermediary",
    short: "Routes packets between networks.",
    description:
      "A router operates at Layer 3, examines destination IP addresses, and forwards packets between different networks. It builds and maintains a routing table using protocols like OSPF, BGP, and EIGRP.",
    icon: "🛰️",
    color: "from-brand-orange to-brand-orange-soft",
  },
  {
    key: "switch",
    name: "Switch",
    category: "Intermediary",
    short: "Connects devices inside a LAN.",
    description:
      "A Layer 2 switch uses MAC address tables to forward Ethernet frames only to the correct port. Managed switches add VLANs, STP, port security, and QoS.",
    icon: "🔀",
    color: "from-brand-orange-soft to-amber-400",
  },
  {
    key: "firewall",
    name: "Firewall",
    category: "Security",
    short: "Filters traffic by policy.",
    description:
      "Firewalls enforce security policy between zones — stateful inspection, application-layer rules, NAT, and threat intelligence. Modern NGFWs add IPS, URL filtering, and TLS inspection.",
    icon: "🛡️",
    color: "from-red-500 to-brand-orange",
  },
  {
    key: "access-point",
    name: "Wireless AP",
    category: "Intermediary",
    short: "Bridges Wi-Fi clients to wired LAN.",
    description:
      "Wireless access points translate 802.11 frames into 802.3 Ethernet. Enterprise APs support WPA3, RADIUS auth, multiple SSIDs, and seamless roaming with 802.11r/k/v.",
    icon: "📡",
    color: "from-amber-400 to-yellow-500",
  },
  {
    key: "server",
    name: "Server",
    category: "End devices",
    short: "Hosts services and applications.",
    description:
      "Servers run workloads — web (NGINX, Apache), databases (Postgres), DNS, DHCP, file shares, and more. In production they sit behind load balancers and reverse proxies.",
    icon: "🖥️",
    color: "from-brand-success to-emerald-400",
  },
  {
    key: "client-pc",
    name: "PC / Laptop",
    category: "End devices",
    short: "End-user compute device.",
    description:
      "The most common endpoint. Hosts a NIC, an IP stack, and user applications. Modern PCs use 1GbE+ Ethernet or Wi-Fi 6/6E/7 for connectivity.",
    icon: "💻",
    color: "from-sky-500 to-cyan-400",
  },
  {
    key: "phone",
    name: "IP Phone",
    category: "End devices",
    short: "Voice over IP handset.",
    description:
      "IP phones register with a call manager via SIP, encode voice with codecs like G.711 or Opus, and rely on QoS markings (DSCP EF) to keep audio clean.",
    icon: "📞",
    color: "from-violet-500 to-fuchsia-400",
  },
  {
    key: "camera",
    name: "IP Camera",
    category: "End devices",
    short: "Surveillance endpoint.",
    description:
      "Modern surveillance cameras stream RTSP, support PoE, and can run on-board analytics like motion detection or license-plate recognition.",
    icon: "📷",
    color: "from-rose-500 to-pink-400",
  },
  {
    key: "cabling",
    name: "Twisted Pair",
    category: "Network media",
    short: "Cat5e/Cat6/Cat6a copper cabling.",
    description:
      "Twisted-pair cable comes in shielded (STP) and unshielded (UTP) variants. Cat6a supports 10GbE up to 100m; Cat8 reaches 25/40GbE for short data-centre runs.",
    icon: "🔌",
    color: "from-stone-500 to-zinc-400",
  },
  {
    key: "fiber",
    name: "Fiber Optic",
    category: "Network media",
    short: "Light-speed long-distance links.",
    description:
      "Single-mode fiber carries laser light across many kilometres with near-zero loss. Multi-mode fiber uses LEDs and is common inside buildings and data centres.",
    icon: "✨",
    color: "from-indigo-500 to-blue-400",
  },
  {
    key: "cloud",
    name: "Cloud / Internet",
    category: "Intermediary",
    short: "Off-premise services and the public Internet.",
    description:
      "The cloud isn't a magical place — it's someone else's data centre. Public cloud providers expose virtual networks, load balancers, and global anycast edges.",
    icon: "☁️",
    color: "from-sky-400 to-blue-500",
  },
  {
    key: "ids",
    name: "IDS / IPS",
    category: "Security",
    short: "Intrusion detection and prevention.",
    description:
      "IDS passively inspects traffic for signatures and anomalies; IPS actively drops malicious packets inline. Both depend on tuned rule sets and threat-intel feeds.",
    icon: "🚨",
    color: "from-red-600 to-rose-400",
  },
];