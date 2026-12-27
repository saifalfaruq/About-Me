export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-lg font-bold text-slate-900">
          Saif Alfaruq<span className="text-blue-600">.</span>
        </a>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <a href="#about" className="hover:text-blue-600 transition">About</a>
          <a href="#work" className="hover:text-blue-600 transition">Work</a>
          <a href="#certificates" className="hover:text-blue-600 transition">Certificates</a>
          <a href="#contact" className="hover:text-blue-600 transition">Contact</a>
        </nav>
      </div>
    </header>
  );
}