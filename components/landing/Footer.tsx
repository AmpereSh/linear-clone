import Link from "next/link";

const columns = [
  {
    title: "Product",
    links: ["Intake", "Plan", "Build", "Diffs", "Monitor", "Pricing", "Security"],
  },
  {
    title: "Features",
    links: ["Asks", "Agents", "Customer Requests", "Insights", "Mobile", "Integrations", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Customers", "Careers", "Blog", "Method", "Quality", "Brand"],
  },
  {
    title: "Resources",
    links: ["Switch", "Download", "Docs", "Developers", "Status", "Enterprise", "Startups"],
  },
  {
    title: "Connect",
    links: ["Contact us", "Community", "X (Twitter)", "GitHub", "YouTube"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "DPA"],
  },
];

export const Footer = () => {
  return (
    <footer className="w-full bg-[#000212] border-t border-white/[0.05] pt-20 pb-10 px-6">
      <div className="max-w-[1280px] mx-auto">
        {/* Top row: Logo + columns */}
        <div className="flex flex-col lg:flex-row gap-12 mb-16">
          {/* Brand */}
          <div className="shrink-0">
            <Link href="/" className="flex items-center gap-2 mb-3 group outline-none">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M1.5 13.5L6 1.5H9L4.5 13.5H1.5Z" fill="white" opacity="0.8"/>
                <path d="M5 13.5L9.5 1.5H11.5L7 13.5H5Z" fill="white" opacity="0.4"/>
                <path d="M8.5 13.5L13 1.5H16.5L12 13.5H8.5Z" fill="white" opacity="0.2"/>
              </svg>
              <span className="font-semibold text-[15px] text-white/70 tracking-tight">Linear</span>
            </Link>
            <p className="text-[13px] text-white/25">Designed worldwide.</p>
          </div>

          {/* Link columns */}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-[13px] font-medium text-white/50 mb-4">{col.title}</h4>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <Link
                        href="#"
                        className="text-[13px] text-white/25 hover:text-white/60 transition-colors"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.05] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[12px] text-white/20">
            © 2026 Linear Orbit, Inc.
          </span>
          <div className="flex items-center gap-4">
            {["Privacy", "Terms", "DPA"].map((item, i) => (
              <span key={item} className="flex items-center gap-4">
                {i > 0 && <span className="text-white/10">·</span>}
                <Link href="#" className="text-[12px] text-white/20 hover:text-white/50 transition-colors">
                  {item}
                </Link>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
