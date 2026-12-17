import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Github, Instagram, Mail, Sparkles, X } from 'lucide-react';
import { TEAM_MEMBERS, type TeamMember } from '@/data/teamMembers';

export function AboutTeamSection() {
  const [noticeText, setNoticeText] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const showPlaceholderNotice = (memberName: string, platform: string) => {
    setNoticeText(
      `${memberName}'s ${platform} profile link will be added soon.`,
    );
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setNoticeText(null);
      timerRef.current = null;
    }, 3500);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const renderSocialAction = (
    member: TeamMember,
    platform: 'GitHub' | 'Instagram',
    url?: string,
  ) => {
    const Icon = platform === 'GitHub' ? Github : Instagram;
    const baseClass =
      'btn-pop flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 bg-[#FDFBF5] text-slate-600 shadow-2xs hover:border-[#E5B84B] hover:bg-[#FFF9E8] hover:text-[#9E6600] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26]';

    if (url) {
      return (
        <a
          key={platform}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${member.name} on ${platform}`}
          className={baseClass}
        >
          <Icon className="h-4 w-4" />
        </a>
      );
    }

    return (
      <button
        key={platform}
        type="button"
        onClick={() => showPlaceholderNotice(member.name, platform)}
        aria-label={`${member.name} on ${platform} (coming soon)`}
        title={`${platform} link coming soon`}
        className={baseClass}
      >
        <Icon className="h-4 w-4" />
      </button>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="meet-our-team" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {/* Centered Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7E2] px-3.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5B00]">
                Our Team
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-extrabold leading-[1.13] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
              Meet Our Team
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-[1.7] text-slate-600">
              Behind Track My Kid is a dedicated team of three members working
              together to make school transportation smarter, safer and more
              connected. Together, we are bringing this idea to life through
              creativity, collaboration and technology.
            </p>
          </motion.div>

          {/* 3 Equal Profile Cards: 1 col mobile, 2 cols tablet, 3 cols desktop */}
          <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member, index) => (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5, scale: 1.015 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  opacity: {
                    duration: 0.45,
                    delay: index * 0.08,
                    ease: 'easeOut',
                  },
                  y: { type: 'spring', stiffness: 320, damping: 22 },
                  scale: { type: 'spring', stiffness: 320, damping: 22 },
                }}
                className="group flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-7 text-center shadow-2xs transition-[border-color,box-shadow] duration-200 hover:border-[#E5B84B] hover:shadow-[0_18px_36px_-12px_rgba(15,41,66,0.12)] sm:p-8"
              >
                {/* Circular Avatar or Initials Badge */}
                {member.avatarUrl ? (
                  <img
                    src={member.avatarUrl}
                    alt={member.name}
                    className="h-20 w-20 rounded-full object-cover shadow-md ring-4 ring-[#FFF4D6] transition-transform duration-200 group-hover:scale-105"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-[#0F2942] text-xl font-extrabold tracking-tight text-white shadow-md ring-4 ring-[#FFF4D6] transition-transform duration-200 group-hover:scale-105"
                  >
                    <span className="text-[#F5B731]">{member.initials}</span>
                  </div>
                )}

                {/* Member Name */}
                <h3 className="mt-5 text-[18.5px] font-extrabold tracking-tight text-[#081F36]">
                  {member.name}
                </h3>

                {/* Clickable Email with Small Icon */}
                <a
                  href={`mailto:${member.email}`}
                  title={`Email ${member.name}`}
                  className="mt-2.5 inline-flex max-w-full items-center gap-2 rounded-full border border-slate-200/75 bg-[#FDFBF5] px-3.5 py-1.5 text-[13px] font-medium text-slate-600 transition hover:border-[#E5B84B] hover:bg-[#FFF9E8] hover:text-[#9E6600]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#C88A16]" />
                  <span className="truncate">{member.email}</span>
                </a>

                {/* Divider */}
                <div className="my-5 w-full border-t border-slate-100" />

                {/* Social Placeholder Icons (GitHub & Instagram) */}
                <div className="flex items-center justify-center gap-3">
                  {renderSocialAction(member, 'GitHub', member.githubUrl)}
                  {renderSocialAction(member, 'Instagram', member.instagramUrl)}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Polite Toast for Placeholder Social Links */}
        <AnimatePresence>
          {noticeText && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-5 left-4 right-4 z-50 flex items-start gap-3 rounded-2xl border border-[#E5B84B]/45 bg-[#0F2942] p-4 text-white shadow-2xl sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-sm"
            >
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E2A322]/20 text-[#E5B84B]">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-extrabold text-white">
                  Coming Soon!
                </p>
                <p className="mt-0.5 text-[12px] leading-snug text-slate-300">
                  {noticeText}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNoticeText(null)}
                aria-label="Dismiss notification"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}
