import { motion } from 'motion/react';
import {
  ArrowRight,
  Compass,
  Crosshair,
  Eye,
  Layers,
  Users,
} from 'lucide-react';

const pillars = [
  {
    number: '01',
    title: 'Our mission',
    description:
      'To give families and transportation teams a clearer, more organised view of the school journey through one connected platform.',
    icon: Crosshair,
  },
  {
    number: '02',
    title: 'Our vision',
    description:
      'School transportation that feels transparent and coordinated for everyone involved — without depending on scattered calls and messages.',
    icon: Eye,
  },
  {
    number: '03',
    title: 'Our approach',
    description:
      'Two focused mobile applications on a shared foundation, so each person gets the experience their role actually needs.',
    icon: Layers,
  },
];

export function AboutUsSection() {
  return (
    <section id="about-us" className="bg-[#FCF7EA] py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Story Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF0C9] px-3.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5B00]">
              About Us
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
            Making School
            <br />
            Transportation More
            <br />
            Connected.
          </h2>

          <p className="mt-5 text-[15px] leading-[1.7] text-slate-600">
            Track My Kid began with a straightforward question: why is something
            as routine as a school bus journey still so hard to follow? The
            answer shaped two applications that share one view of the journey.
          </p>

          <div className="mt-7">
            <a
              href="#our-solution"
              className="btn-pop group inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-5 py-3 text-[13.5px] font-semibold text-[#0F2942] shadow-2xs hover:border-slate-300 hover:bg-slate-50 hover:shadow-sm"
            >
              <span>More about the project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a
              href="#parent-app"
              className="btn-pop inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-4 py-1.5 text-[12px] font-semibold text-[#0F2942] shadow-2xs hover:border-[#E5B84B]"
            >
              <Users className="h-3.5 w-3.5 text-[#C88A16]" />
              <span>Parent App</span>
            </a>

            <a
              href="#driver-app"
              className="btn-pop inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-4 py-1.5 text-[12px] font-semibold text-[#0F2942] shadow-2xs hover:border-[#E5B84B]"
            >
              <Compass className="h-3.5 w-3.5 text-[#C88A16]" />
              <span>Driver &amp; Attendant App</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Mission / Vision / Approach Cards */}
        <div className="space-y-4 lg:col-span-7">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4, scale: 1.012 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  opacity: { duration: 0.45, delay: index * 0.08 },
                  y: { type: 'spring', stiffness: 320, damping: 22 },
                  scale: { type: 'spring', stiffness: 320, damping: 22 },
                }}
                className="group flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-2xs transition-[border-color,box-shadow] duration-200 hover:border-[#E5B84B] hover:shadow-[0_14px_32px_-12px_rgba(15,41,66,0.10)]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FAF4E4] text-[#C88A16] transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>

                <div>
                  <div className="flex items-baseline gap-2.5">
                    <h3 className="text-[17px] font-extrabold tracking-tight text-[#081F36]">
                      {pillar.title}
                    </h3>
                    <span className="text-[11px] font-bold text-slate-300">
                      {pillar.number}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[14px] leading-[1.65] text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
