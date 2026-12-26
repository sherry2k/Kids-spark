import SparkMascot from '../components/SparkMascot';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SiteHeader, SiteFooter, PlayButton } from '../components/siteShared';
import WinterAnnouncement from '../components/WinterAnnouncement';
import usePageMeta from '../lib/usePageMeta';

type Category = 'all' | 'reading' | 'math' | 'brain' | 'explore' | 'creative';

const categories: { id: Category; label: string; icon: string }[] = [
  { id: 'all', label: 'All', icon: '✨' },
  { id: 'reading', label: 'Reading & Phonics', icon: '🔤' },
  { id: 'math', label: 'Math', icon: '🔢' },
  { id: 'brain', label: 'Brain Games', icon: '🧠' },
  { id: 'explore', label: 'Learn & Explore', icon: '🌍' },
  { id: 'creative', label: 'Creative', icon: '🎨' },
];

const screens: { src: string; title: string; desc: string; category: Exclude<Category, 'all'>; alt: string }[] = [
  { src: '/screens/home.webp', title: 'All Games in One Place', desc: 'Daily challenges, streaks and stars to keep kids coming back.', category: 'explore', alt: 'KidSpark home screen with Learn, Quiz, Sounds, Math, Words and Memory games' },
  { src: '/screens/learn.webp', title: 'Learn', desc: 'Days, months, seasons, feelings, weather and more.', category: 'explore', alt: 'KidSpark Learn topics: days, months, seasons, opposites, feelings and weather' },
  { src: '/screens/sounds.webp', title: 'Sounds', desc: 'Find the missing letters: ch, sh, th and oa.', category: 'reading', alt: 'KidSpark Sounds phonics games for ch, sh, th and oa words' },
  { src: '/screens/sh-words.webp', title: 'Phonics Practice', desc: 'Look, listen and pick the right letters.', category: 'reading', alt: 'KidSpark phonics game: pick sh to complete the word shark' },
  { src: '/screens/words.webp', title: 'Build the Word', desc: 'Spell words letter by letter with picture hints.', category: 'reading', alt: 'KidSpark Words game: build the word lion from letter tiles' },
  { src: '/screens/math.webp', title: 'Math Games', desc: 'Counting, adding, number lines and skip counting.', category: 'math', alt: 'KidSpark Math games menu with Count It, Add and Take Away, Number Line and Skip Counting' },
  { src: '/screens/number-bonds.webp', title: 'Number Bonds', desc: 'Find the pairs that make 5 and 10.', category: 'math', alt: 'KidSpark Number Bonds game: what makes 5' },
  { src: '/screens/missing-numbers.webp', title: 'Missing Numbers', desc: 'Fill in number charts from 1 to 50.', category: 'math', alt: 'KidSpark Missing Numbers chart from 1 to 20' },
  { src: '/screens/memory.webp', title: 'Memory Games', desc: 'Find the pairs, follow the cup, copy the colours.', category: 'brain', alt: 'KidSpark Memory games: Memory Match, What\'s Missing, Where Did It Go, Colour Memory, Odd One Out and Quick Tap' },
  { src: '/screens/puzzle.webp', title: 'Puzzles', desc: 'Jigsaws, shadow match, patterns and size sorting.', category: 'brain', alt: 'KidSpark Puzzle games: Jigsaw, Shadow Match, Pattern Fun and Size Sort' },
  { src: '/screens/match.webp', title: 'Match & Sort', desc: 'Day or night, big or small, hot or cold and more.', category: 'brain', alt: 'KidSpark Match sorting games menu' },
  { src: '/screens/hot-or-cold.webp', title: 'Drag & Sort', desc: 'Drag each picture into the right box.', category: 'brain', alt: 'KidSpark Hot or Cold game: drag the volcano into the hot box' },
  { src: '/screens/skills.webp', title: 'Skills', desc: 'Cooking, gardening, building and art adventures.', category: 'explore', alt: 'KidSpark Skills adventures: cooking, beauty, art, garden and builder workshop' },
  { src: '/screens/coloring.webp', title: 'Coloring Book', desc: 'Dozens of pictures to colour in.', category: 'creative', alt: 'KidSpark Coloring Book with pictures to colour' },
  { src: '/screens/creative-studio.webp', title: 'Creative Studio', desc: 'Draw, fill, add stickers and shapes.', category: 'creative', alt: 'KidSpark Creative Studio drawing canvas with stickers and colours' },
];

