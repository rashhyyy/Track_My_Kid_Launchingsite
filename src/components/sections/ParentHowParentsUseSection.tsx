import { motion } from 'motion/react';
import { Clock, Eye, FileText, ShieldCheck } from 'lucide-react';

const schoolDayMoments = [
  {
    number: '01',
    title: 'Open the app',
    description:
      'Sign in and select the child you want to follow. Children linked to the account appear first.',
  },
  {
    number: '02',
    title: 'See the current state',
    description:
      'If a journey is active, the app shows the journey state, progress and expected arrival information.',
  },
  {
    number: '03',
    title: 'Receive confirmations',
    description:
      'Boarding and drop-off confirmations appear as updates once the vehicle records them.',
  },
  {
    number: '04',
    title: 'Review the day',
    description:
      'Completed journeys stay in history, so the day can be checked later without keeping messages.',
  },
];

const parentBenefits = [
  {
    title: 'Less guesswork',
    description:
      'Journey state is available in the app instead of relying on a phone call.',
    icon: Eye,
  },
  {
    title: 'Better timing',
    description:
      'Expected arrival information helps plan pickup and drop-off.',
    icon: Clock,
  },
  {
    title: 'A clear record',
    description:
      'Journey history keeps what happened on a route available afterwards.',
    icon: FileText,
  },
  {
    title: 'Scoped visibility',
    description:
      'A parent sees their own children, not the whole route list.',
    icon: ShieldCheck,
  },
];

export function ParentHowParentsUseSection() {
  return (
    <section className="bg-[#FCF7EA] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Row: Heading Left + 4 Numbered Moment Cards Right */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7E2] px-3.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5B00]">
                How Parents Use It
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
              Four moments in a
              <br />
              school day.
            </h2>

            <p className="mt-4 max-w-md text-[15.5px] leading-[1.68] text-slate-600">
              The app is designed around what a parent does, not around the data
              model behind it.
            </p>
          </motion.div>

          {/* Four Moment Cards */}
          <div className="space-y-3.5 lg:col-span-7">
            {schoolDayMoments.map((moment, index) => (
              <motion.div
                key={moment.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3, x: 4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  opacity: {
                    duration: 0.4,
                    delay: index * 0.06,
                    ease: 'easeOut',
                  },
                  y: { type: 'spring', stiffness: 320, damping: 24 },
                  x: { type: 'spring', stiffness: 320, damping: 24 },
                }}
                className="group flex items-start gap-4 rounded-2xl border border-slate-200/75 bg-white px-5 py-4 shadow-2xs transition-[border-color,box-shadow] duration-200 hover:border-[#E8C574] hover:shadow-[0_14px_28px_-12px_rgba(15,41,66,0.12)] sm:px-6 sm:py-5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF4D6] text-[12px] font-extrabold text-[#B87B0A] transition-colors duration-200 group-hover:bg-[#D99B16] group-hover:text-white">
                  {moment.number}
                </div>

                <div>
                  <h3 className="text-[15.5px] font-extrabold tracking-tight text-[#081F36]">
                    {moment.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-[1.6] text-slate-600">
                    {moment.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Row: 4 Benefit Cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {parentBenefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5, scale: 1.015 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  opacity: {
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: 'easeOut',
                  },
                  y: { type: 'spring', stiffness: 320, damping: 22 },
                  scale: { type: 'spring', stiffness: 320, damping: 22 },
                }}
                className="group rounded-2xl border border-slate-200/75 bg-white p-6 shadow-2xs transition-[border-color,box-shadow] duration-200 hover:border-[#E8C574] hover:shadow-[0_18px_36px_-12px_rgba(15,41,66,0.12)]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F2942] text-white transition-transform duration-200 group-hover:scale-110">
                  <Icon className="h-4 w-4" />
                </div>

                <h3 className="mt-4 text-[15.5px] font-extrabold tracking-tight text-[#081F36]">
                  {benefit.title}
                </h3>

                <p className="mt-1.5 text-[13px] leading-[1.6] text-slate-600">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
