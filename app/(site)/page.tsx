import type { Metadata } from 'next';
import { Chars, Words } from '@/components/Split';
import { Icon } from '@/components/Icon';
import { LogoMark } from '@/components/Logo';
import { HeroField } from '@/components/HeroField';
import { ContactForm } from '@/components/ContactForm';
import { Experience } from '@/components/Experience';
import { ChatWidget } from '@/components/chat/ChatWidget';
import { StructuredData } from '@/components/StructuredData';
import { SiteFooter, SiteHeader } from '@/components/site/Chrome';
import { ContactAside } from '@/components/landing/LandingPage';
import { getHome, getServices, getSettings, getWork } from '@/lib/data';
import { serviceMenu } from '@/lib/landings';
import { pageMetadata } from '@/lib/seo';
import { LOCATION_LINE } from '@/lib/site';
import { PAGE_META } from '@/lib/meta';
import { workId } from '@/lib/work-seed';

const pad = (n: number) => String(n).padStart(2, '0');

export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/', PAGE_META['/']);
}

export default async function Home() {
  const [home, services, settings, work] = await Promise.all([getHome(), getServices(), getSettings(), getWork()]);
  const projects = work.filter(w => w.image);
  const menu = serviceMenu(services);
  const { hero, partnership } = home;

  return (
    <>
      <div className="loader" aria-hidden="true">
        <LogoMark className="loader__mark" />
        <div className="loader__count mono"><span>000</span></div>
        <div className="loader__bar"><i /></div>
      </div>

      <div className="cursor" aria-hidden="true">
        <div className="cursor__ring"><span className="cursor__label" /></div>
        <div className="cursor__dot" />
      </div>
      <div className="grain" aria-hidden="true" />
      <div className="spine" aria-hidden="true"><div className="spine__fill" /><div className="spine__head" /></div>

      <SiteHeader path="/" />

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <HeroField />
          <div className="hero__inner">
            <p className="eyebrow mono reveal-up"><span className="tick" /><span>{hero.eyebrow}</span></p>
            <h1 className="hero__title" aria-label={`${hero.lines.join(' ')} ${hero.accent}`}>
              <span className="line"><Chars text={hero.lines[0]} /></span>
              <span className="line"><Chars text={hero.lines[1]} /></span>
              <span className="line">{hero.lines[2] && <><Chars text={hero.lines[2]} /> </>}<em className="serif"><Chars text={hero.accent} /></em></span>
            </h1>
            <div className="hero__foot">
              <p className="hero__lede reveal-up">{hero.lede}</p>
              <div className="hero__ctas reveal-up">
                <a href="/free-store-audit" className="btn" data-magnetic data-cursor="Free">Get a free store audit <span className="arrow">→</span></a>
                <a href={settings.whatsappLink} className="btn btn--ghost" target="_blank" rel="noopener noreferrer" data-magnetic>Chat on WhatsApp</a>
              </div>
              {hero.trust && <p className="hero__trust mono reveal-up">{hero.trust}</p>}
            </div>
          </div>
          <div className="hero__meta mono">
            <span>[ 01 ] Scroll to explore</span>
            <span className="scrollcue"><i /></span>
            <span>{LOCATION_LINE}</span>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[...home.marquee, ...home.marquee].map((m, i) => (
              <span key={i} className="marquee__item"><span>{m}</span><b>✦</b></span>
            ))}
          </div>
        </div>

        {/* MANIFESTO */}
        <section className="manifesto section">
          <p className="label mono">[ 02 ] Manifesto</p>
          <p className="manifesto__text"><Words text={home.manifesto} /></p>
        </section>

        {/* SERVICES: Build · Grow · Operate · Automate */}
        <section className="services" id="services">
          <div className="services__pin">
            <div className="services__head">
              <p className="label mono">[ 03 ] What we do</p>
              <h2 className="h2">Four pillars.<br /><em className="serif">One accountable team.</em></h2>
              <div className="services__progress"><i /></div>
            </div>
            <div className="services__track">
              {home.pillarCards.map((c, i) => {
                const items = menu.find(g => g.id === c.group)?.items ?? [];
                return (
                  <article key={c.group} className={`card card--pillar${c.accent ? ' card--accent' : ''}`} data-cursor="Explore">
                    <div className="card__top"><span className="mono">{pad(i + 1)}</span><Icon name={c.icon} /></div>
                    <h3>{c.title}</h3>
                    <p>{c.body}</p>
                    <ul className="card__links">{items.map(s => <li key={s.slug}><a href={`/${s.slug}`}>{s.nav}<span aria-hidden="true">→</span></a></li>)}</ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PROJECTS: every portfolio item that has a screenshot (Admin → Pages → Work) */}
        {projects.length > 0 && (
          <section className="hw section" id="work">
            <div className="hw__head">
              <div>
                <p className="label mono" data-reveal>[ 04 ] Our work</p>
                <h2 className="h2" data-reveal>Real projects,<br /><em className="serif">live today.</em></h2>
              </div>
              <a href="/work" className="btn btn--ghost" data-magnetic>See all projects <span className="arrow">→</span></a>
            </div>
            <ul className="hw__grid">
              {projects.map(w => (
                <li key={w.client} className="hw__item" data-reveal>
                  <a href={`/work#${workId(w)}`} className="hw__card" data-cursor="View">
                    <span className="hw__shot"><img src={w.image} alt={`${w.client} website`} width={1280} height={960} loading="lazy" /></span>
                    <span className="hw__cat mono">{w.category}</span>
                    <h3>{w.client}</h3>
                    <p>{w.title}</p>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* METHOD */}
        <section className="method section" id="method">
          <div className="method__head">
            <p className="label mono">[ 05 ] How we work</p>
            <h2 className="h2">From first call to<br /><em className="serif">live business</em> — no surprises.</h2>
          </div>
          <div className="method__body">
            <div className="method__rail"><i /></div>
            <ol className="steps">
              {home.steps.map(s => (
                <li key={s.title} className="step">
                  <span className="step__n mono">{s.when}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* GUARANTEES */}
        <section className="guarantees section" id="guarantees">
          <div className="g__head">
            <p className="label mono">[ 06 ] Why clients trust us</p>
            <h2 className="h2">Promises written<br />into <em className="serif">our terms.</em></h2>
            <p className="g__sub">Not marketing slogans. These come from our published <a href="/terms-of-service">Terms of Service</a> — read them before you sign.</p>
          </div>
          <div className="stats">
            {home.stats.map(s => (
              <div key={s.label} className="stat">
                <b><span data-count={s.value}>{s.value}</span>{s.unit}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <div className="pillars">
            {home.pillars.map((p, i) => (
              <article key={p.title} className="pillar">
                <span className="pillar__i mono">{String.fromCharCode(65 + i)}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* PARTNERSHIP */}
        <section className="partner section" id="partnership">
          <div className="pt-head">
            <p className="label mono">[ 07 ] Partnership</p>
            <h2 className="h2">{partnership.title}<br /><em className="serif">{partnership.accent}</em></h2>
            <p className="pt-lede">{partnership.lede}</p>
          </div>
          <div className="pt-eq" aria-label="Your idea plus our effort, your investment plus our work, equals a business we grow together">
            {partnership.equation.map(row => (
              <div key={row.you} className="pt-row">
                <div className="pt-side pt-side--you"><span className="mono">You bring</span><b>{row.you}</b></div>
                <i className="pt-plus" aria-hidden="true">+</i>
                <div className="pt-side pt-side--us"><span className="mono">We bring</span><b>{row.us}</b></div>
              </div>
            ))}
            <div className="pt-result">
              <i className="pt-equals" aria-hidden="true">=</i>
              <b>{partnership.result}</b>
            </div>
          </div>
          <div className="pt-models">
            {partnership.models.map((m, i) => (
              <article key={m.tag} className="pt-model">
                <span className="pt-model__n mono">{pad(i + 1)} · {m.tag}</span>
                <h3>{m.title}</h3>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <div className="pt-foot">
            <div className="pt-runs">
              <span className="mono">What we run for you</span>
              <ul>{partnership.runs.map(r => <li key={r}>{r}</li>)}</ul>
            </div>
            <div className="pt-cta">
              <a href="#contact" className="btn" data-magnetic data-cursor="Partner">Become a partner <span className="arrow">→</span></a>
              <p className="mono">{partnership.note}</p>
            </div>
          </div>
        </section>

        {/* STATEMENT */}
        <section className="statement">
          <div className="statement__inner">
            <span className="statement__line">Built for</span>
            <span className="statement__line statement__line--accent"><em className="serif">2030,</em></span>
            <span className="statement__line">not 2020.</span>
          </div>
          <div className="future">
            {home.future.map(f => (
              <div key={f.tag} className="future__item"><span className="mono">{f.tag}</span><p>{f.body}</p></div>
            ))}
          </div>
        </section>

        {/* SECTORS */}
        <section className="sectors section" id="sectors">
          <p className="label mono">[ 08 ] Who we work with</p>
          <ul className="sector-list">
            {home.sectors.map((s, i) => (
              <li key={s.title} data-cursor="View"><span className="mono">{pad(i + 1)}</span><h3>{s.title}</h3><p>{s.body}</p></li>
            ))}
          </ul>
        </section>

        {/* CLIENTS */}
        {home.clients?.length > 0 && (
          <div className="clients" aria-label="Clients we work with">
            <p className="mono">Stores we build, grow and run</p>
            <ul>{home.clients.map(c => <li key={c}>{c}</li>)}</ul>
          </div>
        )}

        {/* STACK */}
        <div className="stack" aria-label="Platforms and tools we work with">
          <div className="stack__row">
            {[...home.stack, ...home.stack].map((s, i) => <span key={i}>{s}</span>)}
          </div>
        </div>

        {/* FAQ */}
        <section className="faq section" id="faq">
          <div className="faq__head">
            <p className="label mono">[ 09 ] Straight answers</p>
            <h2 className="h2">Questions,<br /><em className="serif">answered honestly.</em></h2>
          </div>
          <div className="faq__list">
            {home.faqs.map(f => (
              <details key={f.q}>
                <summary>{f.q}<i /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section" id="contact">
          <h2 className="contact__title">
            <span className="line"><Chars text="Tell us about" /></span>
            <span className="line"><em className="serif"><Chars text="your project." /></em></span>
          </h2>
          <div className="contact__grid">
            <ContactForm />
            <ContactAside settings={settings} />
          </div>
        </section>
      </main>

      <SiteFooter />
      <StructuredData faqs={home.faqs} settings={settings} />
      <ChatWidget />
      <Experience />
    </>
  );
}
