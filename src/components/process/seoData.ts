import {
  FiKey,
  FiActivity,
  FiSearch,
  FiMap,
  FiTool,
  FiEdit3,
  FiMapPin,
  FiCpu,
  FiBarChart2,
} from "react-icons/fi";
import type { Phase, Step } from "./processData";

export const seoPhases: Phase[] = [
  {
    id: 1,
    name: "Discover",
    steps: "Steps 1 and 2",
    days: "Week 1",
    blurb: "Get access, record where you stand today, and find exactly what is holding the site back.",
  },
  {
    id: 2,
    name: "Plan",
    steps: "Steps 3 and 4",
    days: "Week 2",
    blurb: "Learn what your buyers search and what competitors rank for, then turn it into a 90-day plan.",
  },
  {
    id: 3,
    name: "Execute",
    steps: "Steps 5 to 7",
    days: "Months 1 to 3",
    blurb: "Fix the foundation, publish pages that match search intent, and build local and link authority.",
  },
  {
    id: 4,
    name: "Grow",
    steps: "Steps 8 and 9",
    days: "Every month",
    blurb: "Win visibility in AI answers, report clear results, and choose the next highest-value move.",
  },
];

export const seoSteps: Step[] = [
  {
    n: 1,
    phase: 1,
    day: "Week 1",
    title: "Onboarding and benchmark",
    tagline: "Access, goals and a baseline",
    icon: FiKey,
    summary:
      "We agree on what success means for your business, and I record where you stand today. Every result from here on is measured against this starting point.",
    doing: [
      "Access to Search Console, GA4, Google Business Profile and your CMS",
      "Your goals, money pages and the services that matter most",
      "A baseline of traffic, rankings, leads and AI visibility",
      "A check that forms, calls and GA4 events are tracked correctly",
    ],
    deliverable: "A benchmark report you can measure every future result against.",
    proof:
      "The Quinn Group's launch benchmark recorded Search Console traffic, keyword rankings, page speed, site health, Google reviews and GA4 leads, so every result is measured against real numbers.",
  },
  {
    n: 2,
    phase: 1,
    day: "Week 1",
    title: "Technical SEO audit",
    tagline: "Find what holds the site back",
    icon: FiActivity,
    summary:
      "I crawl your whole site the way Google does and check it against Search Console, so we fix the problems that actually cost rankings, not the noise.",
    doing: [
      "Full crawl with Screaming Frog, plus indexation checks in Search Console",
      "Core Web Vitals and page speed on mobile and desktop",
      "Schema and structured data validation",
      "Broken pages, redirect chains and errors Google still finds",
    ],
    deliverable: "A prioritized findings report with a phased plan to fix each issue.",
    proof:
      "For Advantage Property Management, I checked a third-party audit against the live site, separated real issues from overstated ones, and found old URLs Google still crawled that returned errors instead of redirects.",
  },
  {
    n: 3,
    phase: 2,
    day: "Week 2",
    title: "Keyword and competitor research",
    tagline: "Know what your buyers search",
    icon: FiSearch,
    summary:
      "I map the searches your customers really use to the pages that should win them, and see exactly where competitors are getting ahead.",
    doing: [
      "Keyword research grouped by search intent",
      "Keyword and backlink gaps against your top competitors",
      "Page 2 keywords that are closest to page 1",
      "Searches that trigger Google AI Overviews",
    ],
    deliverable: "A keyword map that gives every important search one target page.",
    proof:
      "For a Los Angeles sign company, I built a weekly tracker that flags every new page, backlink and keyword move their competitors make, with Claude writing the summary.",
  },
  {
    n: 4,
    phase: 2,
    day: "Week 2",
    title: "90-day SEO roadmap",
    tagline: "The right work, in the right order",
    icon: FiMap,
    summary:
      "The audit and research become one clear plan. Quick wins come first, so you see movement early while the bigger work builds up.",
    doing: [
      "Quick wins ranked by impact and effort",
      "New pages and content to create, in order",
      "Local SEO and Google Business Profile priorities",
      "Link building targets and monthly goals",
    ],
    deliverable: "A 90-day roadmap with targets you can hold me to.",
    proof:
      "Wrist Aficionado's roadmap planned a network of sell pages: one hub per brand, model pages beneath it, and city pages for New York, Miami and Beverly Hills.",
  },
  {
    n: 5,
    phase: 3,
    day: "Month 1",
    title: "Technical and on-page fixes",
    tagline: "Fix the foundation first",
    icon: FiTool,
    summary:
      "Before adding anything new, I fix what is already there. Clean titles, structure and speed help every page you publish afterwards rank better.",
    doing: [
      "Titles, meta descriptions, headings and internal links",
      "Schema markup for your business, services and content",
      "Speed and Core Web Vitals improvements",
      "Redirects for broken and outdated URLs",
    ],
    deliverable: "A change log showing every fix, with before and after results.",
    proof:
      "On the 90 Day Korean homepage rebuild, desktop PageSpeed went from 61 to 100.",
  },
  {
    n: 6,
    phase: 3,
    day: "Months 1 to 3",
    title: "Content and landing pages",
    tagline: "Pages built to match search intent",
    icon: FiEdit3,
    summary:
      "I build the pages your keyword map calls for, from service and city pages to articles, and keep older content fresh so it does not slip.",
    doing: [
      "Service, location and money pages that answer buyer intent",
      "Articles planned around real search demand",
      "Pre-publish checks for SEO, links and schema",
      "A refresh queue for pages that are losing ground",
    ],
    deliverable: "New and refreshed pages, published on a clear content calendar.",
    proof:
      "Wrist Aficionado's 74 sell pages grew daily Google impressions from about 119 to 598 in four months, with average position improving from 27 to 12.",
  },
  {
    n: 7,
    phase: 3,
    day: "Ongoing",
    title: "Local SEO and authority",
    tagline: "Google Business Profile and links",
    icon: FiMapPin,
    summary:
      "For local businesses, the Google Business Profile often brings more calls than the website. I optimize it, then build the citations and links that grow authority.",
    doing: [
      "Categories, services, description, photos and attributes",
      "Regular posts and review responses",
      "Local citations in the directories that matter",
      "Relevant backlinks with natural anchor text",
    ],
    deliverable: "An optimized profile with a before and after report, plus monthly link placements.",
    proof:
      "Advantage Property Management's second location gained two relevant secondary categories, with results re-measured at 30 and 60 days.",
  },
  {
    n: 8,
    phase: 4,
    day: "Monthly",
    title: "AI search visibility",
    tagline: "Get cited by ChatGPT and Perplexity",
    icon: FiCpu,
    summary:
      "More buyers now ask AI tools instead of searching. I measure how often AI answers mention your business, then close the gaps against competitors.",
    doing: [
      "Live prompt testing on Perplexity, ChatGPT and Claude",
      "Answer-first content that AI tools can quote",
      "Entity and brand signals across the web",
      "Tracking which searches show AI Overviews",
    ],
    deliverable: "An AI citation audit with a clear plan to win more mentions.",
    proof:
      "Across 36 real buyer and seller prompts, Perplexity cited Wrist Aficionado in 11, making it the #3 dealer for AI citations in its market.",
  },
  {
    n: 9,
    phase: 4,
    day: "Monthly",
    title: "Reporting and next sprint",
    tagline: "Clear results, then the next move",
    icon: FiBarChart2,
    summary:
      "Every month you get a plain-language report on what moved, why, and what comes next. No jargon, and no numbers without context.",
    doing: [
      "Automated data from Search Console, GA4, SE Ranking and Semrush",
      "Rankings, traffic, leads and AI visibility in one place",
      "Weekly updates on progress, risks and next steps",
      "Next month's priorities, based on what the data shows",
    ],
    deliverable: "A monthly report and weekly updates, with the next sprint planned.",
    proof:
      "My automated reporting pulls Search Console, SE Ranking and Semrush data into monthly reports for 9 clients.",
  },
];
