import type { IconType } from "react-icons";
import {
  FiClipboard,
  FiPenTool,
  FiLayout,
  FiCode,
  FiLink,
  FiZap,
  FiCheckCircle,
  FiUploadCloud,
  FiLifeBuoy,
} from "react-icons/fi";

export type Phase = {
  id: number;
  name: string;
  steps: string;
  days: string;
  blurb: string;
};

export type Step = {
  n: number;
  phase: number;
  day: string;
  title: string;
  tagline: string;
  icon: IconType;
  summary: string;
  doing: string[];
  deliverable: string;
  proof?: string;
};

export const phases: Phase[] = [
  {
    id: 1,
    name: "Discover",
    steps: "Steps 1 and 2",
    days: "Day 1",
    blurb: "Learn your brand, your pages and your goals, then confirm the look before any design work starts.",
  },
  {
    id: 2,
    name: "Design",
    steps: "Step 3",
    days: "Day 2",
    blurb: "A full mockup of your new website that you can click through and approve before the build begins.",
  },
  {
    id: 3,
    name: "Build",
    steps: "Steps 4 to 6",
    days: "Days 3 to 5",
    blurb: "The approved design becomes a real WordPress site, connected to your tools and optimized for search and AI.",
  },
  {
    id: 4,
    name: "Launch",
    steps: "Steps 7 to 9",
    days: "Days 6 to 7",
    blurb: "Test everything, switch the site live without downtime, and hand over the keys with clear guides.",
  },
];

