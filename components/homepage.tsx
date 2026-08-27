import {
  ArrowRight,
  Binoculars,
  Check,
  Gauge,
  Handshake,
  MonitorSmartphone,
  MousePointer2,
  Star,
  Target,
} from "lucide-react";
import { FaqAccordion } from "@/components/faq-accordion";
import { Navbar } from "@/components/navbar";
import { LoopingRail, ServiceMarquee } from "@/components/motion-primitives";
import { Reveal } from "@/components/reveal";
import {
  audienceCards,
  faqs,
  footerColumns,
  heroGallery,
  heroProof,
  impactPills,
  logoItems,
  pricingPlans,
  problemCards,
  promoItems,
  reviews,
  solutionCards,
  solutionStats,
  workCategories,
  workItems,
  workStats,
} from "@/lib/site-data";

const problemIcons = [Binoculars, Target, Gauge] as const;
const solutionIcons = [MousePointer2, Handshake, Gauge] as const;
const audienceIcons = [Target, MonitorSmartphone, MousePointer2] as const;

export function Homepage() {
  return (
    <div className="min-w-0 overflow-x-hidden bg-[color:var(--page)] text-[color:var(--foreground)]">
      <TopStrip />
      <main className="pt-10">
        <HeroSection />
        <TrustBandSection />
        <ProblemSection />
        <SolutionSection />
        <FitSection />
        <ImpactSection />
        <WorkSection />
        <ReviewsSection />
        <PricingSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
    </div>
  );
}

function TopStrip() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 h-10 overflow-hidden bg-[color:var(--surface-dark)] text-white">
      <div className="content-shell flex h-full items-center justify-center gap-7 whitespace-nowrap text-[0.78rem] font-semibold tracking-[-0.025em] sm:text-[0.84rem]">
        {promoItems.map((item, index) => (
          <span
            key={item}
            className={index === 0 ? "hidden sm:inline" : index === 2 ? "hidden md:inline" : "inline"}
          >
            {item}
          </span>
        ))}
        <a href="#book-call" className="underline underline-offset-4">
          Learn more
        </a>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section id="top" className="bg-[color:var(--hero)] pt-1" aria-labelledby="hero-heading">
      <Navbar />
      <div className="content-shell pb-20 pt-20 text-center sm:pb-24 sm:pt-24">
        <div className="mx-auto max-w-[60rem]">
          <Reveal y={18} scale={0.99}><ProofLine /></Reveal>
          <Reveal delay={0.06} y={24}>
            <h1
              id="hero-heading"
              className="mx-auto mt-8 max-w-[15ch] text-[clamp(3rem,6.1vw,5.4rem)] font-semibold leading-[0.91] tracking-[-0.075em]"
            >
              <span className="block">Design subscription</span>
              <span className="block">for teams that ship.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12} y={20}>
            <p className="mx-auto mt-8 max-w-[43rem] text-[1rem] leading-7 text-[color:var(--foreground)]/76 sm:text-[1.16rem]">
              Queue unlimited design requests. We deliver them one by one, without
              the cost and delay of hiring.
            </p>
          </Reveal>
          <Reveal delay={0.18} y={16} className="mt-9 flex flex-col items-center gap-3">
            <PrimaryCta href="#book-call">Book a call with Dimitri</PrimaryCta>
            <p className="text-[0.9rem] font-medium text-[color:var(--foreground)]/64">
              Available <span className="text-[#12b76a]">●</span> 2 spots left this month
            </p>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.06} className="full-bleed overflow-hidden">
        <LoopingRail
          className="hero-media-loop"
          direction="left"
          duration={38}
          label="Selected design work"
        >
          {heroGallery.map((item) => (
            <MediaPlaceholder key={item.title} tone={item.palette} className="aspect-[1.34/0.72]" />
          ))}
        </LoopingRail>
      </Reveal>
    </section>
  );
}

