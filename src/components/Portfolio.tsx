import Image from "next/image";
import FadeIn from "./FadeIn";

const projects = [
  {
    title: "Makarios Marketing",
    category: "WordPress / SEO",
    description:
      "SEO-focused marketing website for a Buffalo-based digital agency. Built with WordPress featuring performance analytics, conversion-optimized layouts, and clear CTAs.",
    tags: ["WordPress", "SEO", "Marketing", "Conversion Optimization"],
    image: "/makarios.png",
    url: "https://makariosmarketing.com/",
  },
  {
    title: "90 Day Korean",
    category: "WordPress / E-Learning",
    description:
      "Korean language learning platform with mobile app integration, course enrollment, blog, and pricing pages. Built on WordPress with custom theme.",
    tags: ["WordPress", "E-Learning", "LMS", "Responsive Design"],
    image: "/90dk.png",
    url: "https://www.90daykorean.com/",
  },
  {
    title: "MexHome Real Estate",
    category: "WordPress / Real Estate",
    description:
      "Premium real estate platform for Mexico properties. Features advanced search, area guides, and media coverage. Featured in NYT, AP, and MSN.",
    tags: ["WordPress", "Real Estate", "Search", "IDX"],
    image: "/mexhome.png",
    url: "https://mexhome.com/",
  },
  {
    title: "90 Day Korean Members Area",
    category: "WordPress / LMS",
    description:
      "Members-only dashboard with Korean lessons, pronunciation feedback, community forums, and 1-on-1 video coaching. Custom WordPress LMS integration.",
    tags: ["WordPress", "LMS", "Dashboard", "Membership"],
    image: "/90dk-members.png",
    url: "https://members.90daykorean.com/",
  },
  {
    title: "Renn Driver",
    category: "WordPress / Automotive",
    description:
      "Porsche car culture website for Thailand featuring event directories, model guides, and community resources. Built with WordPress.",
    tags: ["WordPress", "Automotive", "Events", "Blog"],
    image: "/renndriver.png",
    url: "https://renndriver.com/",
  },
  {
    title: "UBMD Orthopaedics",
    category: "WordPress / Healthcare",
    description:
      "Healthcare website for UBMD Orthopaedics featuring patient stories, appointment scheduling, multi-location finder, and physician referral system.",
    tags: ["WordPress", "Healthcare", "Appointments", "Multi-Location"],
    image: "/ubortho.png",
    url: "https://ubortho.com/",
  },
  {
    title: "Wrist Aficionado",
    category: "Shopify / E-Commerce",
    description:
      "Luxury watch e-commerce store on Shopify showcasing rare collector timepieces. Features brand collections, find & sell services, and boutique locator.",
    tags: ["Shopify", "E-Commerce", "Luxury", "SEO"],
    image: "/wristaficionado.png",
    url: "https://wristaficionado.com/",
  },
  {
    title: "Advantage Property Management",
    category: "WordPress / Real Estate",
    description:
      "Property management website for Memphis, Tennessee. Features listings, tenant/owner portals, investor resources, and service area information.",
    tags: ["WordPress", "Property Management", "Portals", "Listings"],
    image: "/advantage.png",
    url: "https://www.advantagepropertymgmt.com/",
  },
  {
    title: "90 Day Japanese",
    category: "WordPress / E-Learning",
    description:
      "Japanese language learning site with structured lessons covering words, phrases, numbers, culture, and alphabet. Built on WordPress.",
    tags: ["WordPress", "E-Learning", "Japanese", "Blog"],
    image: "/90dj.png",
    url: "https://www.90dayjapanese.com/",
  },
  {
    title: "The Quinn Group",
    category: "WordPress / Real Estate",
    description:
      "Florida real estate site for Anne & Sean of The Quinn Group, migrated from Luxury Presence to WordPress with a custom Elementor theme, MLS home search, home-value tool, and 59 market guides moved with their original URLs and SEO.",
    tags: ["WordPress", "Elementor", "Real Estate", "Migration"],
    image: "/quinngroup.png",
    url: "https://myfloridainsider.com/",
  },
  {
    title: "Morse Dumpsters",
    category: "WordPress / Local Business",
    description:
      "Roll-off dumpster rental website for Elmira, NY, with service-area pages, sizes and pricing, and a quick quote form built for local SEO and online bookings.",
    tags: ["WordPress", "Elementor", "Local SEO", "Lead Generation"],
    image: "/morsedumpsters.png",
    url: "https://morsedumpsters.com/",
  },
  {
    title: "Golden Electrical Services",
    category: "WordPress / Local Business",
    description:
      "Licensed electrician website for Livermore and the Tri-Valley, CA, with service pages for panel upgrades, EV chargers, and emergency work, plus lead alerts that send every inquiry to a sheet, email, and SMS.",
    tags: ["WordPress", "Elementor", "Local SEO", "Automation"],
    image: "/goldenelectrical.png",
    url: "https://goldenelectricalinc.com/",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-[hsl(0,0%,7%)]/35 border-t border-[hsl(0,0%,22%)]/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[hsl(0,0%,98%)] mb-4">
            Featured Work
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] rounded mx-auto mb-4" />
          <p className="text-[hsla(0,0%,84%,0.7)] max-w-2xl mx-auto">
            WordPress and Shopify websites I have built and managed for clients across different industries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <FadeIn key={project.title} delay={i * 80}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-glow group block bg-[hsl(240,2%,13%)] rounded-xl overflow-hidden border border-[hsl(0,0%,22%)] hover:border-[hsl(45,100%,72%)] transition-all duration-400 h-full"
              >
                <div className="h-48 relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[hsl(240,2%,13%)] via-[hsl(240,2%,13%)]/20 to-transparent" />
                  {/* Category badge */}
                  <div className="absolute top-3 right-3 z-10">
                    <span className="text-xs font-medium bg-[hsl(0,0%,7%)]/70 text-[hsl(45,100%,72%)] px-3 py-1 rounded-full border border-[hsl(45,100%,72%)]/30 backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[hsl(0,0%,98%)] mb-2 group-hover:text-[hsl(45,100%,72%)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[hsla(0,0%,84%,0.7)] mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-[hsl(0,0%,22%)]/50 text-[hsl(0,0%,84%)] px-2 py-1 rounded border border-[hsl(0,0%,22%)] group-hover:border-[hsl(45,100%,72%)]/20 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
