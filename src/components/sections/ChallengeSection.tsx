import { motion } from 'motion/react';
import {
  ClipboardList,
  EyeOff,
  HelpCircle,
  Lightbulb,
  MessageSquareOff,
} from 'lucide-react';

const challenges = [
  {
    title: 'Limited journey visibility',
    description:
      'Parents often have no structured way to know whether a bus has departed, reached school, or is on the way home.',
    icon: EyeOff,
  },
  {
    title: 'Communication gaps',
    description:
      'Updates depend on phone calls and messages, which are easy to miss and difficult to keep consistent across families.',
    icon: MessageSquareOff,
  },
  {
    title: 'Uncertainty at the kerb',
    description:
      'Boarding and drop-off happen quickly, and without a record it is hard to confirm who travelled and when.',
    icon: HelpCircle,
  },
  {
    title: 'Manual coordination',
    description:
      'Student lists, routes and confirmations are handled on paper, which is slow to update and easy to lose.',
    icon: ClipboardList,
  },
];

export function ChallengeSection() {
  return (
    <section
      id="the-challenge"
      className="relative bg-[#FCF8EE] bg-[linear-gradient(to_right,rgba(15,41,66,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,41,66,0.03)_1px,transparent_1px)] bg-[size:44px_44px] py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Narrative Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F2DFB6]/80 bg-white px-3.5 py-1 shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5B00]">
              The Challenge
            </span>
          </div>

          <h2 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#081F36] sm:text-4xl lg:text-[40px]">
            Parents Deserve
            <br />
            More Visibility Into
            <br />
            School Journeys.
          </h2>

          <p className="mt-5 text-[15px] leading-[1.7] text-slate-600">
            A school journey involves many small moments — departure, pickup,
            drop-off, arrival. When those moments are handled separately, small
            gaps in information can make the whole day feel uncertain.
          </p>

          <div className="mt-7 flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-[#FAF9F5] p-5">
            <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#C88A16]" />
            <p className="text-[13.5px] leading-[1.6] text-slate-600">
              Our focus is practical clarity, not alarm. Better information helps
              parents plan their day and helps the vehicle team confirm it.
            </p>
          </div>
        </motion.div>

        {/* Right 2x2 Challenge Cards Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {challenges.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: 'easeOut',
                }}
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_6px_24px_rgba(15,41,66,0.04)] transition-shadow hover:shadow-[0_12px_30px_rgba(15,41,66,0.08)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF4E4] text-slate-600">
                  <Icon className="h-[18px] w-[18px]" />
                </div>

                <h3 className="mt-5 text-[17px] font-bold tracking-tight text-[#081F36]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-[13.5px] leading-[1.65] text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