export default function Home() {
  usePageMeta(
    'KidSpark – Learn, Create, Imagine | Educational Games for Kids',
    'Free learning games for kids aged 6–8: phonics, math, puzzles and colouring. No ads, no data collection. Get KidSpark on Google Play.',
    '/'
  );

  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const visibleScreens = activeCategory === 'all'
    ? screens
    : screens.filter((s) => s.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50" style={{ fontFamily: 'Nunito, sans-serif' }}>

      {/* Floating Decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 text-6xl"
        >🌟</motion.div>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute top-40 right-20 text-5xl"
        >🎨</motion.div>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-40 left-20 text-5xl"
        >🎮</motion.div>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          className="absolute bottom-20 right-10 text-6xl"
        >📚</motion.div>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-1/3 left-1/4 text-4xl"
        >✨</motion.div>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          className="absolute top-1/2 right-1/4 text-4xl"
        >💫</motion.div>
      </div>

      {/* Header: logo, page links and the Google Play badge (shared with the other pages) */}
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col items-center mb-5 md:mb-0 md:absolute md:top-8 md:right-4 lg:top-10 lg:right-0 pointer-events-none">
          <SparkMascot className="w-28 sm:w-32 md:w-40 lg:w-56" />
          <span className="-mt-1 bg-white text-purple-600 font-extrabold text-sm md:text-base px-4 py-1.5 rounded-full shadow-md border-2 border-purple-100">
            Hi, I'm Spark! ⭐
          </span>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md mb-6"
          >
            <span className="text-xl">🎓</span>
            <span className="text-sm font-semibold text-gray-700">Educational App for Kids</span>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">FREE</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-7"
          >
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
              Learning Made
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-green-500 bg-clip-text text-transparent">
              Fun & Exciting!
            </span>
          </motion.h1>

          {/* Tagline: Learn • Create • Imagine */}
          <div
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8"
            aria-label="Learn, Create, Imagine"
          >
            {[
              { word: 'Learn', icon: '📚', color: 'from-blue-500 to-cyan-500', shadow: '#0369A1' },
              { word: 'Create', icon: '🎨', color: 'from-orange-400 to-pink-500', shadow: '#BE185D' },
              { word: 'Imagine', icon: '✨', color: 'from-purple-500 to-violet-600', shadow: '#5B21B6' },
            ].map((t, i) => (
              <div key={t.word} className="flex items-center gap-2 sm:gap-3">
                {i > 0 && <span className="text-2xl font-black text-gray-300" aria-hidden="true">•</span>}
                <motion.span
                  initial={{ opacity: 0, scale: 0.6, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 0.45 + i * 0.15, type: 'spring', stiffness: 260, damping: 16 }}
                  whileHover={{ y: -4, rotate: i === 1 ? 0 : i === 0 ? -3 : 3 }}
                  className={`inline-flex items-center gap-1.5 bg-gradient-to-r ${t.color} text-white text-lg md:text-2xl font-extrabold px-4 md:px-5 py-2 rounded-full border-4 border-white`}
                  style={{ boxShadow: `0 5px 0 ${t.shadow}, 0 8px 18px rgba(0,0,0,0.12)` }}
                >
                  <span aria-hidden="true">{t.icon}</span>
                  {t.word}
                </motion.span>
              </div>
            ))}
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-3"
          >
            Free learning games for early school kids.
            KidSpark helps children learn ABCs, phonics, numbers and early math
            through play, with colorful games, puzzles and creative activities.
          </motion.p>
          <p className="text-sm font-bold text-purple-500 mb-10">Made for ages 6–8</p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <PlayButton />

            <motion.a
              href="https://kidspark-bay.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all"
            >
              <span className="text-3xl">🌐</span>
              <div className="text-left">
                <div className="text-xs text-purple-100">PLAY NOW</div>
                <div className="text-lg font-bold">Web Version</div>
              </div>
            </motion.a>
          </motion.div>
        </motion.div>
      </section>

      {/* What's new: winter announcement. One switch for the whole site: WINTER_ON in src/lib/winter.ts */}
      <WinterAnnouncement />

      {/* Screenshots Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 py-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold text-center mb-3"
        >
          <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            See Inside KidSpark
          </span>
          <span className="text-3xl ml-2">📱</span>
        </motion.h2>
        <p className="text-center text-gray-600 mb-8">
          Real screens from the app. Pick a category to explore.
        </p>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              aria-pressed={activeCategory === cat.id}
              className={`px-4 py-2 rounded-full font-bold text-sm transition-all ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-600 shadow-md hover:text-purple-600'
              }`}
            >
              <span className="mr-1">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Phone screenshots: swipe row on mobile, grid on larger screens */}
        <div className="flex sm:grid sm:grid-cols-3 lg:grid-cols-4 gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
          <AnimatePresence mode="popLayout">
            {visibleScreens.map((screen) => (
              <motion.figure
                key={screen.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -8 }}
                className="snap-center shrink-0 w-56 sm:w-auto text-center"
              >
                <div className="rounded-[2rem] border-[6px] border-gray-900 bg-gray-900 shadow-2xl overflow-hidden">
                  <img
                    src={screen.src}
                    alt={screen.alt}
                    width={450}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto block"
                  />
                </div>
                <figcaption className="mt-4">
                  <h3 className="text-lg font-bold text-gray-800">{screen.title}</h3>
                  <p className="text-sm text-gray-600">{screen.desc}</p>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </div>

        <p className="text-center mt-8">
          <a href="/games" className="inline-flex items-center gap-2 bg-white text-purple-600 hover:text-pink-500 font-bold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all">
            See every game →
          </a>
        </p>
      </section>

      {/* Features Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 py-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold text-center mb-12"
        >
          <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Why Kids Love KidSpark
          </span>
          <span className="text-3xl ml-2">💖</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: '🎮', color: 'from-yellow-400 to-orange-500', title: 'Fun Learning Games', desc: 'Interactive games that make learning feel like playtime!' },
            { icon: '🧠', color: 'from-green-400 to-emerald-500', title: 'Brain Boosters', desc: 'Puzzles and challenges that develop critical thinking skills.' },
            { icon: '🎨', color: 'from-blue-400 to-cyan-500', title: 'Creative Activities', desc: 'Art and creativity exercises to spark imagination.' },
            { icon: '📚', color: 'from-purple-400 to-violet-500', title: 'ABC & 123', desc: 'Learn letters, numbers, and basic math in a fun way!' },
            { icon: '🔒', color: 'from-pink-400 to-rose-500', title: '100% Safe', desc: 'No ads, no data collection, safe for children.' },
            { icon: '📱', color: 'from-cyan-400 to-blue-500', title: 'Works Offline', desc: 'Play anytime, anywhere - no internet needed!' },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all"
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}
              >
                <span className="text-3xl">{feature.icon}</span>
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl p-8 md:p-12 text-white text-center shadow-2xl overflow-hidden relative"
        >
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>

          {/* Spark: on phones, in place of the 🎉 */}
          <SparkMascot className="w-28 mx-auto mb-2 md:hidden" />

          {/* 🎉 only on larger screens */}
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="hidden md:block text-6xl mb-4"
          >
            🎉
          </motion.div>

          {/* Spark peeking up from the bottom-right corner on larger screens */}
          <div className="hidden md:block absolute right-6 lg:right-12 -bottom-6 pointer-events-none">
            <SparkMascot className="w-40 lg:w-52" />
          </div>
          <h2 className="text-2xl md:text-4xl font-extrabold mb-4">
            Ready to Start Learning?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-xl mx-auto">
            Give your child a fun way to learn with KidSpark!
          </p>
          <motion.a
            href="https://kidspark-bay.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
          >
            <span>Play Now</span>
            <span className="text-xl">→</span>
          </motion.a>
        </motion.div>
      </section>

      {/* Trust Section */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 md:p-12 text-center shadow-xl"
        >
          <h2 className="text-2xl md:text-3xl font-extrabold mb-6 text-gray-800">
            Trusted by Parents Everywhere 👨‍👩‍👧‍👦
          </h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            KidSpark is designed with your child's safety and education in mind.
            We take privacy seriously.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { icon: '✅', text: 'Privacy-First' },
              { icon: '🔒', text: 'No Data Collection' },
              { icon: '🚫', text: 'No Ads' },
              { icon: '👶', text: 'Kid-Friendly' },
            ].map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 px-4 py-2 rounded-full"
              >
                <span className="font-bold text-gray-700">{badge.icon} {badge.text}</span>
              </motion.div>
            ))}
          </div>
          <p className="mt-8">
            <a href="/for-parents" className="font-bold text-pink-500 hover:text-pink-600">Read more for parents →</a>
          </p>
        </motion.div>
      </section>

      {/* Footer (shared with the other pages) */}
      <SiteFooter />
    </div>
  );
}
