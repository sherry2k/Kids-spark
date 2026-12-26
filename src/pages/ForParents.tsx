import { motion } from 'framer-motion';
import usePageMeta from '../lib/usePageMeta';
import { PageShell, PlayButton, CtaBand } from '../components/siteShared';

const trust = [
  { icon: '💸', text: 'Free to play' },
  { icon: '🚫', text: 'No ads' },
  { icon: '🔒', text: 'No data collection' },
  { icon: '✅', text: 'Privacy-first' },
];

const learns = [
  { icon: '🔤', color: 'from-purple-400 to-violet-500', title: 'Reading & Phonics', text: 'Letter sounds, blends like ch, sh and th, spelling short and long words, and building simple sentences.' },
  { icon: '🔢', color: 'from-blue-400 to-cyan-500', title: 'Early Math', text: 'Counting, adding and taking away, number bonds, skip counting, telling the time and counting coins.' },
  { icon: '🧠', color: 'from-green-400 to-emerald-500', title: 'Thinking Skills', text: 'Memory, patterns, puzzles, sorting and Picture Sudoku, to train focus and logical thinking.' },
  { icon: '🎨', color: 'from-pink-400 to-rose-500', title: 'Creativity', text: 'Colouring, drawing, stickers and music, so kids can express themselves, not only answer questions.' },
];

const steps = [
  { n: '1', title: 'Install from Google Play', text: 'KidSpark is free to download on Android.' },
  { n: '2', title: 'Pick an age', text: 'Games start easier for younger kids and get harder for older ones.' },
  { n: '3', title: 'Play a little every day', text: 'Short rounds, stars and a daily streak with Spark make it easy to build a habit.' },
];

const faqs = [
  { q: 'Is KidSpark really free?', a: 'Yes. KidSpark is free to download and play, and there are no ads.' },
  { q: 'What age is it for?', a: 'KidSpark is made for ages 6–8. Games adjust their difficulty to the age you choose, so younger children start easier.' },
  { q: 'Does KidSpark collect my child’s data?', a: 'No. We do not collect personal data. You can read the details in our Privacy Policy.' },
  { q: 'Which devices does it work on?', a: 'KidSpark is available for Android on Google Play, and there is also a web version you can open in a browser.' },
  { q: 'How long should my child play?', a: 'Short sessions work best. Most rounds take just a few minutes, which makes it easy to fit in a daily 10–15 minute learning habit.' },
];

export default function ForParents() {
  usePageMeta('KidSpark for Parents – Free, Ad-Free Learning Games for Ages 6–8', "KidSpark is a free kids learning app with no ads and no data collection. See what children learn, how it works and answers to parents' questions.", '/for-parents');
  return (
    <PageShell active="/for-parents">
      <section className="relative z-10 max-w-4xl mx-auto px-4 pt-12 pb-8 md:pt-16 text-center">
        <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md mb-5">
          <span className="text-xl">👨‍👩‍👧</span>
          <span className="text-sm font-semibold text-gray-700">A calm place to learn</span>
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-5">
          <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">Safe, Free Learning</span>
          <br />
          <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-green-500 bg-clip-text text-transparent">Your Child Will Love</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          KidSpark turns early reading, math and thinking skills into short, colourful games for ages 6–8, with no ads and no data collection.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {trust.map((b) => (
            <span key={b.text} className="bg-white border-2 border-purple-200 px-4 py-2 rounded-full font-bold text-gray-700 shadow-sm">{b.icon} {b.text}</span>
          ))}
        </div>
        <PlayButton />
      </section>

      {/* What children learn */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-8">
          <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">What Your Child Learns</span>
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {learns.map((l, i) => (
            <motion.div key={l.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-white rounded-3xl p-6 shadow-xl">
              <div className={`w-16 h-16 bg-gradient-to-br ${l.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}><span className="text-3xl">{l.icon}</span></div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{l.title}</h3>
              <p className="text-gray-600">{l.text}</p>
            </motion.div>
          ))}
        </div>
        <p className="text-center mt-6"><a href="/games" className="font-bold text-pink-500 hover:text-pink-600">See every game →</a></p>
      </section>

      {/* How it works */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 py-10">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-8">
          <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">How It Works</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.n} className="bg-white rounded-3xl p-6 shadow-xl text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white text-2xl font-extrabold flex items-center justify-center border-4 border-white shadow-lg">{s.n}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{s.title}</h3>
              <p className="text-gray-600">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Safe by design */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 py-10">
        <div className="bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-500 text-white rounded-3xl shadow-2xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-5 text-center">Safe by Design 🔒</h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {['No ads or pop-ups', 'No in-app purchases', 'No chat or social features', 'No personal data collected', 'Kid-friendly pictures and words', 'Friendly feedback, never harsh when a child gets it wrong'].map((t) => (
              <li key={t} className="flex items-center gap-3 bg-white/15 rounded-2xl px-4 py-3 font-semibold"><span aria-hidden="true">✔️</span>{t}</li>
            ))}
          </ul>
          <p className="text-center mt-5 text-white/90">Read the full details in our <a href="/privacy-policy" className="underline font-bold">Privacy Policy</a>.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 max-w-3xl mx-auto px-4 py-10">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-8">
          <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Questions Parents Ask</span>
        </h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group bg-white rounded-2xl shadow-lg px-5 py-4">
              <summary className="cursor-pointer list-none font-bold text-gray-800 flex items-center justify-between gap-3">
                {f.q}<span className="text-purple-500 text-2xl leading-none group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-gray-600 mt-3">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand title="Give Learning a Spark ✨" text="Free on Google Play. Short, happy learning sessions your child will ask for." />
    </PageShell>
  );
}
