import Container from '../../common/Container'

const SkillsPreview = () => {
  const skills = [
    'JavaScript',
    'React',
    'Vite',
    'Tailwind CSS',
    'React Router DOM',
  ]

  return (
    <section
      className="bg-[var(--portfolio-background)] py-16 text-[var(--portfolio-text)] sm:py-20 lg:py-24"
      aria-labelledby="skills-preview-title"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[var(--portfolio-primary)]">
            Skills
          </p>

          <h2
            id="skills-preview-title"
            className="text-3xl font-bold leading-tight sm:text-4xl"
          >
            Technologies I work with
          </h2>

          <p className="mt-4 text-base leading-7 opacity-80 sm:text-lg">
            A focused preview of the core technologies used in this portfolio
            frontend.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {skills.map((skill) => (
            <div
              key={skill}
              className="rounded-xl border border-[var(--portfolio-primary)]/15 bg-[var(--portfolio-surface)] px-4 py-6 text-center shadow-sm"
            >
              <span className="font-semibold text-[var(--portfolio-text)]">
                {skill}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default SkillsPreview