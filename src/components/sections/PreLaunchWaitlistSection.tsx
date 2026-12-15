import { useState } from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import Lottie from 'lottie-react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  Info,
  MailPlus,
  MessageSquare,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import radarPulseAnimation from '@/assets/animations/radarPulse.json';

const inlineWaitlistSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  role: z.enum(['Parent', 'Driver / Attendant', 'School Operator']),
});

type InlineWaitlistValues = z.infer<typeof inlineWaitlistSchema>;

const perks = [
  {
    title: 'Launch announcements',
    description:
      'Be told as soon as the Parent App and Driver & Attendant App are ready.',
    icon: Send,
  },
  {
    title: 'Early product previews',
    description:
      'See how the two apps are shaping up before the public launch.',
    icon: Eye,
  },
  {
    title: 'A say in what comes next',
    description:
      'Share what matters most for your family or your school transport team.',
    icon: MessageSquare,
  },
];

export function PreLaunchWaitlistSection() {
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InlineWaitlistValues>({
    resolver: zodResolver(inlineWaitlistSchema),
    defaultValues: {
      role: 'Parent',
    },
  });

  const onSubmit = async (values: InlineWaitlistValues) => {
    setSubmitError(null);
    try {
      if (isFirebaseConfigured && db) {
        await addDoc(collection(db, 'waitlist'), {
          fullName: values.fullName.trim(),
          email: values.email.trim().toLowerCase(),
          role: values.role,
          source: 'inline_prelaunch_section',
          createdAt: serverTimestamp(),
        });
      }
      setSubmittedName(values.fullName.trim());
      reset();
    } catch {
      setSubmitError('Unable to join right now. Please try again shortly.');
    }
  };

  return (
    <section
      id="waitlist"
      className="bg-gradient-to-br from-[#FFFDF8] via-[#FCF7EA] to-[#FAEECE]/75 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F2DFB6] bg-white px-3.5 py-1 shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5B00]">
              Pre-Launch Waitlist
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[44px]">
            <span className="text-[#081F36]">Be the First to Know</span>
            <br />
            <span className="text-[#9E6600]">When We Launch.</span>
          </h2>

          <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-slate-600">
            Track My Kid is on its way. Join our waitlist to receive launch
            announcements and updates about our upcoming mobile applications.
          </p>

          <div className="mt-8 space-y-5">
            {perks.map((perk) => {
              const Icon = perk.icon;
              return (
                <div key={perk.title} className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[#C88A16] shadow-2xs">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-[14.5px] font-bold text-[#081F36]">
                      {perk.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-slate-600">
                      {perk.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-[#FAF7EE] px-4 py-3.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FFF0C9] text-[#9E6600]">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <p className="text-[12.5px] font-medium text-slate-600">
              No spam, no pressure. Waitlist emails are only about Track My Kid.
            </p>
          </div>
        </motion.div>

        {/* Right Waitlist Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="lg:col-span-6"
        >
          <div className="rounded-3xl border border-[#F2E6C8] bg-white p-6 shadow-card sm:p-8">
            {submittedName ? (
              <div className="py-6 text-center">
                <div className="mx-auto h-24 w-24">
                  <Lottie animationData={radarPulseAnimation} loop />
                </div>
                <div className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Waitlist Confirmed
                </div>
                <h3 className="mt-3 text-xl font-extrabold text-[#081F36]">
                  Thank you, {submittedName}!
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  You&apos;re subscribed for Track My Kid pre-launch updates.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedName(null)}
                  className="mt-6 rounded-full border border-slate-200 px-6 py-2.5 text-xs font-semibold text-[#0F2942] transition hover:bg-slate-50"
                >
                  Register another contact
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF4D6] text-[#B87B0A]">
                    <MailPlus className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-[17px] font-extrabold text-[#081F36]">
                      Join the waitlist
                    </h3>
                    <p className="text-[12px] text-slate-500">
                      Takes less than a minute.
                    </p>
                  </div>
                </div>

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="mt-6 space-y-4"
                >
                  <div>
                    <label className="block text-[12px] font-bold text-[#081F36]">
                      Full name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      {...register('fullName')}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[13.5px] text-slate-800 placeholder-slate-400 outline-none transition focus:border-[#0F2942] focus:ring-2 focus:ring-[#0F2942]/10"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-600">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[12px] font-bold text-[#081F36]">
                      Email address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      {...register('email')}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[13.5px] text-slate-800 placeholder-slate-400 outline-none transition focus:border-[#0F2942] focus:ring-2 focus:ring-[#0F2942]/10"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-600">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[12px] font-bold text-[#081F36]">
                      I am interested as
                    </label>
                    <select
                      {...register('role')}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[13.5px] text-slate-800 outline-none transition focus:border-[#0F2942] focus:ring-2 focus:ring-[#0F2942]/10"
                    >
                      <option value="Parent">Parent</option>
                      <option value="Driver / Attendant">
                        Driver / Attendant
                      </option>
                      <option value="School Operator">School Operator</option>
                    </select>
                  </div>

                  {submitError && (
                    <p className="text-xs font-medium text-rose-600">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#0F2942] py-3.5 text-[14px] font-semibold text-white shadow-md transition hover:bg-[#173A5C] active:scale-[0.99] disabled:opacity-60"
                  >
                    <span>
                      {isSubmitting ? 'Joining...' : 'Join the Waitlist'}
                    </span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>

                  <p className="pt-1 text-center text-[11px] leading-relaxed text-slate-500">
                    Your information will only be used to share Track My Kid
                    launch updates and relevant announcements. We respect your
                    privacy — see our{' '}
                    <a
                      href="#waitlist"
                      className="font-bold text-[#9E6600] hover:underline"
                    >
                      Privacy Policy
                    </a>
                    .
                  </p>
                </form>
              </div>
            )}
          </div>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[11.5px] text-slate-500">
            <Info className="h-3.5 w-3.5 text-[#C88A16]" />
            <span>
              The apps are still in development, so there is no download link
              yet.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
