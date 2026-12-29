'use client'

import Link from 'next/link'

export function WelcomeCard({ content }) {
  return (
    <article className="welcome-card group relative mx-auto w-full max-w-[430px] overflow-hidden rounded-[2rem] border border-[#1E293B] bg-[#101720] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.32)] sm:p-7 lg:justify-self-end">
      <div aria-hidden="true" className="welcome-card-glow absolute inset-x-12 top-0 h-28 rounded-full bg-[#06B6D4]/10 blur-3xl" />
      <div aria-hidden="true" className="welcome-card-grid absolute inset-0 opacity-35" />

      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#1E293B] bg-[#0B0F14]/80 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#94A3B8] sm:text-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4] shadow-[0_0_12px_rgba(6,182,212,0.9)]" />
          {content.portfolio}
        </span>
      </div>

      <div className="relative mt-8 flex items-center gap-5">
        <div className="relative grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-[#06B6D4]/30 bg-[#0B0F14] shadow-[inset_0_0_24px_rgba(6,182,212,0.08)] sm:h-24 sm:w-24">
          <span aria-hidden="true" className="welcome-orbit absolute -inset-2 rounded-[1.35rem] border border-[#06B6D4]/20" />
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="h-10 w-10 text-[#22D3EE] sm:h-12 sm:w-12"
          >
            <path
              d="M12 3.5 19 6v5.3c0 4.5-2.9 7.6-7 9.2-4.1-1.6-7-4.7-7-9.2V6l7-2.5Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="m9.2 12.1 1.8 1.8 3.8-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="font-mono text-sm uppercase tracking-[0.16em] text-[#22D3EE]">{content.eyebrow}</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#F8FAFC] sm:text-2xl">{content.title}</h2>
          <p className="mt-1 text-base text-[#94A3B8]">{content.focus}</p>
        </div>
      </div>

      <div className="relative mt-8 rounded-2xl border border-[#1E293B] bg-[#0B0F14]/75 p-5">
        <div aria-hidden="true" className="mb-4 flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#EF4444]/70" />
          <span className="h-2 w-2 rounded-full bg-[#F59E0B]/70" />
          <span className="h-2 w-2 rounded-full bg-[#10B981]/70" />
        </div>
        <p className="font-mono text-sm leading-6 text-[#94A3B8]">
          <span className="text-[#22D3EE]">const</span> <span className="text-[#F8FAFC]">welcome</span> = {'{'}
          <br />
          <span className="pl-4 text-[#64748B]">focus:</span> <span className="text-[#A5F3FC]">&quot;secure engineering&quot;</span>,
          <br />
          <span className="pl-4 text-[#64748B]">mindset:</span> <span className="text-[#A5F3FC]">&quot;build &amp; learn&quot;</span>
          <br />
          {'}'}
        </p>
      </div>

      <p className="relative mt-6 text-base leading-7 text-[#CBD5E1]">{content.description}</p>

      <div className="relative mt-5 flex flex-wrap gap-2" aria-label={content.stackLabel}>
        {['Full Stack', 'Cybersecurity', 'DevSecOps'].map((item) => (
          <span key={item} className="rounded-full border border-[#1E293B] bg-[#131922] px-3 py-1.5 text-sm font-medium text-[#CBD5E1]">
            {item}
          </span>
        ))}
      </div>

      <div className="relative mt-7 flex flex-col gap-3 border-t border-[#1E293B] pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-sm text-[#94A3B8]">
          <span aria-hidden="true" className="welcome-status-dot h-2 w-2 rounded-full bg-[#10B981]" />
          {content.status}
        </div>
        <Link href="#projects" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#06B6D4] px-4 text-base font-semibold text-[#0B0F14] transition hover:bg-[#22D3EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]">
          {content.cta} <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </article>
  )
}
