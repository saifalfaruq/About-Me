const skills = [
  "Field Sales",
  "Customer Acquisition",
  "Wholesale Operations",
  "Digital Marketing",
  "Data Analytics",
  "Technical IT",
];

const experiences = [
  {
    role: "Information Systems Student",
    org: "Bina Nusantara University (BINUS) • May 2026 – Present",
    logo: "/assets/logo-binus.jpg",
    desc: "Focusing on Information Systems, digital marketing, and data analytics to build a strong foundation for data-driven marketing.",
  },
  {
    role: "Field Sales",
    org: "Keripik Usus Brilianza • 2024 – 2025",
    logo: "/assets/logo-brilianza.png",
    desc: "Acquired 312 new retail store clients within 3 months through direct field sales and managed regular inventory restocking.",
  },
  {
    role: "Founder & Operations Lead",
    org: "Konter Alfariz • 2018 – 2024",
    logo: "/assets/logo-tukudata.jpg",
    desc: "Managed direct retail sales and wholesale top-up distribution, including the technical operations of the mobile credit server. Grew monthly Indosat SIM card sales 5x (20 to 100 units), earning Key Retail Outlet MC recognition in 2020.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-white border-b border-slate-100 scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-2">
          Profile &amp; Background
        </p>
        <h2 className="text-3xl font-bold text-slate-900 mb-6">
          About &amp; Experience
        </h2>

        {/* Skills */}
        <div className="flex flex-wrap gap-2 mb-12">
          {skills.map((skill) => (
            <span
              key={skill}
              className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Experience Timeline */}
        <div className="space-y-6 border-l-2 border-blue-100 pl-6">
          {experiences.map((item) => (
            <div key={item.org} className="relative flex items-start gap-4">
              <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-blue-600 border-2 border-white"></span>

              {item.logo && (
                <img
                  src={item.logo}
                  alt={item.org}
                  className="w-12 h-12 rounded-lg object-contain border border-slate-200 bg-white p-1 shrink-0"
                />
              )}

              <div>
                <h3 className="text-lg font-bold text-slate-900">{item.role}</h3>
                <p className="text-sm font-semibold text-blue-600 mb-1">
                  {item.org}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
