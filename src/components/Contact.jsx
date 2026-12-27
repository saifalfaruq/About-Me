export default function Contact() {
  return (
    <footer id="contact" className="bg-slate-900 text-white py-20">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <span className="text-xs font-bold tracking-widest text-blue-400 uppercase">
          Get in Touch
        </span>
        <h2 className="text-3xl font-extrabold mt-2 mb-4">
          Let&apos;s Work Together
        </h2>
        <p className="text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed">
          Currently open to marketing, business development, and data-driven
          internship opportunities. Feel free to reach out via email or LinkedIn.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="mailto:saifalfaruq97@gmail.com"
            className="bg-blue-600 text-white text-sm font-semibold px-6 py-3 rounded-lg hover:bg-blue-500 transition shadow-sm"
          >
            Email Me
          </a>
          <a
            href="https://www.linkedin.com/in/saifalfaruq"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-slate-600 text-slate-200 text-sm font-semibold px-6 py-3 rounded-lg hover:bg-slate-800 hover:border-slate-500 transition"
          >
            LinkedIn Profile
          </a>
        </div>

        <p className="text-xs text-slate-500 border-t border-slate-800 pt-8">
          &copy; {new Date().getFullYear()} Saif Alfaruq. All rights reserved.
        </p>
      </div>
    </footer>
  );
}