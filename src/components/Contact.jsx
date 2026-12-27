export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-slate-50 scroll-mt-16">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-3">Let's Connect</h2>
        <p className="text-slate-600 max-w-lg mx-auto mb-8">
          Open to discussing marketing opportunities, project collaborations, or simply connecting.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <a
            href="mailto:saifalfaruq97@gmail.com"
            className="bg-blue-600 text-white text-sm font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Send an Email
          </a>
          <a
            href="https://www.linkedin.com/in/saifalfaruq"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-slate-300 bg-white text-slate-700 text-sm font-semibold px-6 py-3 rounded-lg hover:bg-slate-100 transition"
          >
            LinkedIn
          </a>
        </div>
        <footer className="text-xs text-slate-500 border-t border-slate-200 pt-8">
          &copy; 2026 Saif Alfaruq. Built with React &amp; Tailwind CSS.
        </footer>
      </div>
    </section>
  );
}