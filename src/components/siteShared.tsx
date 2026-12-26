import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import SparkMascot from './SparkMascot';

export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.kid_spark.app';

/** Official "GET IT ON Google Play" badge (file: public/google-play-badge.png). Use the badge artwork unchanged. */
export function PlayButton({ className = '', height = 64 }: { className?: string; height?: number }) {
  return (
    <motion.a
      href={PLAY_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get KidSpark on Google Play"
      whileHover={{ scale: 1.05, y: -3 }}
      whileTap={{ scale: 0.95 }}
      className={`inline-block rounded-xl shadow-xl hover:shadow-2xl transition-shadow ${className}`}
    >
      <img src="/google-play-badge.png" alt="Get it on Google Play" height={height} style={{ height, width: 'auto' }} className="block" />
    </motion.a>
  );
}

const NAV = [
  { href: '/games', label: 'Games' },
  { href: '/for-parents', label: 'For Parents' },
  { href: '/spark', label: 'Meet Spark' },
];

export function SiteHeader({ active }: { active?: string }) {
  return (
    <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <a href="/" aria-label="KidSpark home" className="flex items-center gap-2">
          <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-500 rounded-xl flex items-center justify-center shadow-lg overflow-hidden">
            <img src="/icon.png" alt="KidSpark" className="w-10 h-10 rounded-lg" />
          </div>
          <span className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">KidSpark</span>
        </a>
        <nav className="flex items-center gap-5">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`hidden md:block font-bold transition-colors hover:text-purple-600 ${active === n.href ? 'text-purple-600' : 'text-gray-600'}`}
            >
              {n.label}
            </a>
          ))}
          <PlayButton height={44} />
        </nav>
      </div>
      {/* phones: page links in a small row under the header */}
      <div className="md:hidden flex justify-center gap-2 px-3 pb-3">
        {NAV.map((n) => (
          <a
            key={n.href}
            href={n.href}
            className={`px-3.5 py-1.5 rounded-full text-sm font-bold ${active === n.href ? 'bg-purple-500 text-white shadow' : 'bg-white text-gray-600 shadow-sm'}`}
          >
            {n.label}
          </a>
        ))}
      </div>
    </header>
  );
}

/** Closing call-to-action band, same look as the homepage "Ready to Start Learning?" card */
export function CtaBand({ title, text }: { title: string; text: string }) {
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-4 py-12 md:py-16">
      <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl p-8 md:p-12 text-white text-center shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
        <SparkMascot className="w-28 mx-auto mb-2 md:hidden" />
        <div className="hidden md:block absolute right-6 lg:right-12 -bottom-6 pointer-events-none">
          <SparkMascot className="w-40 lg:w-52" />
        </div>
        <h2 className="relative text-2xl md:text-4xl font-extrabold mb-3">{title}</h2>
        <p className="relative text-lg text-white/90 mb-7 max-w-xl mx-auto">{text}</p>
        <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3">
          <PlayButton />
          <a href="https://kidspark-bay.vercel.app" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white text-purple-600 px-6 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all">
            🌐 Try the Web Version
          </a>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative z-10 bg-white/80 backdrop-blur-sm border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <a href="/" aria-label="KidSpark home" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-500 rounded-xl flex items-center justify-center shadow-lg overflow-hidden">
              <img src="/icon.png" alt="KidSpark" className="w-8 h-8 rounded-lg" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">KidSpark</span>
          </a>

          <div className="flex flex-wrap items-center justify-center gap-x-4 lg:gap-x-5 gap-y-2 text-gray-600 text-[15px]">
            <a href="/games" className="hover:text-purple-600 transition-colors font-medium">Games</a>
            <a href="/for-parents" className="hover:text-purple-600 transition-colors font-medium">For Parents</a>
            <a href="/spark" className="hover:text-purple-600 transition-colors font-medium">Meet Spark</a>
            <a href="/privacy-policy" className="hover:text-purple-600 transition-colors font-medium">Privacy Policy</a>
            <a href="mailto:support@kid-spark.app" className="hover:text-purple-600 transition-colors font-medium">Contact Us</a>
            <a href="https://kidspark-bay.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-purple-600 transition-colors font-medium">Open App</a>
          </div>

          {/* Social links (website only) */}
          <div className="flex items-center gap-3">
            <a href="https://www.instagram.com/kidspark_app/" target="_blank" rel="noopener noreferrer" aria-label="KidSpark on Instagram" className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="https://www.facebook.com/profile.php?id=61595546369753" target="_blank" rel="noopener noreferrer" aria-label="KidSpark on Facebook" className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
              </svg>
            </a>
            <a href="https://www.tiktok.com/@kidspark.app" target="_blank" rel="noopener noreferrer" aria-label="KidSpark on TikTok" className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
              </svg>
            </a>
          </div>

          <p className="text-gray-500 text-sm text-center md:text-left">
            <span className="block font-bold text-gray-600">Learn • Create • Imagine</span>
            <span className="block">KidSpark (Kid Spark) – free learning games for kids</span>
            © {new Date().getFullYear()} Tectonic. Made with ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Page frame: same gradient background and floating emoji as the homepage */
export function PageShell({ active, children }: { active?: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }} className="absolute top-24 left-6 text-5xl opacity-70">🌟</motion.div>
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2.6, repeat: Infinity, delay: 0.6 }} className="absolute bottom-24 right-8 text-5xl opacity-70">📚</motion.div>
      </div>
      <SiteHeader active={active} />
      {children}
      <SiteFooter />
    </div>
  );
}
