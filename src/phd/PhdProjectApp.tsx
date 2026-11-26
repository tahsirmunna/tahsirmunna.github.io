import React, { useState, useEffect } from 'react';
import {
  FAQ_ITEMS,
  GLOSSARY_LIST,
  PUBLICATIONS,
  TECHNICAL_BULLETS,
} from './data';
import { TermTooltip } from './TermTooltip';
import {
  Figure1Hero,
  Figure2Comparison,
  Figure3Pipeline,
  Figure4InteractiveDemo,
} from './FiguresCore';
import {
  Figure5Journey,
  Figure6ResultsChart,
  Figure7KnowledgeGraph,
  Figure8BeforeAfter,
} from './FiguresResearch';
import {
  Figure9Datasets,
  Figure10ActiveLearning,
  Figure11Roadmap,
} from './FiguresGlobal';

const NAV_LINKS = [
  { href: '#problem', label: 'Problem' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#journey', label: 'Journey' },
  { href: '#knowledge', label: 'Knowledge' },
  { href: '#roadmap', label: 'Roadmap' },
];

const MOBILE_ALL_LINKS = [
  { href: '#problem', label: 'The Problem' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#journey', label: 'Research Journey' },
  { href: '#knowledge', label: 'Knowledge Graphs & Ontologies' },
  { href: '#generalisation', label: 'Other Hospitals' },
  { href: '#active-learning', label: 'Active Learning' },
  { href: '#roadmap', label: 'Roadmap' },
  { href: '#technical-details', label: 'Technical Details' },
  { href: '#publications', label: 'Publications' },
  { href: '#glossary', label: 'Glossary' },
  { href: '#faq', label: 'FAQ' },
];

export const PhdProjectApp: React.FC = () => {
  const [techOpen, setTechOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Subtle fade-in on scroll
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.phd-reveal');
    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpToTechnical = () => {
    setTechOpen(true);
    const el = document.getElementById('technical-details');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-white text-[#0F2A44]">
      {/* =====================================================================
       * STICKY TOP NAVIGATION BAR (3-zone Top Bar Contract)
       * =================================================================== */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark (one line) */}
          <a
            href="#top"
            className="font-editorial text-lg font-semibold tracking-tight text-[#0F2A44] whitespace-nowrap shrink-0 hover:text-[#0A7A76] transition-colors"
          >
            My PhD Project
          </a>

          {/* Zone 2: 5 concise single-line section links */}
          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#465E73]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 hover:text-[#0F2A44] underline-offset-4 hover:underline decoration-[#0E9F9A] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile drawer trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="index.html"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[#0F2A44] border border-slate-300 rounded-md hover:border-[#0E9F9A] hover:text-[#0A7A76] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E9F9A]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
                <path d="m12 19-7-7 7-7" />
                <path d="M19 12H5" />
              </svg>
              <span>Portfolio</span>
            </a>

            <button
              id="mobile-menu-btn"
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle section menu"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#0F2A44] hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-[#0E9F9A] cursor-pointer"
            >
              <svg data-icon-close="" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${mobileMenuOpen ? '' : 'phd-hidden '}w-5 h-5`} aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
              <svg data-icon-open="" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${mobileMenuOpen ? 'phd-hidden ' : ''}w-5 h-5`} aria-hidden="true">
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile slide-down section directory */}
        <nav
          id="mobile-menu"
          aria-label="Mobile sections"
          className={`${mobileMenuOpen ? '' : 'phd-hidden '}md:hidden border-t border-slate-200 bg-white px-4 py-3 grid grid-cols-2 gap-2 text-sm`}
        >
          {MOBILE_ALL_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-2.5 rounded-md text-[#0F2A44] hover:bg-[#F7F9FB] hover:text-[#0A7A76]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* =====================================================================
         * 1. HERO SECTION
         * =================================================================== */}
        <section className="pt-12 sm:pt-16 pb-14 border-b border-slate-200">
          <div className="max-w-3xl">
            <p className="text-xs font-mono text-[#0A7A76] mb-3">
              PhD in Computer Science · Oct 2023 – Oct 2027 (planned)
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-[#0F2A44] leading-[1.15]">
              Teaching AI to Read X-Rays the Way Doctors Write About Them
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#0F2A44]/90 leading-relaxed max-w-2xl">
              I teach AI to point to the exact place on a chest X-ray that a doctor’s sentence is
              talking about, by learning from ordinary X-rays and their written reports, with no
              hand-drawn boxes needed.
            </p>

            {/* Author & supervision metadata (clean unboxed text) */}
            <div className="mt-6 pt-5 border-t border-slate-100 text-xs sm:text-sm text-[#465E73] space-y-1 leading-relaxed">
              <div>
                <strong className="font-semibold text-[#0F2A44]">Md Tahsir Ahmed Munna</strong> ·
                PhD student in Computer Science · LIAAD, INESC TEC &amp; Faculty of Sciences,
                University of Porto (FCUP), Portugal
              </div>
              <div>
                Supervisors: Prof. Alípio Jorge (University of Porto / INESC TEC) and Dr. Nuno
                Guimarães (INESC TEC)
              </div>
              <div>
                Official thesis title:{' '}
                <em>
                  “Leveraging Large Language Models and Semantic Enhancement for Vision-Language
                  Grounding”
                </em>
              </div>
            </div>

            {/* Two primary navigation buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#problem"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#0A7A76] text-white text-sm font-medium hover:bg-[#086460] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E9F9A]"
              >
                Explain it simply
              </a>
              <button
                id="hero-tech-btn"
                type="button"
                onClick={jumpToTechnical}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-[#0F2A44] text-sm font-medium hover:border-[#0E9F9A] hover:text-[#0A7A76] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E9F9A]"
              >
                Technical details
              </button>
            </div>
          </div>

          {/* Figure 1: Hero Animated SVG Card */}
          <Figure1Hero />
        </section>

        {/* =====================================================================
         * 2. THE PROBLEM IN PLAIN WORDS ("Why does this matter?")
         * =================================================================== */}
        <section id="problem" className="py-14 sm:py-16 border-b border-slate-200 phd-reveal scroll-mt-16">
          <div className="max-w-3xl">
            <div className="text-xs font-mono text-[#0A7A76] mb-2">01 · Why does this matter?</div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2A44] mb-5">
              The problem in plain words
            </h2>

            <div className="space-y-4 text-base text-[#0F2A44]/90 leading-relaxed">
              <p>
                Every day, hospitals take millions of chest X-rays. For each scan, a radiologist
                writes a <TermTooltip termKey="radiology report">radiology report</TermTooltip> in
                plain sentences—for example, “small right apical pneumothorax” (a thin rim of air
                at the top of the right lung, which can be dangerous).
              </p>
              <p>
                AI models can say <em>what</em> disease is present, but doctors also need to see{' '}
                <em>where</em> the AI is looking, so they can trust and check it. Showing the exact
                location of each finding described in a sentence is called{' '}
                <TermTooltip termKey="phrase grounding">phrase grounding</TermTooltip>.
              </p>
              <p>
                The usual way to teach this is to ask expert doctors to draw boxes around every
                finding on thousands of images. That is slow and expensive: the main public test
                set (MS-CXR) has only <strong className="font-mono tabular-nums">1,162</strong>{' '}
                sentence-box pairs, while the MIMIC-CXR hospital collection has more than{' '}
                <strong className="font-mono tabular-nums">377,000</strong> images that already
                come with written reports.
              </p>
              <p>
                <strong className="text-[#0F2A44]">My idea:</strong> teach the AI to find the
                location from the image and its written report alone, with no hand-drawn boxes.
                This is called{' '}
                <TermTooltip termKey="annotation-free">annotation-free</TermTooltip> grounding.
              </p>
            </div>
          </div>

          <Figure2Comparison />
        </section>

        {/* =====================================================================
         * 3. HOW IT WORKS, SIMPLY ("The big idea")
         * =================================================================== */}
        <section id="how-it-works" className="py-14 sm:py-16 border-b border-slate-200 phd-reveal scroll-mt-16">
          <div className="max-w-3xl">
            <div className="text-xs font-mono text-[#0A7A76] mb-2">02 · The big idea</div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2A44] mb-5">
              How it works, simply
            </h2>
            <p className="text-base text-[#0F2A44]/90 leading-relaxed">
              It is like learning a new language from subtitled films. Nobody tells you which word
              matches which object, but after watching thousands of films you start to connect the
              word “dog” with the dog on the screen.
            </p>
            <p className="mt-4 text-base text-[#0F2A44]/90 leading-relaxed">
              In the same way, my AI pairs an{' '}
              <TermTooltip termKey="vision encoder">image reader</TermTooltip> with a{' '}
              <TermTooltip termKey="language model">text reader</TermTooltip> and uses{' '}
              <TermTooltip termKey="contrastive learning">contrastive learning</TermTooltip> over
              hundreds of thousands of X-rays and reports. It learns to connect words like “left
              lower lobe” or “effusion” with the right part of the scan and produces a{' '}
              <TermTooltip termKey="heatmap">heatmap</TermTooltip>.
            </p>
          </div>

          <Figure3Pipeline />
          <Figure4InteractiveDemo />
        </section>

        {/* =====================================================================
         * 4. MY RESEARCH JOURNEY (THE STORY OF THE PHD)
         * =================================================================== */}
        <section id="journey" className="py-14 sm:py-16 border-b border-slate-200 phd-reveal scroll-mt-16">
          <div className="max-w-3xl">
            <div className="text-xs font-mono text-[#0A7A76] mb-2">03 · Progress &amp; milestones</div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2A44] mb-4">
              My research journey
            </h2>
            <p className="text-base text-[#0F2A44]/90 leading-relaxed">
              Starting from an established baseline, each stage of the PhD tackled a specific
              weakness in how the model reads medical text or sees fine details on an X-ray.
            </p>
          </div>

          <Figure5Journey />
          <Figure6ResultsChart />
        </section>

        {/* =====================================================================
         * 5. WHY KNOWLEDGE GRAPHS AND ONTOLOGIES?
         * =================================================================== */}
        <section id="knowledge" className="py-14 sm:py-16 border-b border-slate-200 phd-reveal scroll-mt-16">
          <div className="max-w-3xl">
            <div className="text-xs font-mono text-[#0A7A76] mb-2">04 · The semantic layer</div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2A44] mb-4">
              Why knowledge graphs and ontologies?
            </h2>
            <p className="text-base text-[#0F2A44]/90 leading-relaxed">
              Radiology reports are packed with negations (“no pneumothorax”), synonyms, and
              anatomical hierarchies. Treating a report as a flat bag of words makes it easy for an
              AI to highlight a disease that the doctor explicitly ruled out—or to confuse left and
              right.
            </p>
          </div>

          <Figure7KnowledgeGraph />
          <Figure8BeforeAfter />

          <div className="mt-8 max-w-3xl rounded-xl border border-slate-200 bg-[#F7F9FB] p-5">
            <div className="text-xs font-mono text-[#0A7A76] mb-1.5">
              Ontologies &amp; international collaboration
            </div>
            <p className="text-sm sm:text-base text-[#0F2A44]/90 leading-relaxed">
              Ontologies used or planned: <strong>UMLS</strong>, <strong>SNOMED CT</strong>, and{' '}
              <strong>RadLex</strong>. With Prof. Marta Sabou and Prof. Fajar J. Ekaputra at the
              Institute for Data, Process and Knowledge Management, WU Vienna (Austria), I will
              work on the{' '}
              <strong>
                automatic construction of ontology-grounded knowledge graphs from radiology reports
              </strong>{' '}
              and rule-based consistency checks—for example, flagging a heatmap that lights up the
              right lung when the report says “left”. A two-month research visit is planned for
              April to May 2027 (tentative).
            </p>
          </div>
        </section>

        {/* =====================================================================
         * 6. WILL IT WORK IN OTHER HOSPITALS? (GENERALISATION)
         * =================================================================== */}
        <section id="generalisation" className="py-14 sm:py-16 border-b border-slate-200 phd-reveal scroll-mt-16">
          <div className="max-w-3xl">
            <div className="text-xs font-mono text-[#0A7A76] mb-2">05 · Across hospitals</div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2A44] mb-4">
              Will it work in other hospitals?
            </h2>
            <p className="text-base text-[#0F2A44]/90 leading-relaxed">
              An AI that only works in one hospital is not useful. To measure{' '}
              <TermTooltip termKey="generalisation">generalisation</TermTooltip>, I test my models
              on collections from different hospitals and countries—each pairing chest X-ray images
              with written medical text (reports or sentences).
            </p>
          </div>

          <Figure9Datasets />
        </section>

        {/* =====================================================================
         * 7. A LITTLE HELP FROM DOCTORS (SMART ANNOTATION)
         * =================================================================== */}
        <section id="active-learning" className="py-14 sm:py-16 border-b border-slate-200 phd-reveal scroll-mt-16">
          <div className="max-w-3xl">
            <div className="text-xs font-mono text-[#0A7A76] mb-2">06 · Smart annotation</div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2A44] mb-4">
              A little help from doctors
            </h2>
            <p className="text-base text-[#0F2A44]/90 leading-relaxed">
              Fully annotation-free learning is the ideal starting point, but a small set of boxes
              drawn by experts—chosen cleverly—may deliver a large boost. This strategy is called{' '}
              <TermTooltip termKey="active learning">active learning</TermTooltip>: the AI picks
              the cases it is most unsure about and asks a doctor to label only those.
            </p>
          </div>

          <Figure10ActiveLearning />
        </section>

        {/* =====================================================================
         * 8. ROADMAP ("Where is this going?")
         * =================================================================== */}
        <section id="roadmap" className="py-14 sm:py-16 border-b border-slate-200 phd-reveal scroll-mt-16">
          <div className="max-w-3xl">
            <div className="text-xs font-mono text-[#0A7A76] mb-2">07 · Timeline &amp; open questions</div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2A44] mb-4">
              Where is this going?
            </h2>
            <p className="text-base text-[#0F2A44]/90 leading-relaxed">
              From October 2023 to planned thesis submission in October 2027, the project moves
              from visual precision to ontology-grounded reasoning and real-world hospital testing.
            </p>
          </div>

          <Figure11Roadmap />

          {/* Three open questions box */}
          <div className="mt-8 rounded-xl border border-slate-200 bg-[#F7F9FB] p-5 sm:p-6">
            <h3 className="font-editorial text-xl font-semibold text-[#0F2A44] mb-4">
              Three open questions I am working on
            </h3>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <li className="rounded-lg bg-white border border-slate-200 p-4">
                <div className="font-mono text-xs font-semibold text-[#0A7A76] mb-1.5">
                  Question 01
                </div>
                <p className="text-sm text-[#0F2A44] leading-relaxed">
                  Does it work reliably across different hospitals and datasets?
                </p>
              </li>
              <li className="rounded-lg bg-white border border-slate-200 p-4">
                <div className="font-mono text-xs font-semibold text-[#0A7A76] mb-1.5">
                  Question 02
                </div>
                <p className="text-sm text-[#0F2A44] leading-relaxed">
                  Is zero annotation best, or a few smart annotations combined with
                  annotation-free learning?
                </p>
              </li>
              <li className="rounded-lg bg-white border border-slate-200 p-4">
                <div className="font-mono text-xs font-semibold text-[#0A7A76] mb-1.5">
                  Question 03
                </div>
                <p className="text-sm text-[#0F2A44] leading-relaxed">
                  How much can ontologies and knowledge graphs improve grounding?
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* =====================================================================
         * 9. TECHNICAL DETAILS (COLLAPSIBLE ACCORDION, CLOSED BY DEFAULT)
         * =================================================================== */}
        <section id="technical-details" className="py-14 sm:py-16 border-b border-slate-200 scroll-mt-16">
          <div className="rounded-xl border border-slate-200 bg-[#F7F9FB] overflow-hidden">
            <button
              id="tech-toggle-btn"
              type="button"
              onClick={() => setTechOpen((prev) => !prev)}
              aria-expanded={techOpen}
              aria-controls="technical-details-panel"
              className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-slate-100/70 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0E9F9A]"
            >
              <div>
                <div className="text-xs font-mono text-[#0A7A76] mb-1">
                  08 · For AI &amp; ML researchers · Optional
                </div>
                <h2 className="font-editorial text-2xl font-semibold text-[#0F2A44]">
                  Technical details
                </h2>
                <p className="mt-1 text-sm text-[#465E73]">
                  Model architectures, metrics, statistical testing, and negative results.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#0A7A76] whitespace-nowrap shrink-0">
                <span id="tech-toggle-label">{techOpen ? 'Hide' : 'Expand'}</span>
                <svg
                  id="tech-toggle-chevron"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`w-5 h-5 transition-transform duration-200 ${
                    techOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </button>

            <div
              id="technical-details-panel"
              className={`${techOpen ? '' : 'phd-hidden '}px-5 sm:px-6 pb-6 pt-2 border-t border-slate-200 bg-white`}
            >
              <ul className="divide-y divide-slate-100">
                {TECHNICAL_BULLETS.map((item) => (
                  <li key={item.label} className="py-3.5 text-sm leading-relaxed text-[#0F2A44]/90">
                    <strong className="font-semibold text-[#0F2A44]">{item.label}:</strong>{' '}
                    <span className="tabular-nums">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* =====================================================================
         * 10. PUBLICATIONS
         * =================================================================== */}
        <section id="publications" className="py-14 sm:py-16 border-b border-slate-200 phd-reveal scroll-mt-16">
          <div className="max-w-3xl mb-6">
            <div className="text-xs font-mono text-[#0A7A76] mb-2">09 · Research outputs</div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2A44]">
              Publications
            </h2>
          </div>

          <ol className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {PUBLICATIONS.map((pub) => {
              const statusColor =
                pub.status === 'Published'
                  ? 'text-[#0A7A76]'
                  : pub.status === 'Under review'
                  ? 'text-[#9A3412]'
                  : 'text-[#465E73]';

              return (
                <li key={pub.id} className="py-5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                  <div className="sm:w-32 shrink-0 flex items-baseline gap-2 text-xs font-mono">
                    <span className="text-[#465E73] tabular-nums">0{pub.id}</span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className={`font-semibold ${statusColor}`}>{pub.status}</span>
                  </div>
                  <div className="flex-1 space-y-1">
                    <h3 className="font-editorial text-base sm:text-lg font-semibold text-[#0F2A44] leading-snug">
                      {pub.title}
                    </h3>
                    {pub.authors && (
                      <p className="text-xs sm:text-sm text-[#465E73]">{pub.authors}</p>
                    )}
                    <p className="text-xs sm:text-sm text-[#465E73]">
                      {pub.venue}
                      {pub.placeholder && (
                        <>
                          {' '}
                          <span className="font-mono text-xs text-[#9A3412]">
                            {pub.placeholder}
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* =====================================================================
         * 11. GLOSSARY (2 to 3 columns)
         * =================================================================== */}
        <section id="glossary" className="py-14 sm:py-16 border-b border-slate-200 phd-reveal scroll-mt-16">
          <div className="max-w-3xl mb-6">
            <div className="text-xs font-mono text-[#0A7A76] mb-2">10 · Plain-language guide</div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2A44]">
              Glossary
            </h2>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GLOSSARY_LIST.map((item) => (
              <div
                key={item.term}
                className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-4 flex flex-col justify-between"
              >
                <div>
                  <dt className="font-editorial text-base font-semibold text-[#0F2A44] mb-1.5">
                    {item.term}
                  </dt>
                  <dd className="text-xs sm:text-sm text-[#0F2A44]/85 leading-relaxed">
                    {item.definition}
                  </dd>
                </div>
                {item.example && (
                  <dd className="mt-2.5 pt-2 border-t border-slate-200/80 text-xs text-[#465E73] leading-snug">
                    <span className="font-medium text-[#0A7A76]">Example:</span> {item.example}
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </section>

        {/* =====================================================================
         * 12. FAQ (ACCORDION)
         * =================================================================== */}
        <section id="faq" className="py-14 sm:py-16 phd-reveal scroll-mt-16">
          <div className="max-w-3xl mb-6">
            <div className="text-xs font-mono text-[#0A7A76] mb-2">11 · Common questions</div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2A44]">
              Frequently asked questions
            </h2>
          </div>

          <div className="max-w-3xl divide-y divide-slate-200 border-t border-b border-slate-200">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    data-faq-btn={idx}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E9F9A]"
                  >
                    <span className="font-editorial text-base sm:text-lg font-semibold text-[#0F2A44]">
                      {item.question}
                    </span>
                    <svg
                      data-faq-chevron={idx}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`w-5 h-5 text-[#0A7A76] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                  <div
                    id={`faq-panel-${idx}`}
                    data-faq-panel={idx}
                    className={`${isOpen ? '' : 'phd-hidden '}pb-4 pr-8 text-sm sm:text-base text-[#465E73] leading-relaxed`}
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* =====================================================================
       * 13. FOOTER
       * =================================================================== */}
      <footer className="border-t border-slate-200 bg-[#F7F9FB] mt-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 text-xs sm:text-sm text-[#465E73] space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <div className="font-editorial text-base font-semibold text-[#0F2A44]">
                Md Tahsir Ahmed Munna
              </div>
              <div>LIAAD, INESC TEC · FCUP, University of Porto, Portugal</div>
              <div>
                Supervisors: Prof. Alípio Jorge (University of Porto / INESC TEC) and Dr. Nuno
                Guimarães (INESC TEC)
              </div>
              <div>
                Collaboration: Prof. Marta Sabou &amp; Prof. Fajar J. Ekaputra · Institute for
                Data, Process and Knowledge Management, WU Vienna, Austria
              </div>
            </div>

            <div className="space-y-2 md:text-right">
              <div className="font-mono text-xs text-[#9A3412]">[PLACEHOLDER: contact email]</div>
              <div className="font-mono text-xs text-[#9A3412]">
                [PLACEHOLDER: Google Scholar / LinkedIn / GitHub / ORCID]
              </div>
              <div className="pt-2 flex md:justify-end items-center gap-4 text-xs">
                <a
                  href="index.html"
                  className="font-medium text-[#0A7A76] hover:text-[#0F2A44] underline underline-offset-4"
                >
                  Back to Main Portfolio
                </a>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>Last updated: November 2026</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PhdProjectApp;
