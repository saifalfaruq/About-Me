export default function Hero() {
  return (
    <section className="py-24 bg-white border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-6">
        <span className="inline-block text-xs font-bold tracking-widest text-blue-600 uppercase bg-blue-50 px-3 py-1 rounded-full mb-5">
          Open to Marketing Opportunities
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Saif Alfaruq
        </h1>
        <p className="text-lg md:text-xl font-medium text-slate-700 mb-4">
          Data-Driven Marketer | Information Systems Student (BINUS University)
        </p>
        <p className="text-slate-600 max-w-2xl leading-relaxed mb-8">
          Experienced in direct sales, customer acquisition, and business operations—backed by digital marketing knowledge and a technical IT foundation to execute structured, data-driven strategies.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#contact"
            className="bg-blue-600 text-white text-sm font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Get in Touch
          </a>
          <a
            href="#work"
            className="border border-slate-300 text-slate-700 text-sm font-semibold px-6 py-3 rounded-lg hover:bg-slate-50 transition"
          >
            View Work
          </a>
        </div>
      </div>
    </section>
  );
}