"use client";

// Each company: name + SVG logo path(s)
const COMPANIES = [
  {
    name: "Vercel",
    svg: (
      <svg viewBox="0 0 76 65" fill="currentColor" height="16" width="18">
        <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
      </svg>
    ),
  },
  {
    name: "Notion",
    svg: (
      <svg viewBox="0 0 100 100" fill="currentColor" height="18" width="18">
        <path d="M6.017 4.313l55.333-4.087c6.797-.583 8.543-.19 12.817 2.917l17.663 12.443c2.913 2.14 3.883 2.723 3.883 5.053v68.243c0 4.277-1.553 6.807-6.99 7.193L24.467 99.967c-4.08.193-6.023-.39-8.15-3.113L3.113 79.607C.973 76.883 0 74.743 0 72.02V11.067c0-3.497 1.553-6.44 6.017-6.754z" />
        <path fill="white" d="M61.35.227l-55.333 4.086C1.553 4.627 0 7.57 0 11.067v60.953c0 2.723.973 4.863 3.113 7.587l13.204 17.247c2.127 2.723 4.07 3.307 8.15 3.113l64.257-3.84c5.437-.387 6.99-2.917 6.99-7.193V18.64c0-2.21-.78-2.847-3.2-4.503L74.167 1.694C69.893-1.413 68.147-1.806 61.35.227zm-5.637 7.26c-.973-.777-1.167-1.36.39-1.553l14.757-.973c1.75-.194 1.943.193 1.943 1.75v2.14c0 1.75-.193 1.943-1.943 1.943L63.487 11.49l-7.773-3.003zM18.473 16.16L58.63 13.44c2.14-.194 2.527.39 2.527 1.943v62.7c0 1.554-.193 2.723-2.527 2.917L18.473 83.61c-1.943.194-2.917-.39-2.917-2.917V19.077c0-1.553.583-2.723 2.917-2.917z" />
      </svg>
    ),
  },
  {
    name: "Figma",
    svg: (
      <svg viewBox="0 0 38 57" fill="none" height="20" width="14">
        <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE"/>
        <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 0 1-19 0z" fill="#0ACF83"/>
        <path d="M19 0v19h9.5a9.5 9.5 0 0 0 0-19H19z" fill="#FF7262"/>
        <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E"/>
        <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF"/>
      </svg>
    ),
  },
  {
    name: "Loom",
    svg: (
      <svg viewBox="0 0 32 32" fill="none" height="18" width="18">
        <circle cx="16" cy="16" r="16" fill="#625DF5"/>
        <path d="M24.727 15.273H19.91l3.636-2.1-1.091-1.887-3.637 2.1 2.1-3.637-1.888-1.09-2.1 3.636V7.273h-2.182v4.818l-2.1-3.637-1.887 1.091 2.1 3.637-3.636-2.1-1.091 1.887 3.636 2.1H7.273v2.182h4.818l-3.636 2.1 1.09 1.887 3.637-2.1-2.1 3.637 1.887 1.09 2.1-3.636v4.818h2.182V20.91l2.1 3.636 1.887-1.09-2.1-3.637 3.637 2.1 1.09-1.887-3.636-2.1h4.818v-2.182z" fill="white"/>
        <circle cx="16" cy="16" r="3" fill="white"/>
      </svg>
    ),
  },
  {
    name: "Raycast",
    svg: (
      <svg viewBox="0 0 64 64" fill="none" height="18" width="18">
        <defs>
          <linearGradient id="ray-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF6363"/>
            <stop offset="100%" stopColor="#FF8A00"/>
          </linearGradient>
        </defs>
        <path d="M0 36.571L27.429 64H0V36.571z" fill="url(#ray-a)"/>
        <path d="M0 18.286L45.714 64H27.43L0 36.57V18.286z" fill="url(#ray-a)" opacity="0.8"/>
        <path d="M18.286 0L64 45.714V27.43L36.571 0H18.286z" fill="url(#ray-a)" opacity="0.6"/>
        <path d="M36.571 0L64 27.429V0H36.571z" fill="url(#ray-a)" opacity="0.4"/>
        <path d="M0 18.286L18.286 0H36.57L0 36.571V18.286z" fill="white" opacity="0.15"/>
      </svg>
    ),
  },
  {
    name: "Retool",
    svg: (
      <svg viewBox="0 0 80 80" fill="none" height="18" width="18">
        <rect width="80" height="80" rx="12" fill="#3D3DFF"/>
        <rect x="16" y="16" width="20" height="20" rx="3" fill="white"/>
        <rect x="44" y="16" width="20" height="20" rx="3" fill="white"/>
        <rect x="16" y="44" width="20" height="20" rx="3" fill="white"/>
        <rect x="44" y="44" width="20" height="20" rx="3" fill="white" opacity="0.4"/>
      </svg>
    ),
  },
  {
    name: "Ramp",
    svg: (
      <svg viewBox="0 0 80 40" fill="none" height="14" width="28">
        <path d="M0 40V0h14.545v16.364H29.09V0h14.546v40H29.09V23.636H14.545V40H0z" fill="#E5F231"/>
        <path d="M50.91 0h29.09v13.636H65.455v4.546H80V26.364H65.455v4.545H80V40H50.91V0z" fill="#E5F231"/>
      </svg>
    ),
  },
  {
    name: "Mercury",
    svg: (
      <svg viewBox="0 0 40 40" fill="none" height="18" width="18">
        <circle cx="20" cy="20" r="20" fill="#1A1A2E"/>
        <circle cx="20" cy="20" r="10" stroke="#4F8EF7" strokeWidth="2.5" fill="none"/>
        <line x1="20" y1="6" x2="20" y2="14" stroke="#4F8EF7" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="20" y1="26" x2="20" y2="34" stroke="#4F8EF7" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="14" y1="23" x2="14" y2="30" stroke="#4F8EF7" strokeWidth="2" strokeLinecap="round"/>
        <line x1="26" y1="23" x2="26" y2="30" stroke="#4F8EF7" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Pitch",
    svg: (
      <svg viewBox="0 0 40 40" fill="none" height="18" width="18">
        <rect width="40" height="40" rx="8" fill="#1A1A2E"/>
        <path d="M10 10h12a8 8 0 0 1 0 16H10V10z" fill="white"/>
        <rect x="10" y="30" width="4" height="4" fill="white"/>
      </svg>
    ),
  },
  {
    name: "Arc",
    svg: (
      <svg viewBox="0 0 40 40" fill="none" height="18" width="18">
        <defs>
          <linearGradient id="arc-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF4F4F"/>
            <stop offset="50%" stopColor="#A855F7"/>
            <stop offset="100%" stopColor="#3B82F6"/>
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="12" fill="url(#arc-g)"/>
        <path d="M20 8 L32 30 H8 Z" fill="white" opacity="0.9"/>
      </svg>
    ),
  },
  {
    name: "Clerk",
    svg: (
      <svg viewBox="0 0 40 40" fill="none" height="18" width="18">
        <rect width="40" height="40" rx="8" fill="#6C47FF"/>
        <circle cx="20" cy="15" r="7" fill="white"/>
        <path d="M6 36c0-7.732 6.268-14 14-14s14 6.268 14 14" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Supabase",
    svg: (
      <svg viewBox="0 0 109 113" fill="none" height="20" width="18">
        <path d="M63.708 110.284c-2.86 3.601-8.658 1.628-8.727-2.97l-1.007-67.251h45.22c8.19 0 12.758 9.46 7.605 15.874L63.708 110.284z" fill="url(#supa-a)"/>
        <path d="M63.708 110.284c-2.86 3.601-8.658 1.628-8.727-2.97l-1.007-67.251h45.22c8.19 0 12.758 9.46 7.605 15.874L63.708 110.284z" fill="url(#supa-b)" fillOpacity="0.2"/>
        <path d="M45.317 2.071C48.177-1.53 53.975.443 54.044 5.041l.753 67.251H9.832c-8.19 0-12.758-9.46-7.605-15.874L45.317 2.071z" fill="#3ECF8E"/>
        <defs>
          <linearGradient id="supa-a" x1="53.974" y1="54.974" x2="94.163" y2="71.829" gradientUnits="userSpaceOnUse">
            <stop stopColor="#249361"/>
            <stop offset="1" stopColor="#3ECF8E"/>
          </linearGradient>
          <linearGradient id="supa-b" x1="36.156" y1="30.578" x2="54.484" y2="65.081" gradientUnits="userSpaceOnUse">
            <stop/>
            <stop offset="1" stopOpacity="0"/>
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    name: "Linear",
    svg: (
      <svg viewBox="0 0 100 100" fill="none" height="18" width="18">
        <defs>
          <linearGradient id="lin-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5E6AD2"/>
            <stop offset="100%" stopColor="#9065B0"/>
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="50" fill="url(#lin-g)"/>
        <path d="M17.26 61.65L38.35 82.74a35.11 35.11 0 01-21.09-21.09zM15 52.27L47.73 85a35.2 35.2 0 004.59-.47L15.47 47.68A35.7 35.7 0 0015 52.27zM17.67 39.97L60.03 82.33a35.28 35.28 0 006.8-3.35L21.02 33.17a35.28 35.28 0 00-3.35 6.8zM24.72 29.85l45.43 45.43a35.21 35.21 0 005.11-5.11L29.83 24.74a35.21 35.21 0 00-5.11 5.11zM33.87 22.78l43.35 43.35a35.22 35.22 0 003.35-6.8L40.67 19.43a35.22 35.22 0 00-6.8 3.35zM46.09 18.1L81.9 53.91c.18-1.51.27-3.04.27-4.59a34.84 34.84 0 00-.74-7.05L52.64 17.47a35.68 35.68 0 00-6.55.63zM57.58 17.26L82.74 42.42a35.11 35.11 0 00-25.16-25.16z" fill="white"/>
      </svg>
    ),
  },
  {
    name: "Descript",
    svg: (
      <svg viewBox="0 0 40 40" fill="none" height="18" width="18">
        <rect width="40" height="40" rx="8" fill="#0D1117"/>
        <rect x="8" y="10" width="24" height="3" rx="1.5" fill="#6EE7B7"/>
        <rect x="8" y="17" width="18" height="3" rx="1.5" fill="#6EE7B7" opacity="0.7"/>
        <rect x="8" y="24" width="21" height="3" rx="1.5" fill="#6EE7B7" opacity="0.5"/>
      </svg>
    ),
  },
  {
    name: "Cron",
    svg: (
      <svg viewBox="0 0 40 40" fill="none" height="18" width="18">
        <rect width="40" height="40" rx="8" fill="#0A0A0A"/>
        <rect x="6" y="6" width="28" height="28" rx="4" stroke="#333" strokeWidth="1.5" fill="none"/>
        <rect x="12" y="6" width="3" height="6" rx="1.5" fill="#888"/>
        <rect x="25" y="6" width="3" height="6" rx="1.5" fill="#888"/>
        <rect x="6" y="16" width="28" height="1.5" fill="#222"/>
        <rect x="11" y="21" width="4" height="4" rx="1" fill="#5E6AD2"/>
        <rect x="18" y="21" width="4" height="4" rx="1" fill="#333"/>
        <rect x="25" y="21" width="4" height="4" rx="1" fill="#333"/>
        <rect x="11" y="28" width="4" height="4" rx="1" fill="#333"/>
        <rect x="18" y="28" width="4" height="4" rx="1" fill="#333"/>
      </svg>
    ),
  },
];

export const ClientsMarquee = () => {
  return (
    <section className="w-full bg-[#000212] py-14 overflow-hidden">
      <p className="text-center text-[12px] text-white/20 tracking-[0.12em] uppercase mb-10 px-6 font-medium">
        Trusted by the world&apos;s best product teams
      </p>

      <div className="relative w-full overflow-hidden">
        {/* Left fade */}
        <div
          className="absolute left-0 top-0 bottom-0 w-40 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #000212 20%, transparent)" }}
        />
        {/* Right fade */}
        <div
          className="absolute right-0 top-0 bottom-0 w-40 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #000212 20%, transparent)" }}
        />

        {/* Marquee track */}
        <div className="flex animate-marquee whitespace-nowrap items-center">
          {[...COMPANIES, ...COMPANIES].map((company, i) => (
            <div
              key={i}
              className="inline-flex items-center gap-2.5 mx-10 select-none opacity-30 hover:opacity-60 transition-opacity cursor-default"
            >
              {/* Logo icon */}
              <span className="text-white shrink-0 flex items-center justify-center">
                {company.svg}
              </span>
              {/* Company name */}
              <span className="text-[14px] font-semibold text-white tracking-tight">
                {company.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
