import { useState } from "react";

const categories = ["Marketing & Business", "Data & Analytics", "Technical IT & Project"];

const certificates = [
  // === MARKETING & BUSINESS ===
  {
    category: "Marketing & Business",
    title: "Key Retail Outlet MC — Indramayu",
    issuer: "Indosat Ooredoo • Dec 2020",
    logo: "/assets/logo-indosat.png",
    desc: "Awarded to Konter Alfariz for strong wholesale and retail outlet sales performance.",
    link: "/assets/Indosat.pdf",
    inProgress: false,
  },
  {
    category: "Marketing & Business",
    title: "Google Digital Marketing & E-commerce",
    issuer: "Google • In Progress",
    logo: "/assets/logo-google.png",
    desc: "Currently completing hands-on training in SEO, SEM, email marketing, analytics, and e-commerce.",
    link: null,
    inProgress: true,
  },
  {
    category: "Marketing & Business",
    title: "Adobe Marketing Specialist",
    issuer: "Adobe • In Progress",
    logo: "/assets/logo-adobe.png",
    desc: "Currently studying marketing campaigns, content strategy, and customer experience workflows.",
    link: null,
    inProgress: true,
  },

  // === DATA & ANALYTICS ===
  {
    category: "Data & Analytics",
    title: "Google Business Intelligence",
    issuer: "Google • Aug 2026",
    logo: "/assets/logo-google.png",
    desc: "Data modeling, pipelines, and stakeholder-ready dashboards to turn data into business decisions.",
    link: "https://coursera.org/verify/professional-cert/TAP90CN5HMIA",
    inProgress: false,
  },
  {
    category: "Data & Analytics",
    title: "Google Advanced Data Analytics",
    issuer: "Google • Sep 2026",
    logo: "/assets/logo-google.png",
    desc: "Statistical analysis, regression, predictive modeling, and translating complex datasets into insights.",
    link: "https://coursera.org/verify/professional-cert/B437H1XNWMQA",
    inProgress: false,
  },
  {
    category: "Data & Analytics",
    title: "Preparing for Google Cloud: Cloud Data Engineer",
    issuer: "Google Cloud • Jul 2026",
    logo: "/assets/logo-google-cloud.png",
    desc: "Building data lakes, warehouses, batch/streaming pipelines, and smart analytics on Google Cloud.",
    link: "https://coursera.org/verify/professional-cert/QXFX1KF0V1AL",
    inProgress: false,
  },

  // === TECHNICAL IT & PROJECT ===
  {
    category: "Technical IT & Project",
    title: "Google Project Management",
    issuer: "Google • Oct 2026",
    logo: "/assets/logo-google.png",
    desc: "Initiating, planning, and executing traditional and agile projects across cross-functional teams.",
    link: "https://coursera.org/verify/professional-cert/DVM47REW7AW4",
    inProgress: false,
  },
  {
    category: "Technical IT & Project",
    title: "Microsoft Visio Workflow Design & Automation",
    issuer: "Microsoft • Sep 2026",
    logo: "/assets/logo-microsoft.png",
    desc: "BPMN-compliant process mapping, data-driven diagrams, and workflow automation with Power Automate & VBA.",
    link: "https://coursera.org/verify/professional-cert/2C2EBHMS7XIY",
    inProgress: false,
  },
];

export default function Certificates() {
  const [activeCategory, setActiveCategory] = useState("Marketing & Business");

  const filteredCertificates = certificates.filter(
    (cert) => cert.category === activeCategory
  );

  return (
    <section
      id="certificates"
      className="py-20 bg-white border-b border-slate-100 scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-2">
          Credentials &amp; Recognition
        </p>
        <h2 className="text-3xl font-bold text-slate-900 mb-3">
          Certificates &amp; Awards
        </h2>
        <p className="text-slate-600 max-w-2xl mb-8">
          Focused on data-driven marketing and business decisions, backed by project management and technical IT foundations.
        </p>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => {
            const count = certificates.filter((c) => c.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  activeCategory === cat
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Certificate Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredCertificates.map((cert) => (
            <div
              key={cert.title}
              className="border border-slate-200 rounded-xl overflow-hidden hover:border-blue-300 transition flex flex-col justify-between bg-white"
            >
              <div>
                {/* Area Logo Penerbit */}
                <div className="h-28 bg-slate-50 border-b border-slate-100 flex items-center justify-center p-6">
                  <img
                    src={cert.logo}
                    alt={cert.issuer}
                    className="max-h-14 max-w-full object-contain"
                  />
                </div>

                {/* Konten Kartu */}
                <div className="p-6 pb-2">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p className="text-xs font-semibold text-slate-500">
                      {cert.issuer}
                    </p>
                    {cert.inProgress && (
                      <span className="inline-block bg-amber-50 text-amber-700 text-[11px] font-semibold px-2.5 py-0.5 rounded-full shrink-0">
                        In Progress
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {cert.desc}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6">
                {cert.link ? (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                  >
                    Verify Credential &rarr;
                  </a>
                ) : (
                  <span className="text-sm font-medium text-slate-400">
                    Expected soon
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}