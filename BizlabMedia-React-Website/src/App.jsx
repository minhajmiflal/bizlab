import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import AnimatedCounter from './components/AnimatedCounter';
import SectionHeading from './components/SectionHeading';
import {
  aboutHighlights,
  achievements,
  clients,
  contact,
  ecosystem,
  heroStats,
  imagery,
  navLinks,
  reasons,
  showcases,
  storyPanels,
  values,
} from './data';

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const rootRef = useRef(null);
  const splashRef = useRef(null);
  const splashBulbRef = useRef(null);
  const splashCardsRef = useRef([]);
  const splashNodesRef = useRef([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedShowcase, setSelectedShowcase] = useState(null);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const setSplashCardRef = (element) => {
    if (!element || splashCardsRef.current.includes(element)) {
      return;
    }

    splashCardsRef.current.push(element);
  };

  const setSplashNodeRef = (element) => {
    if (!element || splashNodesRef.current.includes(element)) {
      return;
    }

    splashNodesRef.current.push(element);
  };

  useEffect(() => {
    const shouldLock = menuOpen || Boolean(selectedShowcase) || isLoading;

    document.body.classList.toggle('is-locked', shouldLock);

    return () => {
      document.body.classList.remove('is-locked');
    };
  }, [menuOpen, selectedShowcase, isLoading]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setLoadingProgress(100);
      setIsLoading(false);
      return undefined;
    }

    let settled = false;
    let progress = 0;

    gsap.set(splashCardsRef.current, {
      opacity: 0,
      scale: 0.7,
      y: 80,
      rotate: () => gsap.utils.random(-8, 8),
    });

    const nodePulse = gsap.to(splashNodesRef.current, {
      opacity: 1,
      scale: 1.2,
      duration: 0.55,
      stagger: {
        each: 0.08,
        repeat: -1,
        yoyo: true,
      },
      ease: 'sine.inOut',
    });

    const interval = window.setInterval(() => {
      progress += Math.max(1, Math.round((100 - progress) * 0.09));

      if (progress >= 100) {
        progress = 100;
      }

      setLoadingProgress(progress);

      if (progress < 100 || settled) {
        return;
      }

      settled = true;
      window.clearInterval(interval);
      nodePulse.kill();

      const splashTl = gsap.timeline({
        onComplete: () => {
          setIsLoading(false);
        },
      });

      splashTl
        .to(splashBulbRef.current, {
          scale: 0.45,
          rotation: 24,
          filter: 'blur(10px)',
          opacity: 0,
          duration: 0.68,
          ease: 'power4.in',
        })
        .to(
          splashCardsRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotate: 0,
            stagger: 0.08,
            duration: 0.82,
            ease: 'power3.out',
          },
          '-=0.26',
        )
        .to(splashRef.current, {
          autoAlpha: 0,
          duration: 0.65,
          ease: 'power2.out',
        });
    }, 120);

    return () => {
      window.clearInterval(interval);
      nodePulse.kill();
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setSelectedShowcase(null);
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      gsap.from('.site-header', {
        y: -32,
        autoAlpha: 0,
        duration: 0.9,
        ease: 'power3.out',
      });

      const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

      heroTimeline
        .from('.hero-copy > *', {
          y: 40,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 0.85,
        })
        .from(
          '.hero-panel',
          {
            y: 56,
            autoAlpha: 0,
            stagger: 0.14,
            rotateX: -10,
            transformOrigin: 'center bottom',
            duration: 1,
          },
          0.15,
        )
        .from(
          '.scroll-cue',
          {
            y: 24,
            autoAlpha: 0,
            duration: 0.7,
          },
          0.75,
        );

      gsap.to('.scroll-progress__bar', {
        scaleX: 1,
        ease: 'none',
        transformOrigin: 'left center',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      gsap.to('.hero-bg img', {
        scale: 1.12,
        yPercent: 7,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-copy', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-orb', {
        yPercent: -20,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.fromTo(
          element,
          {
            y: 34,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 84%',
              once: true,
            },
          },
        );
      });

      gsap.from('.value-card', {
        y: 26,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.values-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.ecosystem-card', {
        y: 28,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ecosystem-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.reason-item', {
        x: -24,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.reasons-list',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.utils.toArray('.parallax-media').forEach((element) => {
        const image = element.querySelector('img');

        if (!image) {
          return;
        }

        gsap.to(image, {
          yPercent: -8,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      mm.add('(min-width: 960px)', () => {
        const panels = gsap.utils.toArray('.story-panel');

        if (!panels.length) {
          return undefined;
        }

        const horizontalTween = gsap.to(panels, {
          xPercent: -100 * (panels.length - 1),
          ease: 'none',
          scrollTrigger: {
            trigger: '.story-shell',
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${window.innerWidth * (panels.length - 0.2)}`,
            invalidateOnRefresh: true,
          },
        });

        panels.forEach((panel) => {
          const card = panel.querySelector('.story-card');
          const bulletItems = panel.querySelectorAll('.story-list li');

          if (!card) {
            return;
          }

          gsap.fromTo(
            card,
            {
              scale: 0.9,
              autoAlpha: 0.35,
            },
            {
              scale: 1,
              autoAlpha: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: horizontalTween,
                start: 'left center',
                end: 'center center',
                scrub: true,
              },
            },
          );

          gsap.fromTo(
            bulletItems,
            {
              y: 20,
              autoAlpha: 0,
            },
            {
              y: 0,
              autoAlpha: 1,
              stagger: 0.08,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: horizontalTween,
                start: 'left 62%',
                end: 'center center',
                scrub: true,
              },
            },
          );
        });

        return () => {
          horizontalTween.kill();
        };
      });
    }, rootRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <div className="app-shell" ref={rootRef}>
      <div className={`splash-screen ${isLoading ? 'is-active' : 'is-finished'}`} ref={splashRef}>
        <div className="splash-screen__bulb" ref={splashBulbRef} aria-hidden="true">
          <span className="bulb-core" />
          <span className="bulb-glass" />
          <span className="bulb-neck" />
          <span className="bulb-base" />
          <div className="bulb-nodes">
            {Array.from({ length: 12 }).map((_, index) => (
              <span
                className="bulb-node"
                key={`node-${index + 1}`}
                ref={setSplashNodeRef}
                style={{ '--i': index }}
              />
            ))}
          </div>
        </div>
        <div className="splash-screen__cards" aria-hidden="true">
          <article className="splash-card" ref={setSplashCardRef}>
            <span>Creativity</span>
          </article>
          <article className="splash-card" ref={setSplashCardRef}>
            <span>Data</span>
          </article>
          <article className="splash-card" ref={setSplashCardRef}>
            <span>Strategy</span>
          </article>
        </div>
        <div className="splash-screen__meta">
          <p>Initializing Bizlab experience</p>
          <div className="splash-progress" role="progressbar" aria-valuenow={loadingProgress} aria-valuemin={0} aria-valuemax={100}>
            <span style={{ transform: `scaleX(${loadingProgress / 100})` }} />
          </div>
          <strong>{loadingProgress}%</strong>
        </div>
      </div>
      <div className="app-noise" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true">
        <span className="scroll-progress__bar" />
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <a className="brand" href="#top" onClick={handleNavClick}>
            <span className="brand__mark">
              <span className="brand__mark-main">Biz</span>
              <span className="brand__mark-accent">lab</span>
            </span>
            <span className="brand__sub">Media</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            <span />
            <span />
          </button>

          <nav className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={handleNavClick}>
                {link.label}
              </a>
            ))}
            <a className="button button--small" href="#contact" onClick={handleNavClick}>
              Start a project
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-bg" aria-hidden="true">
            <img src={imagery.introBackdrop} alt="" />
          </div>
          <div className="container hero__grid">
            <div className="hero-copy">
              <span className="pill">Powering Business Growth</span>
              <p className="hero-kicker">Story-driven brand evolution</p>
              <h1>
                A modern growth portfolio for brands that want strategy, creativity,
                and execution in one motion-led experience.
              </h1>
              <p className="hero-description">
                Bizlab Media is a full-service creative and business development agency
                helping Sri Lankan businesses grow through integrated media,
                performance, retail, and brand storytelling.
              </p>
              <div className="hero-actions">
                <a className="button" href="#work">
                  Explore portfolio
                </a>
                <a className="button button--ghost" href="#story">
                  View the process
                </a>
              </div>
              <div className="hero-stats">
                {heroStats.map((stat) => (
                  <article className="hero-stat" key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </article>
                ))}
              </div>
            </div>

            <div className="hero-stack">
              <div className="hero-orb" aria-hidden="true" />
              <article className="hero-panel hero-panel--primary parallax-media">
                <img src={imagery.heroMain} alt="Bizlab Media approach and growth illustration" />
                <div className="hero-panel__content">
                  <span className="card-label">Growth formula</span>
                  <h2>Strategy + Creativity + Execution = Growth</h2>
                  <p>Scroll-powered storytelling inspired by the company portfolio deck.</p>
                </div>
              </article>

              <article className="hero-panel hero-panel--floating parallax-media">
                <img src={imagery.heroSecondary} alt="Bizlab Media event and creative campaign sample" />
                <div className="hero-panel__content">
                  <span className="card-label">Creative proof</span>
                  <p>Motion-ready layouts, campaign boards, and polished visual systems.</p>
                </div>
              </article>
            </div>
          </div>

          <a className="scroll-cue" href="#about">
            Scroll to enter the story
          </a>
        </section>

        <section className="section section--about" id="about">
          <div className="container about__grid">
            <div className="about__content reveal">
              <SectionHeading
                eyebrow="Chapter 01"
                title="Bizlab Media bridges creativity with strategy."
                description="Established in 2023 in Galle, Bizlab Media is built to help brands grow, evolve, and succeed through a 360° ecosystem of marketing, business development, retail, and storytelling."
              />

              <p className="about__lead">
                Rather than treating campaigns as isolated tasks, the brand position
                is approached as a connected system—one that turns attention into
                performance and performance into meaningful business evolution.
              </p>

              <ul className="about-highlights">
                {aboutHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="quote-grid">
                <article className="quote-card">
                  <span className="card-label">Vision</span>
                  <p>
                    To redefine how Sri Lankan businesses grow by integrating
                    creativity, data, and strategy into one growth ecosystem.
                  </p>
                </article>
                <article className="quote-card quote-card--accent">
                  <span className="card-label">Mission</span>
                  <p>
                    To help businesses of every size reach their true potential
                    through innovative marketing, professional development, and
                    performance-driven strategies.
                  </p>
                </article>
              </div>
            </div>

            <div className="about__media reveal parallax-media">
              <div className="about__frame">
                <img src={imagery.visionMission} alt="Bizlab Media vision and mission visual" />
              </div>
            </div>
          </div>
        </section>

        <section className="section section--values">
          <div className="section-backdrop section-backdrop--soft" aria-hidden="true">
            <img src={imagery.valuesBackdrop} alt="" />
          </div>
          <div className="container">
            <SectionHeading
              eyebrow="Chapter 02"
              title="Five values that keep the brand grounded while the work moves fast."
              description="Innovation, integrity, collaboration, excellence, and empowerment shape the way Bizlab Media builds relationships and delivers results."
            />

            <div className="values-grid">
              {values.map((value, index) => (
                <article className="value-card" key={value.title}>
                  <span className="value-card__index">0{index + 1}</span>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--ecosystem" id="ecosystem">
          <div className="container ecosystem__layout">
            <div>
              <SectionHeading
                eyebrow="Chapter 03"
                title="A 360° ecosystem designed to move a business forward from more than one angle."
                description="From social performance and brand identity to retail development and founder storytelling, Bizlab Media structures growth as a connected system."
              />

              <div className="ecosystem-grid">
                {ecosystem.map((item) => (
                  <article className="ecosystem-card" key={item.title}>
                    <span className="ecosystem-card__index">{item.index}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <aside className="reasons-card reveal">
              <span className="card-label">Why choose Bizlab Media</span>
              <h3>A lean, practical partner focused on measurable growth.</h3>
              <ul className="reasons-list">
                {reasons.map((reason) => (
                  <li className="reason-item" key={reason}>
                    <span className="reason-item__dot" aria-hidden="true" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="story" id="story">
          <div className="container story__intro reveal">
            <SectionHeading
              eyebrow="Chapter 04"
              title="A storytelling section built for scroll, momentum, and motion."
              description="This chapter translates the brand's formula into a pinned narrative sequence—letting visitors move through strategy, creativity, execution, and growth as if they are stepping inside the process."
            />
          </div>

          <div className="story-shell">
            <div className="story-track">
              {storyPanels.map((panel) => (
                <article className="story-panel" key={panel.step}>
                  <div className="story-card">
                    <span className="story-step">{panel.step}</span>
                    <h3>{panel.title}</h3>
                    <p>{panel.description}</p>
                    <ul className="story-list">
                      {panel.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--work" id="work">
          <div className="container">
            <SectionHeading
              eyebrow="Chapter 05"
              title="Selected portfolio snapshots from campaign design, retail storytelling, and e-commerce execution."
              description="The gallery below turns the attached company portfolio into a responsive React showcase, with each card opening into a larger visual preview."
            />

            <div className="work-grid">
              {showcases.map((showcase) => (
                <article className="work-card reveal" key={showcase.title}>
                  <button
                    className="work-card__button"
                    type="button"
                    onClick={() => setSelectedShowcase(showcase)}
                    aria-label={`Open ${showcase.title} preview`}
                  >
                    <div className="work-card__media parallax-media">
                      <img src={showcase.image} alt={`${showcase.title} showcase board`} />
                    </div>
                    <div className="work-card__content">
                      <div>
                        <span className="card-label">{showcase.category}</span>
                        <h3>{showcase.title}</h3>
                        <p>{showcase.description}</p>
                      </div>
                      <div className="tag-row">
                        {showcase.tags.map((tag) => (
                          <span className="tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--clients">
          <div className="section-backdrop section-backdrop--dim" aria-hidden="true">
            <img src={imagery.clientsBackdrop} alt="" />
          </div>
          <div className="container">
            <SectionHeading
              eyebrow="Chapter 06"
              title="A client mix spanning retail, fashion, jewellery, kids, services, and marketplace brands."
              description="Bizlab Media's collaborations show range—while still keeping the work grounded in sales, visibility, and clear brand presentation."
            />

            <div className="marquee reveal" aria-label="Client names">
              <div className="marquee__track">
                {[...clients, ...clients].map((client, index) => (
                  <span className="client-pill" key={`${client}-${index}`}>
                    {client}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section section--results" id="results">
          <div className="section-backdrop section-backdrop--soft" aria-hidden="true">
            <img src={imagery.resultsBackdrop} alt="" />
          </div>
          <div className="container">
            <SectionHeading
              eyebrow="Chapter 07"
              title="Selected performance highlights translated into animated result cards."
              description="These achievements were adapted from the company deck and converted into a scroll-activated results section with counter animation."
            />

            <div className="results-grid">
              {achievements.map((achievement) => (
                <article className="result-card reveal" key={achievement.brand}>
                  <header className="result-card__header">
                    <span className="card-label">Case result</span>
                    <h3>{achievement.brand}</h3>
                    <p>{achievement.audience}</p>
                  </header>

                  <div className="result-metrics">
                    {achievement.metrics.map((metric) => (
                      <div className="metric-chip" key={metric.label}>
                        <AnimatedCounter value={metric.value} />
                        <span>{metric.label}</span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--contact" id="contact">
          <div className="container contact__layout">
            <div className="contact-visual reveal parallax-media">
              <img src={imagery.contactVisual} alt="Bizlab Media contact graphic" />
            </div>

            <div className="contact-card reveal">
              <SectionHeading
                eyebrow="Final chapter"
                title="Ready to turn your next brand move into business growth?"
                description="The site ends with a direct, high-contrast contact panel so the story naturally closes with action."
                compact
              />

              <div className="contact-list">
                <a href={contact.phoneHref}>
                  <span>Phone</span>
                  <strong>{contact.phone}</strong>
                </a>
                <a href={contact.emailHref}>
                  <span>Email</span>
                  <strong>{contact.email}</strong>
                </a>
                <div>
                  <span>Address</span>
                  <strong>{contact.address}</strong>
                </div>
              </div>

              <div className="contact-actions">
                <a className="button" href={contact.emailHref}>
                  Email Bizlab Media
                </a>
                <a className="button button--ghost" href={contact.phoneHref}>
                  Call now
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div>
            <p className="site-footer__title">Bizlab Media</p>
            <p>Powering business growth with strategy, creativity, and execution.</p>
          </div>
          <div className="site-footer__links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {selectedShowcase ? (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button
            className="modal__backdrop"
            type="button"
            aria-label="Close preview"
            onClick={() => setSelectedShowcase(null)}
          />
          <div className="modal__dialog">
            <button
              className="modal__close"
              type="button"
              onClick={() => setSelectedShowcase(null)}
              aria-label="Close preview"
            >
              ×
            </button>
            <div className="modal__grid">
              <div className="modal__media">
                <img src={selectedShowcase.image} alt={`${selectedShowcase.title} full preview`} />
              </div>
              <div className="modal__content">
                <span className="card-label">{selectedShowcase.category}</span>
                <h3 id="modal-title">{selectedShowcase.title}</h3>
                <p>{selectedShowcase.description}</p>
                <div className="tag-row">
                  {selectedShowcase.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default App;
