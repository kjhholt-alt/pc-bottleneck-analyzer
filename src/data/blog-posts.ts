import { getMdxPosts } from "@/lib/mdx";

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  tags: string[];
  readingTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "gpu-bottlenecking-cpu",
    title: "Is Your GPU Bottlenecking Your CPU? Here's How to Tell",
    description:
      "Learn how to identify if your GPU is bottlenecking your CPU, the warning signs to look for, and the best upgrades to fix the imbalance.",
    publishedAt: "2026-02-27",
    author: "PC Bottleneck Analyzer Team",
    tags: ["bottleneck", "GPU", "CPU", "diagnosis"],
    readingTime: "8 min read",
  },
  {
    slug: "best-upgrades-pc-bottlenecks-2026",
    title: "Best Upgrades for Common PC Bottlenecks in 2026",
    description:
      "The definitive guide to the best CPU, GPU, RAM, and SSD upgrades to fix common PC bottlenecks in 2026, with price-to-performance picks at every budget.",
    publishedAt: "2026-02-27",
    author: "PC Bottleneck Analyzer Team",
    tags: ["upgrades", "buying guide", "2026", "hardware"],
    readingTime: "10 min read",
  },
  {
    slug: "i-built-a-free-pc-bottleneck-analyzer",
    title: "I Built a Free PC Bottleneck Analyzer — Here's What I Learned",
    description:
      "How I built a tool that scans your PC hardware, scores your system out of 100, and tells you exactly what to upgrade — and the surprising patterns I found after analyzing hundreds of systems.",
    publishedAt: "2026-02-28",
    author: "Kruz Holt",
    tags: ["maker", "behind the scenes", "bottleneck", "PC building"],
    readingTime: "7 min read",
  },
  {
    slug: "cpu-vs-gpu-bottleneck",
    title: "CPU vs GPU Bottleneck: How to Tell Which Is Limiting Your PC",
    description:
      "Complete guide to identifying CPU bottleneck vs GPU bottleneck with side-by-side comparison table, real-world gaming scenarios, and specific fix guides for each type.",
    publishedAt: "2026-03-16",
    author: "PC Bottleneck Analyzer Team",
    tags: ["CPU bottleneck", "GPU bottleneck", "diagnosis", "gaming"],
    readingTime: "12 min read",
  },
  {
    slug: "ram-bottleneck-signs-fixes",
    title:
      "RAM Bottleneck: 7 Signs Your Memory Is Slowing Down Your PC (and How to Fix It)",
    description:
      "How to tell if your RAM is bottlenecking your PC — capacity, speed, and single-channel issues explained, plus the best DDR4 and DDR5 upgrades for every budget in 2026.",
    publishedAt: "2026-06-15",
    author: "PC Bottleneck Analyzer Team",
    tags: ["RAM", "bottleneck", "DDR5", "memory upgrade", "gaming"],
    readingTime: "11 min read",
  },
  {
    slug: "thermal-throttling-fix-guide",
    title:
      "Thermal Throttling: Why Your PC Slows Down Under Load (and How to Fix It)",
    description:
      "Learn how to identify thermal throttling on your CPU and GPU, what causes it, and step-by-step fixes ranked from free to budget-friendly — including the best coolers, thermal paste, and airflow upgrades for 2026.",
    publishedAt: "2026-07-16",
    author: "PC Bottleneck Analyzer Team",
    tags: ["thermal throttling", "overheating", "CPU cooler", "PC cooling", "bottleneck"],
    readingTime: "12 min read",
  },
  {
    slug: "ssd-vs-hdd-storage-bottleneck",
    title:
      "SSD vs HDD: Is Your Storage Drive Bottlenecking Your PC? (Signs and Fixes)",
    description:
      "How to tell if your hard drive or SSD is bottlenecking your PC — HDD vs SATA SSD vs NVMe compared with real-world load times, plus the best storage upgrades at every budget in 2026.",
    publishedAt: "2026-10-15",
    author: "PC Bottleneck Analyzer Team",
    tags: ["SSD", "HDD", "NVMe", "storage bottleneck", "PC upgrade", "gaming"],
    readingTime: "11 min read",
  },
  {
    slug: "vram-bottleneck-signs-fixes",
    title:
      "VRAM Bottleneck: 6 Signs Your GPU Is Running Out of Memory (and How to Fix It)",
    description:
      "How to tell if your GPU's VRAM is bottlenecking your PC — texture pop-in, stuttering, and out-of-memory crashes explained, plus the best GPU upgrades for more VRAM at every budget in 2026.",
    publishedAt: "2026-11-03",
    author: "PC Bottleneck Analyzer Team",
    tags: ["VRAM", "GPU", "bottleneck", "video memory", "GPU upgrade", "gaming"],
    readingTime: "12 min read",
  },
  {
    slug: "psu-bottleneck-signs-fixes",
    title:
      "PSU Bottleneck: 5 Signs Your Power Supply Is Limiting Your PC's Performance (and How to Fix It)",
    description:
      "How to tell if your power supply is bottlenecking your PC — random shutdowns, GPU crashes, and missed boost clocks explained, plus the best PSU upgrades at every wattage tier in 2026.",
    publishedAt: "2026-11-05",
    author: "PC Bottleneck Analyzer Team",
    tags: ["PSU", "power supply", "bottleneck", "PC upgrade", "ATX 3.0", "gaming"],
    readingTime: "12 min read",
  },
  {
    slug: "motherboard-bottleneck-signs-fixes",
    title:
      "Motherboard Bottleneck: 6 Ways Your Board Is Secretly Limiting Your PC's Performance (and How to Fix It)",
    description:
      "How to tell if your motherboard is bottlenecking your PC — PCIe generation mismatches, VRM throttling, RAM speed limits, and missing I/O explained, plus the best motherboard upgrades for every platform in 2026.",
    publishedAt: "2026-11-09",
    author: "PC Bottleneck Analyzer Team",
    tags: ["motherboard", "bottleneck", "PCIe", "VRM", "PC upgrade", "gaming"],
    readingTime: "13 min read",
  },
  {
    slug: "1080p-vs-1440p-vs-4k-bottleneck",
    title:
      "1080p vs 1440p vs 4K Gaming: How Resolution Shifts Your PC's Bottleneck",
    description:
      "Why your CPU bottlenecks at 1080p but your GPU bottlenecks at 4K — how resolution changes which component limits your FPS, and how to pick the right resolution for your hardware in 2026.",
    publishedAt: "2026-11-19",
    author: "PC Bottleneck Analyzer Team",
    tags: ["resolution", "1080p", "1440p", "4K", "CPU bottleneck", "GPU bottleneck", "gaming"],
    readingTime: "12 min read",
  },
  {
    slug: "pcie-gen3-vs-gen4-vs-gen5-gpu-bottleneck",
    title:
      "PCIe Gen 3 vs Gen 4 vs Gen 5: Does Your Slot Speed Actually Bottleneck Your GPU?",
    description:
      "Real-world benchmarks showing how much PCIe generation affects GPU performance in gaming — when the bandwidth matters, when it doesn't, and the hidden x8 mode trap most builders miss.",
    publishedAt: "2026-12-10",
    author: "PC Bottleneck Analyzer Team",
    tags: ["PCIe", "GPU", "bottleneck", "motherboard", "PCIe 5.0", "gaming"],
    readingTime: "11 min read",
  },
  {
    slug: "cpu-cores-vs-clock-speed-gaming",
    title:
      "CPU Cores vs Clock Speed for Gaming: What Matters More in 2026",
    description:
      "The definitive guide to CPU cores vs clock speed for gaming — how many cores you actually need, when GHz matters more, real-world benchmarks, and the best gaming CPUs at every budget in 2026.",
    publishedAt: "2026-12-14",
    author: "PC Bottleneck Analyzer Team",
    tags: ["CPU", "cores", "clock speed", "gaming CPU", "bottleneck", "gaming"],
    readingTime: "11 min read",
  },
];

export function getAllPosts(): BlogPost[] {
  return [...blogPosts, ...getMdxPosts()].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}
