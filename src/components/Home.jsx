function Home() {
  const stats = [
    { label: 'Studios wound down into one', value: '3' },
    { label: 'Years turning presses', value: '11' },
    { label: 'Editions currently in run', value: '214' },
  ]

  return (
    <main id="top" className="home">
      <section className="hero">
        <p className="hero__eyebrow">A small print &amp; design studio</p>
        <h1 className="hero__title">
          We shape ideas that <span>go the full circle</span> — from first sketch to finished print.
        </h1>
        <p className="hero__sub">
          Studio Loop is a three-person practice working across branding, letterpress,
          and small-batch packaging. We take on a handful of projects at a time, so every
          one gets our full attention.
        </p>
        <div className="hero__actions">
          <a href="#contact" className="btn btn--primary">Start a project</a>
          <a href="#work" className="btn btn--ghost">See our work</a>
        </div>
      </section>

      <section className="stats" id="studio">
        {stats.map((s) => (
          <div className="stats__item" key={s.label}>
            <span className="stats__value">{s.value}</span>
            <span className="stats__label">{s.label}</span>
          </div>
        ))}
      </section>

      <section className="work" id="work">
        <h2>Recent work</h2>
        <div className="work__grid">
          <article className="work__card">
            <span className="work__tag">Branding</span>
            <h3>Marrow Coffee</h3>
            <p>Identity and packaging for a roastery in three neighbourhoods.</p>
          </article>
          <article className="work__card">
            <span className="work__tag">Print</span>
            <h3>Folio Journal</h3>
            <p>A quarterly letterpress journal, hand-bound in runs of 200.</p>
          </article>
          <article className="work__card">
            <span className="work__tag">Packaging</span>
            <h3>Almanac Soap Co.</h3>
            <p>Wraps and labels built around a rotating seasonal palette.</p>
          </article>
        </div>
      </section>
    </main>
  )
}

export default Home