export const steps: Step[] = [
  {
    n: 1,
    phase: 1,
    day: "Day 1",
    title: "Branding form",
    tagline: "You tell me about your brand",
    icon: FiClipboard,
    summary:
      "You answer one short form, once. It gives me everything I need to design a site that looks and sounds like you, so nothing important is left to guesswork.",
    doing: [
      "Business details, service area and the people behind the brand",
      "Colors, fonts, logo files and sites you love",
      "Every page to include and the features each one needs",
      "Logins and access, with step-by-step guides if you need them",
    ],
    deliverable: "A complete project brief, confirmed with you before design starts.",
    proof:
      "The Quinn Group's form captured their business identity, service area, team and every page they wanted before a single pixel was designed.",
  },
  {
    n: 2,
    phase: 1,
    day: "Day 1",
    title: "Branding kit",
    tagline: "We agree on the look",
    icon: FiPenTool,
    summary:
      "Before I design pages, I send a branding kit so you can confirm I have read your brand right. Colors, typography, photography and voice are settled here, not in revision rounds.",
    doing: [
      "Color palette and font pairing for headings and body text",
      "Layout patterns, buttons, forms and other components",
      "Photography direction and tone of voice",
      "A short list of decisions for you to approve",
    ],
    deliverable: "A brand guidelines document for your review and sign-off.",
    proof:
      "The Quinn Group received a 13-section brand guide: a navy, gold and ivory palette, Bodoni Moda with Manrope, team bios and five decisions for them to make.",
  },
  {
    n: 3,
    phase: 2,
    day: "Day 2",
    title: "Mockup design",
    tagline: "See it before it is built",
    icon: FiLayout,
    summary:
      "You get a real, clickable mockup of your new website in the browser, on desktop and mobile. We refine it together until you are happy, and only then does the build begin.",
    doing: [
      "High-fidelity homepage and key inner pages",
      "Desktop and mobile layouts, hover states and real copy",
      "A private review link you can share with your team",
      "Revision rounds until you approve",
    ],
    deliverable: "An approved mockup that becomes the blueprint for the build.",
    proof:
      "The Quinn Group's homepage went through two design rounds, plus typography and hover tests, before it was approved.",
  },
  {
    n: 4,
    phase: 3,
    day: "Day 3",
    title: "Building",
    tagline: "Your site comes to life",
    icon: FiCode,
    summary:
      "The approved mockup is built into a fast, fully editable WordPress site, pixel for pixel. You can update text and images yourself, without breaking the design.",
    doing: [
      "Custom theme and pages built in Elementor, Divi or custom code",
      "Responsive layouts for every screen size",
      "Content and media imported with SEO-friendly filenames",
      "Legal pages, site icon, 404 page and any content migration",
    ],
    deliverable: "Your complete website, running on a private staging link.",
    proof:
      "The Quinn Group got a custom child theme with Elementor pages, and all 59 of their market guides moved over with their original URLs and dates.",
  },
  {
    n: 5,
    phase: 3,
    day: "Day 4",
    title: "Integrations",
    tagline: "Forms and CRM, connected",
    icon: FiLink,
    summary:
      "Your website should work for your business, not just look good. Every form, booking tool and lead source is connected to the systems you already use, and tested end to end.",
    doing: [
      "Contact, quote and booking forms with spam protection",
      "CRM connections such as GoHighLevel, HubSpot or ActiveCampaign",
      "Listings search, booking widgets, email and social feeds",
      "Analytics and conversion tracking on every lead path",
    ],
    deliverable: "A lead flow guide showing exactly where every inquiry goes.",
    proof:
      "The Quinn Group's MLS home search and site forms send every lead to GoHighLevel through two webhooks, documented in a lead flow guide for their team.",
  },
  {
    n: 6,
    phase: 3,
    day: "Day 5",
    title: "AI and SEO optimization",
    tagline: "Ready for Google and AI search",
    icon: FiZap,
    summary:
      "Your site launches ready to be found, on Google and in AI answers from tools like ChatGPT and Perplexity. Speed, structure and content are all tuned before launch day.",
    doing: [
      "Titles, meta descriptions, headings and internal links",
      "Schema markup, sitemaps and redirects from any old URLs",
      "Image compression, caching and Core Web Vitals tuning",
      "Clear, answer-first content structure for AI search",
    ],
    deliverable: "An SEO-ready site with a speed report and redirect map.",
    proof:
      "Every migrated Quinn Group guide kept its live SEO title and meta description, so the rankings they had already earned came with them.",
  },
  {
    n: 7,
    phase: 4,
    day: "Day 6",
    title: "Review and QA",
    tagline: "Every page, every device",
    icon: FiCheckCircle,
    summary:
      "Before anything goes live, the whole site is tested on real devices and browsers, and you walk through it on staging. Nothing launches until you are happy with it.",
    doing: [
      "Cross-browser and mobile testing",
      "Test submissions through every form and lead path",
      "Broken link, spelling and accessibility checks",
      "Your final walkthrough and last revisions",
    ],
    deliverable: "A signed-off QA checklist and a site ready to launch.",
  },
  {
    n: 8,
    phase: 4,
    day: "Day 7",
    title: "Deployment",
    tagline: "Live, with zero downtime",
    icon: FiUploadCloud,
    summary:
      "Your new site goes live on your domain without downtime and without you handing over passwords. Then I test it again, on the live address.",
    doing: [
      "Domain and DNS switch with SSL in place",
      "Caching, CDN and backups configured",
      "Search Console and analytics verified on the live site",
      "A full live-site check after the switch",
    ],
    deliverable: "Your new website, live on your own domain.",
    proof:
      "The Quinn Group got a five-minute, step-by-step Cloudflare guide to grant domain access without sharing passwords, and the switch was planned a full week before their old platform went offline.",
  },
  {
    n: 9,
    phase: 4,
    day: "After launch",
    title: "Handover and care",
    tagline: "You own it, I stay close",
    icon: FiLifeBuoy,
    summary:
      "Launch is not the finish line. You get the guides and access to run your site with confidence, a recorded starting point to measure growth, and support when you need it.",
    doing: [
      "Plain-language guides for editing pages and handling leads",
      "All logins and ownership transferred to you",
      "A launch benchmark to measure traffic and leads against",
      "Post-launch support and optional ongoing maintenance",
    ],
    deliverable: "A handover pack with guides, access and your launch benchmark.",
    proof:
      "The Quinn Group received step-by-step guides for their domain, Instagram access and lead flow, plus a website benchmark recorded at launch.",
  },
];
