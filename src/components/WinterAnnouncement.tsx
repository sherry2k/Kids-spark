import { motion } from 'framer-motion';
import { PLAY_URL } from './siteShared';
import { showWinter } from '../lib/winter';

const winterFeatures: { icon: string; text: string }[] = [
  { icon: '☃️', text: 'A snowy winter look on every screen' },
  { icon: '🧣', text: 'Spark in his cosy beanie and scarf' },
  { icon: '🎨', text: '6 new winter colouring pictures' },
  { icon: '📚', text: 'A new Winter topic in Learn' },
];

const newGames: { icon: string; text: string; where: string }[] = [
  { icon: '🕐', text: 'What time is it?', where: 'Math' },
  { icon: '📏', text: 'Number Order', where: 'Math' },
  { icon: '🎵', text: 'Rhyme Time', where: 'Sounds' },
  { icon: '❓', text: 'Winter quiz questions', where: 'Quiz' },
];

/** The "Winter is here at KidSpark!" card. Used on the homepage and on /games. Hidden when showWinter() is false. */
export default function WinterAnnouncement() {
  if (!showWinter()) return null;
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-4 pb-4 md:pb-8" aria-labelledby="winter-title">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-500 text-white p-6 md:p-10 shadow-2xl"
      >
        {['top-4 left-6 text-3xl', 'top-10 left-1/3 text-2xl', 'bottom-6 left-10 text-2xl', 'top-6 right-1/3 text-3xl', 'bottom-10 right-1/2 text-xl'].map((pos, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className={`absolute ${pos} opacity-70 pointer-events-none`}
            animate={{ y: [0, 12, 0], rotate: [0, 20, 0] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            ❄️
          </motion.span>
        ))}

        <div className="relative grid md:grid-cols-[1fr_auto] items-center gap-6 md:gap-10">
          <div className="text-center md:text-left">
            <span className="inline-block bg-white text-blue-600 text-xs md:text-sm font-extrabold px-3 py-1 rounded-full shadow-md mb-3">
              ✨ NEW · Winter update &amp; new games
            </span>
            <h2 id="winter-title" className="text-3xl md:text-5xl font-extrabold mb-3">Winter is here at KidSpark! ❄️</h2>
            <p className="text-lg md:text-xl text-white/90 mb-5 max-w-xl mx-auto md:mx-0">
              KidSpark now has a cosy winter look and new games to play. Update the app on Google Play to see them.
            </p>

            <ul className="grid sm:grid-cols-2 gap-2 mb-6 max-w-xl mx-auto md:mx-0 text-left">
              {winterFeatures.map((f) => (
                <li key={f.text} className="flex items-center gap-2 bg-white/15 rounded-2xl px-3 py-2 font-semibold">
                  <span className="text-2xl" aria-hidden="true">{f.icon}</span>
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>

            <div className="mb-6 max-w-xl mx-auto md:mx-0">
              <p className="font-extrabold text-lg mb-2">Also new: more games to play 🎮</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2">
                {newGames.map((g) => (
                  <span key={g.text} className="inline-flex items-center gap-1.5 bg-white text-blue-700 rounded-full px-3 py-1.5 font-bold text-sm shadow-md">
                    <span aria-hidden="true">{g.icon}</span>
                    {g.text}
                    <span className="text-xs font-semibold text-blue-400">· {g.where}</span>
                  </span>
                ))}
              </div>
            </div>

            <motion.a
              href={PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
            >
              Get the update
            </motion.a>
          </div>

          <motion.img
            src="/spark/spark-winter.webp"
            alt="Spark the star in a pink beanie and striped scarf, waving"
            width={640}
            height={611}
            loading="lazy"
            decoding="async"
            className="w-44 sm:w-52 md:w-64 lg:w-72 mx-auto drop-shadow-2xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
