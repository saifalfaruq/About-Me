export default function Work() {
  const decks = [
    {
      tag: "Marketing Strategy",
      title: "Cheffy: A 3-Year Strategic Expansion Plan",
      summary:
        "Expansion plan for a premium frozen food brand on a lean 3% marketing budget using micro-influencers, TikTok/Reels, and community sampling.",
      imageUrl: "/assets/OT%20-%20Cheffy.png",
      pdfUrl: "/assets/OT%20-%20%20Cheffy.pdf",
    },
    {
      tag: "Marketing Analytics & Dashboard",
      title: "Super Store KPI Dashboard (2023–2026)",
      summary:
        "Sales analysis ($2.32M revenue, 13% margin) and customer segmentation to guide loyalty programs and ad budget allocation. (Deck in Indonesian)",
      imageUrl: "/assets/Super%20Store.png",
      pdfUrl: "/assets/Super%20Store.pdf",
    },
  ];

  return (
    <section id="work" className="py-20 bg-slate-50 border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-6">
        <span className="text-xs font-bold tracking-widest text-blue-600 uppercase">
          Selected Projects
        </span>
        <h2 className="text-3xl font-extrabold text-slate-900 mt-2 mb-10">
          Work &amp; Case Studies
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {decks.map((item, index) => (
            <div
              key={index}
              className="group bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
            >
              {/* Thumbnail Gambar */}
              <a
                href={item.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden bg-slate-100 aspect-video border-b border-slate-100"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </a>

              {/* Konten Kartu */}
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">
                  {item.tag}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-grow">
                  {item.summary}
                </p>
                <a
                  href={item.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-slate-900 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-blue-600 transition w-fit"
                >
                  View Presentation Deck (PDF) &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}