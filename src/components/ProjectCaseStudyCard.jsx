export function ProjectCaseStudyCard({ project, copy, headingLevel = 2 }) {
  const Heading = headingLevel === 3 ? 'h3' : 'h2'

  return (
    <article className="group flex min-w-0 flex-col rounded-2xl border border-border-subtle bg-[#131922] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#06B6D4]/60">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#06B6D4]">
            {copy.caseStudy}
          </p>
          <Heading className="mt-2 text-2xl font-semibold text-text-primary">
            {project.name}
          </Heading>
        </div>
        <span className="shrink-0 rounded-full border border-[#1E293B] bg-[#0F172A] px-3 py-1.5 text-sm font-medium text-[#F8FAFC]">
          {copy.status[project.status]}
        </span>
      </div>

      <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#CBD5E1]">
        {project.description}
      </p>

      <div className="mt-6 rounded-xl border border-border-subtle bg-bg-primary p-4">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#06B6D4]">
          {copy.architectureLabel}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {project.architecture.map((node, nodeIndex) => (
            <div key={node} className="flex items-center gap-2">
              <span className="rounded-lg border border-[#1E293B] bg-[#0F172A] px-3 py-1.5 text-sm font-medium text-[#F8FAFC]">
                {node}
              </span>
              {nodeIndex < project.architecture.length - 1 && (
                <span aria-hidden="true" className="text-[#06B6D4]">→</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#06B6D4]">
          {copy.securityArchitecture}
        </p>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#CBD5E1]">
          {project.security}
        </p>
      </div>

      <ul aria-label={`${project.name} stack`} className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((technology) => (
          <li
            key={technology}
            className="rounded-full border border-[#1E293B] bg-[#0F172A] px-3 py-1.5 text-sm font-medium text-[#F8FAFC] transition hover:border-[#06B6D4]/50"
          >
            {technology}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        {project.demo && (
          <a
            href={project.demo.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg bg-[#06B6D4] px-4 text-sm font-semibold text-[#0B0F14] transition hover:bg-[#0891B2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
          >
            {copy.demo}
          </a>
        )}
        {project.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg border border-[#1E293B] bg-[#131922] px-4 text-sm font-semibold text-[#F8FAFC] transition hover:border-[#06B6D4]/50"
          >
            {copy[link.label]}
          </a>
        ))}
      </div>
    </article>
  )
}
