import { FiMap, FiHeart, FiShield, FiGlobe, FiMail, FiInstagram, FiTwitter, FiFacebook } from 'react-icons/fi';

export const Footer = () => {
  return (
    <footer className="print:hidden" style={{ background: 'linear-gradient(135deg, #0a223d 0%, #0d1b30 100%)' }}>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl text-white" style={{ background: 'linear-gradient(135deg, #ff6d38, #e65c2b)' }}>
                <FiMap aria-hidden="true" size={18} />
              </span>
              <span className="text-xl font-extrabold text-white">
                TripCraft<span style={{ color: '#ff6d38' }}> AI</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-blue-200/60">
              Your AI-powered travel companion. Plan, refine, and export professional itineraries in minutes.
            </p>
            <div className="mt-5 flex gap-3">
              {[FiInstagram, FiTwitter, FiFacebook, FiMail].map((Icon, i) => (
                <button key={i} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-blue-200/70 transition-all duration-200 hover:bg-white/20 hover:text-white hover:scale-110">
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-blue-200/50">Features</h3>
            <ul className="mt-4 space-y-3">
              {['AI Trip Generation', 'Smart Budgeting', 'Packing Lists', 'Travel Safety', 'Food Discovery'].map(item => (
                <li key={item} className="text-sm text-blue-200/60 transition hover:text-white cursor-pointer">{item}</li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-blue-200/50">Company</h3>
            <ul className="mt-4 space-y-3">
              {['About Us', 'Careers', 'Blog', 'Press', 'Partners'].map(item => (
                <li key={item} className="text-sm text-blue-200/60 transition hover:text-white cursor-pointer">{item}</li>
              ))}
            </ul>
          </div>

          {/* Trust & Safety */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-blue-200/50">Trust & Safety</h3>
            <div className="mt-4 space-y-4">
              <div className="flex items-start gap-3">
                <FiShield className="mt-0.5 text-emerald-400 shrink-0" size={16} />
                <p className="text-sm text-blue-200/60">API keys stay server-side with graceful error handling</p>
              </div>
              <div className="flex items-start gap-3">
                <FiGlobe className="mt-0.5 shrink-0" style={{ color: '#ff6d38' }} size={16} />
                <p className="text-sm text-blue-200/60">Trips saved locally & available for export anytime</p>
              </div>
              <div className="flex items-start gap-3">
                <FiHeart className="mt-0.5 text-rose-400 shrink-0" size={16} />
                <p className="text-sm text-blue-200/60">Powered by Groq LLM for instant, intelligent planning</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-blue-200/40">© 2026 TripCraft AI. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-blue-200/40">
            <span className="cursor-pointer transition hover:text-white">Privacy Policy</span>
            <span className="cursor-pointer transition hover:text-white">Terms of Service</span>
            <span className="cursor-pointer transition hover:text-white">Cookie Preferences</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
