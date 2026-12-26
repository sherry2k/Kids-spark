import { motion } from 'framer-motion';
import usePageMeta from '../lib/usePageMeta';
import { PageShell, PlayButton, CtaBand } from '../components/siteShared';
import SparkMascot from '../components/SparkMascot';
import WinterAnnouncement from '../components/WinterAnnouncement';
import { showWinter } from '../lib/winter';

const groups: { icon: string; color: string; title: string; desc: string; games: string[]; img: string; alt: string }[] = [
  {
    icon: '🔤', color: 'from-purple-400 to-violet-500', title: 'Reading & Phonics',
    desc: 'Kids hear a sound, look at the picture and pick the right letters. Short rounds build confidence, one word at a time.',
    games: ['Sounds: ch, sh, th, oa, ee, oo, oi, ar, ur', 'Rhyme Time', 'First Sound', 'Build the Word', 'Missing Letter', 'Trace the Letter', 'Sentence Builder'],
    img: '/screens/sounds.webp', alt: 'KidSpark Sounds phonics games',
  },
  {
    icon: '🔢', color: 'from-blue-400 to-cyan-500', title: 'Math',
    desc: 'From counting to reading the clock. Every game starts easy and grows with your child.',
    games: ['Count It', 'Add & Take Away', 'Number Line', 'Skip Counting', 'Missing Numbers', 'Number Bonds', 'Number Order', 'What Time Is It?', 'Count the Coins', 'More or Fewer'],
    img: '/screens/math.webp', alt: 'KidSpark Math games menu',
  },
  {
    icon: '🧠', color: 'from-green-400 to-emerald-500', title: 'Brain Games',
    desc: 'Memory, puzzles and sorting games that train attention, logic and patience, without any pressure.',
    games: ['Memory Match', "What's Missing?", 'Odd One Out', 'Colour Memory', 'Jigsaw', 'Shadow Match', 'Pattern Fun', 'Picture Sudoku', 'Sort It Out', 'Sink or Float'],
    img: '/screens/memory.webp', alt: 'KidSpark Memory and Puzzle games',
  },
  {
    icon: '🌍', color: 'from-orange-400 to-pink-500', title: 'Learn & Explore',
    desc: 'Pictures, words and quick quizzes about the world around us, plus little adventures in cooking, gardening and building.',
    games: ['Days & Months', 'Seasons', 'Feelings & Weather', 'Space', 'Where Animals Live', 'Quiz', 'Skills: cooking, garden, art, builder'],
    img: '/screens/learn.webp', alt: 'KidSpark Learn topics',
  },
  {
    icon: '🎨', color: 'from-pink-400 to-rose-500', title: 'Create & Music',
    desc: 'Space to be creative: colour in pictures, draw with stickers and shapes, or play a tune on the colourful xylophone.',
    games: ['Coloring Book', 'Creative Studio', 'Colour Xylophone', 'Play a Song', 'Echo the Tune'],
    img: '/screens/coloring.webp', alt: 'KidSpark Coloring Book and Creative Studio',
  },
];

/** extra chips shown only while the winter theme is on */
const winterExtras: Record<string, string[]> = {
  'Learn & Explore': ['❄️ Winter topic'],
  'Create & Music': ['❄️ 6 winter colouring pictures'],
  'Math': [],
};

export default function Games() {
  usePageMeta('KidSpark Games – Free Phonics, Math & Puzzle Games for Kids 6–8', 'Every game inside KidSpark: phonics, early math, memory, puzzles, colouring and music. Free learning games for kids aged 6–8. No ads.', '/games');
  return (
    <PageShell active="/games">
      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 pt-12 pb-6 md:pt-16 text-center">
        <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md mb-5">
          <span className="text-xl">🎮</span>
          <span className="text-sm font-semibold text-gray-700">40+ games and activities</span>
          <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">FREE</span>
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-5">
          <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">Every Game Inside</span>
          <br />
          <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-green-500 bg-clip-text text-transparent">KidSpark</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-3">
          Free learning games for kids aged 6–8: phonics, early math, puzzles, colouring and more. No ads, ever.
        </p>
        <p className="text-sm font-bold text-purple-500 mb-8">Made for ages 6–8 · Played on Android</p>
        <PlayButton />
        {/* quick jump chips */}
        <div className="flex flex-wrap justify-center gap-2 mt-8">
          {groups.map((g) => (
            <a key={g.title} href={`#${g.title.replace(/\W+/g, '-').toLowerCase()}`} className="bg-white text-gray-600 hover:text-purple-600 shadow-md px-4 py-2 rounded-full font-bold text-sm">
              <span className="mr-1">{g.icon}</span>{g.title}
            </a>
          ))}
        </div>
      </section>

      {/* Winter section: same switch as the homepage (src/lib/winter.ts) */}
      <WinterAnnouncement />

      {/* Game groups */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 py-8 space-y-10 md:space-y-14">
        {groups.map((g, i) => (
          <motion.article
            key={g.title}
            id={g.title.replace(/\W+/g, '-').toLowerCase()}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-xl p-6 md:p-10 grid md:grid-cols-2 gap-8 items-center scroll-mt-28"
          >
            <div className={i % 2 === 1 ? 'md:order-2' : ''}>
              <div className={`w-16 h-16 bg-gradient-to-br ${g.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
                <span className="text-3xl">{g.icon}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-3">{g.title}</h2>
              <p className="text-gray-600 mb-5">{g.desc}</p>
              <ul className="flex flex-wrap gap-2">
                {[...g.games, ...(showWinter() ? winterExtras[g.title] ?? [] : [])].map((x) => (
                  <li key={x} className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-100 text-gray-700 font-bold text-sm px-3 py-1.5 rounded-full">{x}</li>
                ))}
              </ul>
            </div>
            <div className={`flex justify-center ${i % 2 === 1 ? 'md:order-1' : ''}`}>
              <div className="w-52 sm:w-60 rounded-[2rem] border-[6px] border-gray-900 bg-gray-900 shadow-2xl overflow-hidden -rotate-2">
                <img src={g.img} alt={g.alt} width={450} height={800} loading="lazy" decoding="async" className="w-full h-auto block" />
              </div>
            </div>
          </motion.article>
        ))}
      </section>

      {/* Spark note */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 py-6">
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 flex flex-col sm:flex-row items-center gap-5">
          <SparkMascot className="w-28 shrink-0" />
          <p className="text-gray-600 text-center sm:text-left">
            <span className="block text-xl font-extrabold text-purple-600 mb-1">Spark cheers kids on!</span>
            Every game ends with stars and a friendly word from Spark. Wrong answer? Spark says "that's okay" and offers a hint, so learning always feels good.
            <a href="/spark" className="font-bold text-pink-500 hover:text-pink-600"> Meet Spark →</a>
          </p>
        </div>
      </section>

      <CtaBand title="Ready to Play?" text="Download KidSpark free from Google Play. No ads, just fun learning." />
    </PageShell>
  );
}
