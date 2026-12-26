import { motion } from 'framer-motion';
import usePageMeta from '../lib/usePageMeta';
import { PageShell, PlayButton, CtaBand } from '../components/siteShared';
import SparkMascot from '../components/SparkMascot';
import { showWinter } from '../lib/winter';

const jobs = [
  { icon: '👋', title: 'Says hello', text: 'Spark waves from the Home screen. Tap him and he says hi, dances or takes a little nap.' },
  { icon: '🎉', title: 'Cheers you on', text: 'Get a round right and Spark celebrates with you. Three stars means a big happy jump!' },
  { icon: '💛', title: 'Is kind when it’s tricky', text: 'Missed one? Spark says “that’s okay!” and gives a gentle hint, so kids keep trying.' },
  { icon: '🎮', title: 'Introduces each game', text: 'Spark tells kids what to do in every game, so they can start playing right away.' },
];

const moves = ['Wave', 'Dance', 'Spin', 'Jump', 'Peek', 'Think', 'Surprised', 'Sleepy'];

export default function MeetSpark() {
  usePageMeta('Meet Spark – The Star Friend in the KidSpark Learning App', 'Meet Spark, the little star who cheers kids on in KidSpark, the free learning games app for ages 6–8.', '/spark');
  return (
    <PageShell active="/spark">
      <section className="relative z-10 max-w-6xl mx-auto px-4 pt-10 pb-8 md:pt-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left order-2 md:order-1">
            <span className="inline-block bg-white text-purple-600 font-extrabold text-sm px-4 py-1.5 rounded-full shadow-md border-2 border-purple-100 mb-4">⭐ Your learning buddy</span>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-5">
              <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">Hi, I’m Spark!</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-3 max-w-xl mx-auto md:mx-0">
              I’m the little star who lives inside KidSpark. I wave hello, cheer for every right answer and help whenever something is tricky.
            </p>
            <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto md:mx-0">Come and learn, create and imagine with me!</p>
            <PlayButton />
          </div>
          <div className="relative flex flex-col items-center order-1 md:order-2">
            <div className="absolute inset-0 m-auto w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-yellow-200 via-pink-200 to-purple-200 blur-2xl opacity-80" aria-hidden="true" />
            <SparkMascot className="relative w-52 sm:w-64 md:w-80 drop-shadow-2xl" />
            <span className="relative -mt-2 bg-white text-purple-600 font-extrabold px-4 py-1.5 rounded-full shadow-md border-2 border-purple-100">Hi, I'm Spark! ⭐</span>
          </div>
        </div>
      </section>

      {/* What Spark does */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-8">
          <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">What Spark Does</span>
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {jobs.map((j, i) => (
            <motion.div key={j.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-white rounded-3xl p-6 shadow-xl flex gap-4 items-start">
              <div className="w-14 h-14 shrink-0 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-2xl flex items-center justify-center text-3xl shadow-lg">{j.icon}</div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-1">{j.title}</h3>
                <p className="text-gray-600">{j.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Moves */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 py-6">
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-2">Spark has moves! 💃</h2>
          <p className="text-gray-600 mb-5">Tap Spark on the Home screen to see what he does next.</p>
          <div className="flex flex-wrap justify-center gap-2">
            {moves.map((m) => (
              <span key={m} className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 text-gray-700 font-bold px-4 py-1.5 rounded-full">{m}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Winter Spark */}
      {showWinter() && (
      <section className="relative z-10 max-w-4xl mx-auto px-4 py-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-500 text-white p-6 md:p-10 shadow-2xl grid sm:grid-cols-[1fr_auto] items-center gap-6">
          <div className="text-center sm:text-left">
            <span className="inline-block bg-white text-blue-600 text-xs font-extrabold px-3 py-1 rounded-full shadow-md mb-3">❄️ Winter look</span>
            <h2 className="text-2xl md:text-3xl font-extrabold mb-2">Spark dresses for the season</h2>
            <p className="text-white/90">In winter Spark wears a cosy pink beanie and a striped scarf, and the whole app turns snowy.</p>
          </div>
          <img src="/spark/spark-winter.webp" alt="Spark the star in a pink beanie and striped scarf" width={640} height={611} loading="lazy" className="w-40 sm:w-48 mx-auto drop-shadow-2xl" />
        </div>
      </section>
      )}

      <CtaBand title="Come Play With Spark!" text="Download KidSpark free on Google Play and say hi." />
    </PageShell>
  );
}
