const decks = [
  {
    tag: "Marketing Strategy",
    title: "Cheffy: A 3-Year Strategic Expansion Plan",
    summary:
      "Expansion plan for a premium frozen food brand on a lean 3% marketing budget using micro-influencers, TikTok/Reels, and community sampling.",
    pdfUrl: "/assets/OT%20-%20%20Cheffy.pdf",
  },
  {
    tag: "Marketing Analytics & Dashboard",
    title: "Super Store KPI Dashboard (2023–2026)",
    summary:
      "Sales analysis ($2.32M revenue, 13% margin) and customer segmentation to guide loyalty programs and ad budget allocation. (Deck in Indonesian)",
    pdfUrl: "/assets/Super%20Store.pdf",
  },
];

export default function Work() {
  return (
    <section
      id="work"
      className="py-20 bg-slate-50 border-b border-slate-200 scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-2">
          Portfolio &amp; Case Studies
        </p>
        <h2 className="text-3xl font-bold text-slate-900 mb-3">
          Marketing Decks
        </h2>
        <p className="text-slate-600 max-w-2xl mb-10">
          Selected strategy decks and data-driven marketing analyses in PDF format.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {decks.map((deck) => (
            <div
              key={deck.title}
              className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                  {deck.tag}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {deck.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {deck.summary}
                </p>
              </div>
              <a
                href={deck.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                View Deck (PDF) &rarr;
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}