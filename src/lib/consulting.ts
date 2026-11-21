import { Droplets, Network, Target, type LucideIcon } from "lucide-react";
import { contactHref } from "@/lib/navigation";

/** One consulting service inside a practice area. */
export type Service = {
  id: string;
  name: string;
  description: string;
  /** What the client receives. Keep to three or four short items. */
  outcomes: string[];
};

/** A Karislab platform that supports the practice, linked from the practice column. */
export type RelatedPlatform = { text: string; href: string };

export type Practice = {
  /** Used as the page anchor, e.g. /consulting#water-utility */
  id: string;
  title: string;
  summary: string;
  Icon: LucideIcon;
  /** Icon tile background (non-text graphic, so the accent blue is allowed). */
  tileClass: string;
  services: Service[];
  related?: RelatedPlatform;
};

/** Contact link for a practice. The Contact page reads the topic and shows a matching heading. */
export const engagementHref = (practiceId: string) => `${contactHref}?topic=consulting-${practiceId}`;

export const practices: Practice[] = [
  {
    id: "strategy",
    title: "Strategy & performance",
    summary: "Clear direction that the whole organisation can act on.",
    Icon: Target,
    tileClass: "bg-navy",
    services: [
      {
        id: "strategic-planning",
        name: "Strategic planning",
        description:
          "We facilitate strategic planning with the 4Q model, taking leadership teams from an honest view of where the organisation stands to a plan with clear priorities, measures and owners.",
        outcomes: ["Strategic plan", "Annual workplan", "Monitoring and evaluation framework"],
      },
    ],
    related: { text: "Keep the plan on track with CASPA™", href: "/solutions#caspa" },
  },
  {
    id: "organisation",
    title: "Organisation design",
    summary: "Structures and processes that fit the strategy.",
    Icon: Network,
    tileClass: "bg-action",
    services: [
      {
        id: "structuring",
        name: "Organisational structuring and restructuring",
        description:
          "We design or redesign the structure so that roles, reporting lines and accountability support the strategy, and plan the transition for the people affected.",
        outcomes: ["Organisation structure", "Role profiles and reporting lines", "Transition plan"],
      },
      {
        id: "process-mapping",
        name: "Process mapping",
        description:
          "We map how work actually flows across functions, exposing the delays, duplication and handoffs that cost time and money.",
        outcomes: ["Current-state process maps", "Bottleneck and risk analysis", "Improved future-state processes"],
      },
      {
        id: "optimisation",
        name: "Structure optimisation and digitalisation",
        description:
          "We streamline the structure and its processes, then move the right workflows onto digital systems so the improvements hold.",
        outcomes: ["Optimisation plan", "Digitalisation roadmap", "Implementation support"],
      },
    ],
    related: { text: "See the culture behind the structure with OCAM™", href: "/solutions#ocam" },
  },
  {
    id: "water-utility",
    title: "Water utility performance",
    summary: "Fewer losses, better data and smarter networks.",
    Icon: Droplets,
    tileClass: "bg-action-accent",
    services: [
      {
        id: "nrw",
        name: "Non-revenue water management",
        description:
          "We establish the water balance, locate physical and commercial losses, and put a reduction programme in place with targets the utility can track.",
        outcomes: ["Water balance and NRW baseline", "Loss reduction programme", "Performance tracking"],
      },
      {
        id: "digital-twins",
        name: "Digital twins for water networks",
        description:
          "We plan and implement digital twins of distribution networks, bringing asset, meter and operational data together so the utility can model, monitor and plan with confidence.",
        outcomes: ["Data readiness assessment", "Network model and implementation", "Operational use and handover"],
      },
    ],
    related: { text: "Explore Aminzi WMS", href: "/solutions#aminzi-wms" },
  },
];

/** How an engagement runs, shown as four steps. */
export const approach = [
  { title: "Diagnose", text: "Understand where the organisation stands, using evidence rather than assumptions." },
  { title: "Design", text: "Shape the solution with your team, so it fits how you actually work." },
  { title: "Implement", text: "Stay alongside you while the change is put into practice." },
  { title: "Hand over", text: "Leave your people with the skills and tools to sustain the results." },
];
