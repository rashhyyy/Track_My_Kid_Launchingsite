import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from 'motion/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BusFront,
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import {
  createWaitlistSchema,
  INTERESTED_AS_OPTIONS,
  type WaitlistContactMethod,
  type WaitlistFormValues,
} from '@/schemas/waitlistSchema';
import {
  buildWaitlistMailtoUrl,
  buildWaitlistWhatsAppUrl,
} from '@/lib/waitlist';

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ModalStage = 'choose' | 'form' | 'launched';

export function WaitlistModal({ isOpen, onClose }: WaitlistModalProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [stage, setStage] = useState<ModalStage>('choose');
  const [contactMethod, setContactMethod] =
    useState<WaitlistContactMethod>('whatsapp');
  const [unavailableMessage, setUnavailableMessage] = useState<string | null>(
    null,
  );
  const [lastLaunchedUrl, setLastLaunchedUrl] = useState<string | null>(null);
  const [isOpeningAction, setIsOpeningAction] = useState(false);

  const dynamicResolver = useMemo(
    () => zodResolver(createWaitlistSchema(contactMethod)),
    [contactMethod],
  );

  const {
    register,
    handleSubmit,
    clearErrors,
    reset,
    formState: { errors },
  } = useForm<WaitlistFormValues>({
    resolver: dynamicResolver,
    defaultValues: {
      fullName: '',
      whatsappNumber: '',
      email: '',
      interestedAs: 'Parent',
    },
  });

  const handleClose = useCallback(() => {
    setStage('choose');
    setUnavailableMessage(null);
    setLastLaunchedUrl(null);
    setIsOpeningAction(false);
    reset();
    onClose();
  }, [onClose, reset]);

  // Prevent background scrolling & handle Escape key while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleClose]);

  const handleSelectMethod = (method: WaitlistContactMethod) => {
    setContactMethod(method);
    setUnavailableMessage(null);
    clearErrors();
    setStage('form');
  };

  const handleBackToOptions = () => {
    setUnavailableMessage(null);
    clearErrors();
    setStage('choose');
  };

  const onSubmit = (values: WaitlistFormValues) => {
    if (isOpeningAction) return;
    setIsOpeningAction(true);
    setUnavailableMessage(null);

    if (contactMethod === 'whatsapp') {
      const waUrl = buildWaitlistWhatsAppUrl(values);
      if (!waUrl) {
        setUnavailableMessage(
          'WhatsApp registration is temporarily unavailable. Please try joining via Email instead.',
        );
        setIsOpeningAction(false);
        return;
      }

      setLastLaunchedUrl(waUrl);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      setStage('launched');
      setIsOpeningAction(false);
      return;
    }

    const mailtoUrl = buildWaitlistMailtoUrl(values);
    if (!mailtoUrl) {
      setUnavailableMessage(
        'Email registration is temporarily unavailable. Please try joining via WhatsApp instead.',
      );
      setIsOpeningAction(false);
      return;
    }

    setLastLaunchedUrl(mailtoUrl);
    window.location.href = mailtoUrl;
    setStage('launched');
    setIsOpeningAction(false);
  };

  const handleReopenContact = () => {
    if (!lastLaunchedUrl) return;
    if (contactMethod === 'whatsapp') {
      window.open(lastLaunchedUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = lastLaunchedUrl;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="waitlist-modal-heading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#081F36]/55 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.95, y: 14 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.95, y: 12 }
              }
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-[28px] border border-[#EFE5CC] bg-gradient-to-b from-[#FFFDF8] via-white to-white p-6 shadow-[0_28px_60px_-15px_rgba(8,31,54,0.35)] sm:p-8"
            >
              {/* Subtle Close Button */}
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close waitlist modal"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100/70 text-slate-500 transition hover:bg-slate-200/80 hover:text-[#081F36] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942]"
              >
                <X className="h-4 w-4" />
              </button>

              <AnimatePresence mode="wait">
                {stage === 'choose' && (
                  <motion.div
                    key="stage-choose"
                    initial={
                      shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Centered Warm Friendly Header */}
                    <div className="text-center">
                      <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F2942] text-[#E2A322] shadow-md ring-4 ring-[#FFF4D6]">
                        <BusFront className="h-5 w-5" />
                      </div>

                      <div className="mt-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7E2] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8C5B00]">
                          <Sparkles className="h-3 w-3 text-[#D99B26]" />
                          Pre-Launch Waitlist
                        </span>
                      </div>

                      <h2
                        id="waitlist-modal-heading"
                        className="mt-3 text-2xl font-extrabold tracking-tight text-[#081F36]"
                      >
                        You&apos;re Almost There!
                      </h2>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                        Be among the first to experience a smarter, safer and
                        more connected school transportation experience with
                        Track My Kid.
                      </p>
                    </div>

                    {/* Two Clean Selection Cards Only */}
                    <div className="mt-6 space-y-3">
                      <button
                        type="button"
                        onClick={() => handleSelectMethod('whatsapp')}
                        className="group flex w-full items-center justify-between gap-3.5 rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-4 text-left transition duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-50/80 hover:shadow-md active:scale-[0.99]"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                            <MessageCircle className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-[15px] font-extrabold text-[#081F36]">
                              WhatsApp
                            </p>
                            <p className="mt-0.5 text-[12.5px] text-slate-600">
                              Join our waitlist through WhatsApp.
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-emerald-600 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSelectMethod('email')}
                        className="group flex w-full items-center justify-between gap-3.5 rounded-2xl border border-[#EFE5CC] bg-[#FDFBF5] p-4 text-left transition duration-200 hover:-translate-y-0.5 hover:border-[#D99B26] hover:bg-[#FFF9E8] hover:shadow-md active:scale-[0.99]"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F2942] text-[#E2A322] shadow-sm transition-transform duration-200 group-hover:scale-105">
                            <Mail className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-[15px] font-extrabold text-[#081F36]">
                              Email
                            </p>
                            <p className="mt-0.5 text-[12.5px] text-slate-600">
                              Join our waitlist through Email.
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#9E6600] transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {stage === 'form' && (
                  <motion.div
                    key={`stage-form-${contactMethod}`}
                    initial={
                      shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <button
                      type="button"
                      onClick={handleBackToOptions}
                      className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-[#081F36]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Back to options</span>
                    </button>

                    {/* Method-Specific Friendly Header */}
                    <div className="mt-3 flex items-center gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-sm ${
                          contactMethod === 'whatsapp'
                            ? 'bg-emerald-500 text-white'
                            : 'bg-[#0F2942] text-[#E2A322]'
                        }`}
                      >
                        {contactMethod === 'whatsapp' ? (
                          <MessageCircle className="h-5 w-5" />
                        ) : (
                          <Mail className="h-5 w-5" />
                        )}
                      </div>

                      <div>
                        <h2
                          id="waitlist-modal-heading"
                          className="text-xl font-extrabold tracking-tight text-[#081F36]"
                        >
                          {contactMethod === 'whatsapp'
                            ? 'Join via WhatsApp'
                            : 'Join via Email'}
                        </h2>
                        <p className="text-[12.5px] text-slate-500">
                          {contactMethod === 'whatsapp'
                            ? "Just a few details and you're on your way!"
                            : "We'd love to keep you updated!"}
                        </p>
                      </div>
                    </div>

                    <form
                      onSubmit={handleSubmit(onSubmit)}
                      noValidate
                      className="mt-5 space-y-3.5"
                    >
                      {/* Full Name (Always Required) */}
                      <div>
                        <label
                          htmlFor="waitlist-fullName"
                          className="block text-xs font-bold text-[#081F36]"
                        >
                          Full Name <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative mt-1.5">
                          <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                          <input
                            id="waitlist-fullName"
                            type="text"
                            placeholder="Enter your full name"
                            {...register('fullName')}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-3.5 text-sm text-[#081F36] outline-none transition focus:border-[#0F2942] focus:bg-white focus:ring-2 focus:ring-[#0F2942]/10"
                          />
                        </div>
                        {errors.fullName && (
                          <p className="mt-1 text-xs font-medium text-rose-600">
                            {errors.fullName.message}
                          </p>
                        )}
                      </div>

                      {contactMethod === 'whatsapp' ? (
                        <>
                          {/* WhatsApp Number (Required in WhatsApp mode) */}
                          <div>
                            <label
                              htmlFor="waitlist-whatsappNumber"
                              className="block text-xs font-bold text-[#081F36]"
                            >
                              WhatsApp Number{' '}
                              <span className="text-rose-500">*</span>
                            </label>
                            <div className="relative mt-1.5">
                              <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                              <input
                                id="waitlist-whatsappNumber"
                                type="tel"
                                placeholder="e.g. 0771234567 or +94771234567"
                                {...register('whatsappNumber')}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-3.5 text-sm text-[#081F36] outline-none transition focus:border-[#0F2942] focus:bg-white focus:ring-2 focus:ring-[#0F2942]/10"
                              />
                            </div>
                            {errors.whatsappNumber && (
                              <p className="mt-1 text-xs font-medium text-rose-600">
                                {errors.whatsappNumber.message}
                              </p>
                            )}
                          </div>

                          {/* Email Address (Optional in WhatsApp mode) */}
                          <div>
                            <label
                              htmlFor="waitlist-email"
                              className="block text-xs font-bold text-[#081F36]"
                            >
                              Email Address{' '}
                              <span className="font-medium text-slate-400">
                                (Optional)
                              </span>
                            </label>
                            <div className="relative mt-1.5">
                              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                              <input
                                id="waitlist-email"
                                type="email"
                                placeholder="Enter your email address"
                                {...register('email')}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-3.5 text-sm text-[#081F36] outline-none transition focus:border-[#0F2942] focus:bg-white focus:ring-2 focus:ring-[#0F2942]/10"
                              />
                            </div>
                            {errors.email && (
                              <p className="mt-1 text-xs font-medium text-rose-600">
                                {errors.email.message}
                              </p>
                            )}
                          </div>
                        </>
                      ) : (
                        <>
                          {/* Email Address (Required in Email mode) */}
                          <div>
                            <label
                              htmlFor="waitlist-email"
                              className="block text-xs font-bold text-[#081F36]"
                            >
                              Email Address{' '}
                              <span className="text-rose-500">*</span>
                            </label>
                            <div className="relative mt-1.5">
                              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                              <input
                                id="waitlist-email"
                                type="email"
                                placeholder="Enter your email address"
                                {...register('email')}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-3.5 text-sm text-[#081F36] outline-none transition focus:border-[#0F2942] focus:bg-white focus:ring-2 focus:ring-[#0F2942]/10"
                              />
                            </div>
                            {errors.email && (
                              <p className="mt-1 text-xs font-medium text-rose-600">
                                {errors.email.message}
                              </p>
                            )}
                          </div>

                          {/* WhatsApp Number (Optional in Email mode) */}
                          <div>
                            <label
                              htmlFor="waitlist-whatsappNumber"
                              className="block text-xs font-bold text-[#081F36]"
                            >
                              WhatsApp Number{' '}
                              <span className="font-medium text-slate-400">
                                (Optional)
                              </span>
                            </label>
                            <div className="relative mt-1.5">
                              <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                              <input
                                id="waitlist-whatsappNumber"
                                type="tel"
                                placeholder="e.g. 0771234567 or +94771234567"
                                {...register('whatsappNumber')}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-3.5 text-sm text-[#081F36] outline-none transition focus:border-[#0F2942] focus:bg-white focus:ring-2 focus:ring-[#0F2942]/10"
                              />
                            </div>
                            {errors.whatsappNumber && (
                              <p className="mt-1 text-xs font-medium text-rose-600">
                                {errors.whatsappNumber.message}
                              </p>
                            )}
                          </div>
                        </>
                      )}

                      {/* Interested As (Always Required) */}
                      <div>
                        <label
                          htmlFor="waitlist-interestedAs"
                          className="block text-xs font-bold text-[#081F36]"
                        >
                          Interested As <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative mt-1.5">
                          <Users className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                          <select
                            id="waitlist-interestedAs"
                            {...register('interestedAs')}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-3.5 text-sm text-[#081F36] outline-none transition focus:border-[#0F2942] focus:bg-white focus:ring-2 focus:ring-[#0F2942]/10"
                          >
                            {INTERESTED_AS_OPTIONS.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </div>
                        {errors.interestedAs && (
                          <p className="mt-1 text-xs font-medium text-rose-600">
                            {errors.interestedAs.message}
                          </p>
                        )}
                      </div>

                      {unavailableMessage && (
                        <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-700">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>{unavailableMessage}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isOpeningAction}
                        className={`group mt-1 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold text-white shadow-md transition active:scale-[0.99] disabled:opacity-60 ${
                          contactMethod === 'whatsapp'
                            ? 'bg-emerald-600 hover:bg-emerald-700'
                            : 'bg-[#0F2942] hover:bg-[#173A5C]'
                        }`}
                      >
                        {contactMethod === 'whatsapp' ? (
                          <MessageCircle className="h-4 w-4" />
                        ) : (
                          <Mail className="h-4 w-4" />
                        )}
                        <span>
                          {isOpeningAction
                            ? 'Preparing...'
                            : contactMethod === 'whatsapp'
                              ? 'Join the Waitlist via WhatsApp'
                              : 'Join the Waitlist via Email'}
                        </span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </button>

                      <p className="text-center text-[11px] leading-relaxed text-slate-400">
                        You will be able to review your message and press Send
                        manually in{' '}
                        {contactMethod === 'whatsapp'
                          ? 'WhatsApp'
                          : 'your email app'}
                        .
                      </p>
                    </form>
                  </motion.div>
                )}

                {stage === 'launched' && (
                  <motion.div
                    key="stage-launched"
                    initial={
                      shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="py-2 text-center"
                  >
                    <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 shadow-sm">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>

                    <h2
                      id="waitlist-modal-heading"
                      className="mt-4 text-xl font-extrabold text-[#081F36]"
                    >
                      {contactMethod === 'whatsapp'
                        ? 'WhatsApp Chat Ready!'
                        : 'Email App Opened!'}
                    </h2>

                    <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                      {contactMethod === 'whatsapp'
                        ? 'Please review your prepared message in WhatsApp and press Send to complete your waitlist request.'
                        : 'Please review the pre-filled email in your email application and press Send to complete your waitlist request.'}
                    </p>

                    <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                      {lastLaunchedUrl && (
                        <button
                          type="button"
                          onClick={handleReopenContact}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0F2942] px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#173A5C]"
                        >
                          <span>
                            {contactMethod === 'whatsapp'
                              ? 'Open WhatsApp Again'
                              : 'Open Email Again'}
                          </span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={handleClose}
                        className="inline-flex flex-1 items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-3 text-xs font-bold text-[#0F2942] transition hover:bg-slate-50"
                      >
                        Done
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