function TrustBandSection() {
  return (
    <section className="full-bleed rounded-b-[var(--radius-section)] bg-[color:var(--hero)] px-6 pb-16 pt-14 shadow-[0_35px_55px_rgba(36,31,52,0.08)] sm:pb-20">
      <Reveal className="content-shell">
        <p className="text-center text-[1rem] font-medium text-[color:var(--foreground)]/72">
          70+ innovative companies trust us
        </p>
        <div className="mt-9 grid grid-cols-2 items-center gap-x-7 gap-y-7 text-center sm:grid-cols-4 lg:grid-cols-8">
          {logoItems.map((item) => (
            <span key={item} className="text-[0.95rem] font-semibold tracking-[-0.025em] text-[color:var(--foreground)]/48">
              {item}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function ProblemSection() {
  return (
    <section className="section-space" aria-labelledby="problem-heading">
      <div className="content-shell">
        <SectionHeading
          title={<>More traffic will not fix a site people do not understand.</>}
          copy="Visitors leave when the offer is vague, the brand feels forgettable, or the page gives them no clear next step."
          id="problem-heading"
        />
        <div className="mx-auto mt-12 grid max-w-[78rem] gap-5 md:grid-cols-3">
          {problemCards.map((card, index) => {
            const Icon = problemIcons[index];
            return (
              <Reveal interactive key={card.title} delay={index * 0.04} className="motion-surface surface-card bg-[color:var(--hero)] p-7 sm:p-8">
                <Icon className="h-8 w-8" strokeWidth={1.65} />
                <h3 className="mt-5 text-[1.1rem] font-semibold tracking-[-0.035em]">{card.title}</h3>
                <p className="mt-4 text-[0.98rem] leading-7 text-[color:var(--foreground)]/68">{card.copy}</p>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-10 text-center">
          <PrimaryCta href="#book-call">Get your 30-min audit</PrimaryCta>
        </Reveal>
      </div>
    </section>
  );
}

function SolutionSection() {
  return (
    <section className="pb-24 sm:pb-28" aria-labelledby="solution-heading">
      <div className="content-shell">
        <Reveal className="section-panel bg-[color:var(--warm-panel)] px-6 py-16 sm:px-10 sm:py-20 lg:px-20">
          <SectionHeading
            title={<>One subscription. A dependable stream of design.</>}
            copy="Send a request, review the work, and move on to the next. The process stays simple while the output keeps moving."
            id="solution-heading"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {solutionCards.map((card, index) => {
              const Icon = solutionIcons[index];
              return (
                <Reveal interactive key={card.title} delay={index * 0.04} className="motion-surface surface-card bg-white p-7 sm:p-8">
                  <Icon className="h-8 w-8" strokeWidth={1.65} />
                  <h3 className="mt-5 text-[1.1rem] font-semibold tracking-[-0.035em]">{card.title}</h3>
                  <p className="mt-4 text-[0.98rem] leading-7 text-[color:var(--foreground)]/68">{card.copy}</p>
                </Reveal>
              );
            })}
          </div>
          <div className="mx-auto mt-12 grid max-w-[42rem] grid-cols-3 gap-4 text-center">
            {solutionStats.map((stat) => (
              <div key={stat.value}>
                <p className="tabular text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.065em] text-[color:var(--accent-strong)]">{stat.value}</p>
                <p className="mx-auto mt-2 max-w-[9rem] text-[0.8rem] leading-4 text-[color:var(--foreground)]/62">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <PrimaryCta href="#book-call">Book a call with Dimitri</PrimaryCta>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FitSection() {
  return (
    <section id="help" className="soft-grid section-space pt-16" aria-labelledby="fit-heading">
      <div className="content-shell relative">
        <SectionHeading
          title={<>We may be a good match.</>}
          copy="The subscription works best when good ideas are already waiting to be designed."
          id="fit-heading"
        />
        <Reveal className="mt-12 overflow-hidden rounded-[var(--radius-card)] border border-[color:var(--line)] bg-white shadow-[0_26px_55px_rgba(49,38,82,0.10)]">
          <div className="grid lg:grid-cols-3">
            {audienceCards.map((card, index) => {
              const Icon = audienceIcons[index];
              return (
                <article key={card.title} className="flex flex-col border-b border-[color:var(--line)] p-8 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0">
                  <Icon className="h-8 w-8" strokeWidth={1.65} />
                  <h3 className="mt-6 text-[1.25rem] font-semibold tracking-[-0.04em]">{card.title}</h3>
                  <p className="mt-5 text-[0.96rem] leading-7 text-[color:var(--foreground)]/68 lg:min-h-[7rem]">{card.intro}</p>
                  <p className="mt-5 text-[0.82rem] font-semibold text-[color:var(--accent-strong)]">{card.offerLabel}</p>
                  <ul className="mt-5 flex-1 space-y-4">
                    {card.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-[0.94rem] leading-6">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--accent-strong)]" strokeWidth={2} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <OutlineCta href="#book-call" className="mt-8 w-full">{card.cta}</OutlineCta>
                  <p className="mt-4 text-center text-[0.8rem] text-[color:var(--foreground)]/58">{card.note}</p>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ImpactSection() {
  return (
    <section className="full-bleed overflow-hidden py-16 sm:py-24" aria-label="Impact statistics">
      <Reveal>
        <LoopingRail
          className="impact-field"
          direction="right"
          duration={48}
          label="Design impact statistics"
        >
          {impactPills.map((pill, index) => (
            <div key={`${pill.value}-${pill.label}`} className={`impact-pill impact-pill-${index + 1} ${pill.tone}`}>
              <span className="tabular text-[clamp(2.8rem,6vw,5.8rem)] font-semibold leading-none tracking-[-0.075em]">{pill.value}</span>
              <span className="max-w-[14rem] text-[clamp(1.25rem,2.4vw,2.25rem)] font-medium leading-[0.9] tracking-[-0.05em]">{pill.label}</span>
            </div>
          ))}
        </LoopingRail>
      </Reveal>
    </section>
  );
}

function WorkSection() {
  return (
    <section id="work" className="section-space pb-16" aria-labelledby="work-heading">
      <div className="content-shell text-center">
        <Reveal className="mx-auto max-w-[52rem]">
          <h2 id="work-heading" className="section-title">We do not just design.<br />We help teams perform.</h2>
        </Reveal>
        <Reveal delay={0.04} className="mx-auto mt-10 grid max-w-[40rem] grid-cols-3 gap-5 text-left">
          {workStats.map((stat) => (
            <div key={stat.value} className="flex items-start gap-3">
              <p className="tabular text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-none tracking-[-0.06em] text-[color:var(--accent-strong)]">{stat.value}</p>
              <p className="max-w-[7rem] text-[0.74rem] leading-3.5">{stat.label}</p>
            </div>
          ))}
        </Reveal>
        <Reveal className="mt-10 flex flex-wrap justify-center gap-4">
          <PrimaryCta href="#book-call">Book a call</PrimaryCta>
          <OutlineCta href="#work-grid">See our work</OutlineCta>
        </Reveal>
      </div>

      <Reveal className="full-bleed mt-24 overflow-hidden border-y border-[color:var(--line)]">
        <ServiceMarquee items={workCategories} />
      </Reveal>

      <div id="work-grid" className="full-bleed overflow-hidden pt-5">
        <LoopingRail
          className="work-media-loop"
          direction="right"
          duration={44}
          label="Portfolio reel"
        >
          {workItems.slice(0, 4).map((item) => (
            <MediaPlaceholder key={item.title} tone={item.tone} className="aspect-[1.24/0.76]" />
          ))}
        </LoopingRail>
      </div>
    </section>
  );
}

function ReviewsSection() {
  return (
    <section id="reviews" className="section-space pt-20" aria-labelledby="reviews-heading">
      <div className="content-shell grid gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <p className="text-[0.82rem] font-semibold text-[color:var(--accent-strong)]">Reviews</p>
          <h2 id="reviews-heading" className="mt-7 max-w-[12ch] text-[clamp(2.8rem,5vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.07em]">{reviews[0].quote}</h2>
          <ReviewMeta review={reviews[0]} />
        </Reveal>
        <div className="space-y-10 pt-3">
          {reviews.slice(1).map((review, index) => (
            <Reveal key={review.author} delay={index * 0.04} className="border-t border-[color:var(--line-strong)] pt-7">
              <p className="max-w-[30rem] text-[1.35rem] leading-8 tracking-[-0.035em]">{review.quote}</p>
              <ReviewMeta review={review} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="pricing" className="soft-grid section-space" aria-labelledby="pricing-heading">
      <div className="narrow-shell relative">
        <SectionHeading title={<>Simple pricing.<br />No surprises.</>} copy="Choose a one-time launch or keep a senior designer in your corner every month." id="pricing-heading" />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {pricingPlans.map((plan, index) => (
            <Reveal interactive key={plan.name} delay={index * 0.04} className="motion-surface surface-card flex flex-col border border-[color:var(--line)] bg-white p-8 shadow-[0_24px_50px_rgba(49,38,82,0.10)]">
              <div className="min-h-[6.6rem]">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-[1.25rem] font-semibold tracking-[-0.04em]">{plan.name}</h3>
                  {plan.highlight ? <span className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-[color:var(--accent-strong)]">Popular</span> : null}
                </div>
                <p className="mt-2 text-[0.94rem] text-[color:var(--foreground)]/60">{plan.eyebrow}</p>
              </div>
              <p className="mt-2 flex items-end gap-1"><span className="tabular text-[3.1rem] font-semibold leading-none tracking-[-0.065em]">{plan.price}</span><span className="pb-1 text-[1.35rem] text-[color:var(--foreground)]/55">{plan.cadence}</span></p>
              <a href="#book-call" className={`control mt-8 inline-flex min-h-[3.5rem] items-center justify-center px-6 text-[1.05rem] font-semibold ${plan.highlight ? "bg-[color:var(--surface-dark)] text-white" : "border border-[color:var(--line-strong)]"}`}>{plan.cta}</a>
              <p className="mt-4 text-center text-[0.8rem] text-[color:var(--foreground)]/58">{plan.meta}</p>
              <ul className="mt-7 flex-1 space-y-3 border-t border-[color:var(--line)] pt-7">
                {plan.features.map((feature) => <li key={feature} className="flex items-start gap-3 text-[0.92rem] leading-6"><Check className="mt-1 h-4 w-4 shrink-0 text-[color:var(--accent-strong)]" strokeWidth={2} /><span>{feature}</span></li>)}
              </ul>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-[0.86rem] text-[color:var(--foreground)]/58">Payment secured by Stripe. Available 5 days/week via Slack.</p>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section id="faq" className="section-space pt-12" aria-labelledby="faq-heading">
      <div className="content-shell">
        <div className="section-panel overflow-hidden bg-[color:var(--surface-dark)] text-white lg:grid lg:grid-cols-[minmax(0,1.35fr)_25rem]">
          <Reveal className="p-8 sm:p-10 lg:p-12">
            <h2 id="faq-heading" className="sr-only">Frequently asked questions</h2>
            <FaqAccordion items={faqs} dark />
          </Reveal>
          <Reveal delay={0.04} className="flex flex-col border-t border-white/10 lg:border-l lg:border-t-0">
            <div className="portrait-placeholder flex min-h-[24rem] flex-1 items-end justify-center p-7">
              <span className="control border border-dashed border-white/28 px-7 py-12 text-[0.9rem] text-white/64">Portrait placeholder</span>
            </div>
            <div className="p-7 text-center">
              <h3 className="text-[1.45rem] font-semibold tracking-[-0.04em]">Can&apos;t find your answer?</h3>
              <p className="mt-2 text-[0.9rem] text-white/60">I&apos;m here to help.</p>
              <a href="#book-call" className="control mt-7 inline-flex min-h-[3.4rem] w-full items-center justify-center bg-white px-5 text-[1rem] font-semibold text-[color:var(--foreground)]">Book a call with Dimitri</a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FinalCtaSection() {
  return (
    <section id="book-call" className="final-gradient full-bleed min-h-[44rem] px-6 pb-10 pt-20 text-white" aria-labelledby="final-heading">
      <div className="content-shell">
        <Reveal className="text-center">
          <div className="brand-gem gem-float mx-auto h-12 w-12" />
          <p className="mt-9 text-[0.78rem] font-semibold tracking-[0.04em] text-white/70">The design partner for growing teams</p>
          <h2 id="final-heading" className="mx-auto mt-7 max-w-[15ch] text-[clamp(3rem,6.2vw,5.6rem)] font-semibold leading-[0.92] tracking-[-0.075em]">Your next request is just a click away.</h2>
          <a href="mailto:hello@louenes.design?subject=Let%27s%20talk" className="control mt-9 inline-flex min-h-[4rem] min-w-[19rem] items-center justify-center bg-white px-8 text-[1.35rem] font-semibold text-[color:var(--foreground)] shadow-[0_16px_34px_rgba(18,14,34,0.22)]">Come on... Let&apos;s talk!</a>
        </Reveal>
        <footer className="mt-24 grid gap-12 border-t border-white/22 pt-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <div className="inline-flex items-center gap-3 text-[1.8rem] font-semibold tracking-[-0.055em]"><span className="brand-gem h-6 w-6" />Louenes</div>
            <p className="mt-6 max-w-[21rem] text-[0.98rem] leading-7 text-white/76">Unlimited design for founders and fast-moving teams that need steady output without the hiring overhead.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <p className="text-[0.82rem] font-semibold text-white">{column.title}</p>
                <ul className="mt-4 space-y-2.5">{column.links.map((link) => <li key={link}><a href="#top" className="text-[0.9rem] text-white/72 hover:text-white">{link}</a></li>)}</ul>
              </div>
            ))}
          </div>
        </footer>
      </div>
    </section>
  );
}

function SectionHeading({ title, copy, id }: { title: React.ReactNode; copy: string; id: string }) {
  return (
    <Reveal className="mx-auto max-w-[52rem] text-center">
      <h2 id={id} className="section-title">{title}</h2>
      <p className="mx-auto mt-5 max-w-[44rem] text-[1rem] leading-7 text-[color:var(--foreground)]/68">{copy}</p>
    </Reveal>
  );
}

function ReviewMeta({ review }: { review: (typeof reviews)[number] }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3 text-[0.9rem] text-[color:var(--foreground)]/58">
      <span className="flex gap-1 text-[#ff8a2a]">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-3.5 w-3.5 fill-current" />)}</span>
      <span>{review.author}, {review.role}</span>
    </div>
  );
}

function ProofLine() {
  return (
    <div className="mx-auto flex flex-col items-center gap-2.5">
      <div className="flex -space-x-2">{["A", "B", "C", "D", "E"].map((label, index) => <span key={label} className={`inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[color:var(--hero)] text-[0.7rem] font-semibold text-white ${index % 2 === 0 ? "bg-[#324c72]" : "bg-[#a8675c]"}`}>{label}</span>)}</div>
      <div className="flex items-center gap-2.5 text-[0.9rem] text-[color:var(--foreground)]/70"><span className="flex gap-0.5 text-[#ff8a2a]">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-3.5 w-3.5 fill-current" />)}</span><span className="font-medium">{heroProof.text}</span></div>
    </div>
  );
}

function PrimaryCta({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className="control inline-flex min-h-[3.5rem] items-center justify-center gap-3 bg-[color:var(--surface-dark)] px-7 text-[1.05rem] font-semibold text-white shadow-[0_8px_16px_rgba(34,29,51,0.18)] hover:-translate-y-0.5"><span>{children}</span><span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#b96e62] text-[0.72rem]">D</span></a>
  );
}

function OutlineCta({ href, children, className = "" }: { href: string; children: string; className?: string }) {
  return (
    <a href={href} className={`control inline-flex min-h-[3.4rem] items-center justify-center gap-2 border border-[color:var(--line-strong)] px-5 text-[1rem] font-semibold hover:bg-[color:var(--hero)] ${className}`}><span>{children}</span><ArrowRight className="h-4 w-4" strokeWidth={1.8} /></a>
  );
}

function MediaPlaceholder({ tone, className = "" }: { tone: string; className?: string }) {
  return (
    <div className={`media-placeholder relative overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br ${tone} ${className}`}>
      <div className="media-placeholder-wash absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.32),transparent_34%),linear-gradient(120deg,transparent_38%,rgba(255,255,255,0.12)_48%,transparent_58%)]" />
      <div className="absolute inset-[8%] rounded-[calc(var(--radius-card)-5px)] border border-white/24" />
    </div>
  );
}
