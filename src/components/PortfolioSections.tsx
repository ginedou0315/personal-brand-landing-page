import { personalVideoCopy } from "@/lib/portfolio-copy";
import { portraitAsset, tindacoAsset, cvAsset } from "@/lib/site-assets";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  Code2,
  Copy,
  Database,
  Download,
  Github,
  Globe2,
  Handshake,
  Laptop,
  Linkedin,
  Mail,
  Network,
  Package,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { siteCopy } from "@/lib/site-pages";
import { Button } from "@/components/ui/button";
import { CrmDemo } from "@/components/CrmDemo";
import { ResumeSection } from "@/components/ResumeSection";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Certifications } from "@/components/Certifications";
import { GinnyChat } from "@/components/GinnyChat";
import {
  GITHUB,
  NETLIFY,
  ORIGINAL_SITE_SOURCE,
  SHECODES,
  TABLEAU,
  technicalSkills,
} from "@/lib/portfolio-content";
import {
  ginnyCopy,
  homeIntroCopy,
  languageSearch,
  languages,
  portfolioCopy,
  type Language,
} from "@/lib/portfolio-copy";

const EMAIL = "ginelle.doubek@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/ginelledoubek";
const capabilityIcons = [UsersRound, Database, Sparkles];

export function HomeHero({ lang }: { lang: Language }) {
  const c = portfolioCopy[lang];
  const home = homeIntroCopy[lang];
  return (
    <>
        <header id="top" className="brand-hero relative scroll-mt-24 ">
          <div className="page-width py-10 sm:py-14">
            <div className="hero-enter flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
              <p>{c.location}</p>
              <p className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary" />
                CRM / DATA / AI
              </p>
            </div>
            <div className="mt-9 grid items-center gap-9 sm:mt-12 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
              <div className="min-w-0">
                <p className="hero-enter max-w-2xl text-xs font-semibold text-primary">{c.role}</p>
                <h1 className="hero-enter hero-delay-1 mt-3 text-5xl leading-tight sm:text-7xl lg:text-6xl xl:text-8xl">
                  <span className="font-script font-normal name-gradient">Ginelle Doubek</span>
                </h1>
                <p className="hero-enter hero-delay-1 mt-4 max-w-3xl font-display text-2xl leading-snug sm:text-4xl">
                  {home.headline}
                </p>
                <p className="hero-enter hero-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  {home.experience}
                </p>
                <div className="hero-enter hero-delay-3 mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button
                    asChild
                    size="lg"
                    className="button-interactive h-auto whitespace-normal py-3.5"
                  >
                    <a href="#case-study">
                      {home.caseStudy}
                      <ArrowUpRight />
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="h-auto whitespace-normal py-3.5"
                  >
                    <a href={LINKEDIN} target="_blank" rel="noreferrer">
                      {c.connect}
                      <ArrowUpRight />
                    </a>
                  </Button>
                </div>
                <p className="mt-6 max-w-2xl text-xs leading-relaxed text-muted-foreground">
                  {home.availability}
                </p>
              </div>
              <div className="hero-enter hero-delay-2">
                <div className="portrait-frame">
                  <img
                    src={portraitAsset.url}
                    alt="Ginelle Doubek"
                    width="955"
                    height="1200"
                    className="portrait-image"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
                <p className="mt-3 text-center text-xs text-muted-foreground">{c.nickname}</p>
              </div>
            </div>
          </div>
          <div className="border-t border-border">
            <ul className="page-width grid gap-4 py-5 md:grid-cols-3">
              {home.skills.map(([title, description], index) => {
                const Icon = capabilityIcons[index] ?? Database;
                return (
                  <li key={title} className="rounded-lg border border-border bg-card p-5">
                    <Icon aria-hidden="true" className="mb-3 size-5 text-primary" />
                    <h2 className="font-display text-xl">{title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </header>
    </>
  );
}

export function HomeAbout({ lang }: { lang: Language }) {
  const home = homeIntroCopy[lang];
  const aboutLabel = siteCopy[lang].pages.about.label;
  return (
    <section id="about-me" aria-labelledby="home-about-title" className="scroll-mt-24 border-t border-border">
      <div className="page-width py-10 sm:py-14">
        <h2 id="home-about-title" className="section-heading">{aboutLabel}</h2>
        <div className="mt-5 grid gap-4 text-base leading-relaxed text-muted-foreground md:grid-cols-2 md:gap-10">
          <p>{home.story}</p>
          <p>{home.sports}</p>
        </div>
        <Link to="/about" search={{ lang }} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">
          {portfolioCopy[lang].storyKicker}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}

export function FeaturedCaseStudy({ lang }: { lang: Language }) {
  const home = homeIntroCopy[lang];
  return (
    <section id="case-study" aria-labelledby="case-study-title" className="scroll-mt-24 border-t border-border">
      <div className="page-width py-10 sm:py-14">
        <h2 id="case-study-title" className="section-heading">{home.caseTitle}</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{home.caseBody}</p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <Button asChild>
            <a href="https://gwelsnluxusringsizer.netlify.app/" target="_blank" rel="noreferrer">
              {home.demo}
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link to="/projects" search={{ lang }}>{home.projects}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function Capabilities({ lang }: { lang: Language }) {
  const c = portfolioCopy[lang];
  return (
    <>
        <section id="capabilities" className="scroll-mt-24 border-t border-border">
          <div className="page-width section-space">
            <p className="section-kicker">{c.capabilityKicker}</p>
            <h2 className="section-heading">{c.capabilityTitle}</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {c.capabilities.map(([title, text], i) => {
                const Icon = capabilityIcons[i] ?? Database;
                return (
                  <div key={title} className="border-t border-border pt-5">
                    <div className="flex items-center justify-between">
                      <Icon className="size-6 text-primary" />
                      <span className="text-xs text-muted-foreground">0{i + 1}</span>
                    </div>
                    <h3 className="mt-5 font-sans text-lg font-semibold">{title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                );
              })}
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-6">
              {c.strengths.map((strength) => (
                <li key={strength} className="flex items-center gap-2 text-xs">
                  <Check className="size-3 text-primary" />
                  {strength}
                </li>
              ))}
            </ul>
          </div>
        </section>
    </>
  );
}

export function GinnySection({ lang }: { lang: Language }) {
  const c = portfolioCopy[lang];
  return (
    <>
        <section id="ginny-ai" className="scroll-mt-24 border-y border-border bg-secondary/35">
          <div className="page-width section-space">
            <p className="section-kicker">{ginnyCopy[lang].kicker.replace(/^\d+ \/ /, "")}</p>
            <h2 className="section-heading">{siteCopy[lang].knowMore}</h2>
            <p className="mt-2 font-display text-xl text-primary">{ginnyCopy[lang].title}</p>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {ginnyCopy[lang].intro}
            </p>
            <p className="mb-8 mt-3 max-w-2xl text-xs leading-relaxed text-muted-foreground">
              {ginnyCopy[lang].privacy}
            </p>
            <div className="glow-panel"><GinnyChat lang={lang} /></div>
          </div>
        </section>
    </>
  );
}

export function TindaCoSection({ lang }: { lang: Language }) {
  const c = portfolioCopy[lang];
  return (
    <>
        <section id="tindaco" className="scroll-mt-24 border-y border-border bg-secondary/45">
          <div className="page-width section-space">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="section-kicker">{c.projectKicker}</p>
              <span className="flex items-center gap-2 text-xs font-medium text-primary">
                <span className="size-1.5 rounded-full bg-primary" />
                {c.prototype}
              </span>
            </div>
            <div className="mt-7 grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <div className="mb-6 aspect-[1310/460] w-full max-w-[19rem] overflow-hidden sm:max-w-[22rem]">
                  <img
                    src={tindacoAsset.url}
                    alt="TindaCo"
                    width="1448"
                    height="1086"
                    className="size-full object-cover object-center"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h2 className="text-5xl sm:text-6xl">
                  {c.projectTitle}
                  <span className="text-primary">.</span>
                </h2>
                <p className="mt-3 font-display text-xl">{c.projectTagline}</p>
                <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {c.projectIntro}
                </p>
              </div>
              <div className="project-diagram border-l-2 border-primary pl-6">
                <p className="text-xs font-semibold text-primary">{c.workflowTitle}</p>
                <ol className="mt-5 space-y-5">
                  {c.workflow.map((label, i) => {
                    const Icon = [Package, Network, UsersRound][i] ?? Package;
                    return (
                      <li key={label} className="flex items-center gap-4">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-md border border-border bg-background">
                          <Icon className="size-5 text-primary" />
                        </span>
                        <span className="text-sm font-medium">{label}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
            <div className="mt-12 grid gap-7 border-t border-border pt-7 md:grid-cols-3">
              {[
                [c.projectProblemTitle, c.projectProblem],
                [c.projectApproachTitle, c.projectApproach],
                [c.projectNowTitle, c.projectNow],
              ].map(([title, text]) => (
                <div key={title}>
                  <h3 className="font-sans text-sm font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
            <p className="mt-7 border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
              {c.projectFuture}
            </p>
          </div>
        </section>
    </>
  );
}

export function ProjectsSection({ lang }: { lang: Language }) {
  const c = portfolioCopy[lang];
  return (
    <>
        <section id="projects" className="scroll-mt-24">
          <div className="page-width section-space">
            <p className="section-kicker">{c.projectsKicker}</p>
            <h2 className="section-heading">{c.projectsTitle}</h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {c.projectsIntro}
            </p>
            <ProjectGrid lang={lang} />
          </div>
        </section>
    </>
  );
}

export function CrmDemoSection({ lang }: { lang: Language }) {
  const c = portfolioCopy[lang];
  return (
    <>
        <section id="crm-demo" className="scroll-mt-24 border-y border-border bg-secondary/35">
          <div className="page-width section-space">
            <p className="section-kicker">{c.demoKicker}</p>
            <h2 className="section-heading">{c.demoTitle}</h2>
            <p className="mb-7 mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {c.demoIntro}
            </p>
            <CrmDemo lang={lang} />
          </div>
        </section>
    </>
  );
}

export function StorySection({ lang }: { lang: Language }) {
  const c = portfolioCopy[lang];
  return (
    <>
        <section id="about" className="scroll-mt-24 border-y border-border bg-secondary/35">
          <div className="page-width section-space">
            <p className="section-kicker">{c.storyKicker}</p>
            <h2 className="section-heading">{c.storyTitle}</h2>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {c.backgroundText}
            </p>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {c.story.map(([title, text], i) => (
                <div key={title} className="border-t border-border pt-5">
                  <span className="font-display text-3xl text-primary">0{i + 1}</span>
                  <h3 className="mt-4 font-sans text-base font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
            <blockquote className="mt-12 border-l-2 border-primary pl-6 font-display text-2xl leading-relaxed text-primary sm:text-3xl">
              “{c.purpose}”
            </blockquote>
            <p className="mt-6 max-w-2xl text-xs italic leading-relaxed text-muted-foreground">
              “{c.mantra}”
            </p>
          </div>
        </section>
    </>
  );
}

export function DirectionSection({ lang }: { lang: Language }) {
  const c = portfolioCopy[lang];
  return (
    <>
        <section id="direction" className="border-y border-border bg-secondary/35">
          <div className="page-width section-space">
            <p className="section-kicker">{c.directionKicker}</p>
            <h2 className="section-heading">{c.directionTitle}</h2>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {c.directionText}
            </p>
            <div className="mt-9 grid gap-7 md:grid-cols-3">
              {c.values.map(([title, text]) => (
                <div key={title} className="border-t border-border pt-5">
                  <h3 className="font-sans text-sm font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 grid gap-9 border-t border-border pt-7 md:grid-cols-2">
              <div>
                <h3 className="font-sans text-sm font-semibold">{c.skillsTitle}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {technicalSkills.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border bg-background px-3 py-2 text-xs"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <h4 className="text-xs font-semibold">{c.languagesTitle}</h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {c.languageList.map(([level, language]) => (
                      <li key={language} className="flex items-center gap-2 text-xs">
                        <span className="rounded bg-secondary px-2 py-1 font-semibold text-primary">
                          {level}
                        </span>
                        <span className="text-muted-foreground">{language}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div>
                <h3 className="font-sans text-sm font-semibold">{c.learningTitle}</h3>
                <ul className="mt-4 space-y-3">
                  {c.learning.map((item) => (
                    <li
                      key={item}
                      className="border-l-2 border-accent pl-3 text-xs leading-relaxed text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}

export function PersonalSection({ lang }: { lang: Language }) {
  const c = portfolioCopy[lang];
  const personal = personalVideoCopy[lang];
  const videos = [
    { file: "tennis", label: c.tennis },
    { file: "cross-country-skiing", label: c.skiing },
    { file: "running-with-daniela", label: personal.running },
  ];
  return (
    <section className="border-t border-border">
      <div className="page-width section-space">
        <p className="section-kicker">{c.personalKicker}</p>
        <h2 className="mt-3 max-w-2xl text-2xl leading-snug sm:text-3xl">
          {c.personalTitle}
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground">
          {c.personalText} {personal.note}
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {videos.map(({ file, label }) => (
            <figure key={file} className="min-w-0">
              <div className="overflow-hidden rounded-2xl border border-border bg-black">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls={false}
                  disablePictureInPicture
                  preload="metadata"
                  poster={`/videos/${file}.jpg`}
                  aria-label={label}
                  className="aspect-square w-full object-cover object-center"
                >
                  <source src={`/videos/${file}.mp4`} type="video/mp4" />
                </video>
              </div>
              <figcaption className="mt-3 font-sans text-sm font-semibold text-primary">
                {label}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-8">
          <h3 className="font-sans text-sm font-semibold">{c.hobbiesTitle}</h3>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            {c.hobbies.map((hobby) => (
              <li key={hobby} className="text-sm text-muted-foreground">{hobby}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ResumeBlock({ lang }: { lang: Language }) {
  const c = portfolioCopy[lang];
  return (
    <>
        <section id="resume" className="scroll-mt-24">
          <div className="page-width section-space">
            <p className="section-kicker">{c.resumeKicker}</p>
            <h2 className="section-heading">{c.resumeTitle}</h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {c.resumeIntro}
            </p>
            <Button asChild variant="outline" className="mb-8 mt-5">
              <a
                href={cvAsset.url}
                download="Ginelle_Doubek_Website_CV.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <Download />
                {c.downloadCv}
              </a>
            </Button>
            <ResumeSection lang={lang} />
          </div>
        </section>
    </>
  );
}

export function CertificationsSection({ lang }: { lang: Language }) {
  const c = portfolioCopy[lang];
  return (
    <>
        <section id="certifications" className="scroll-mt-24">
          <div className="page-width section-space">
            <p className="section-kicker">{c.certificationKicker}</p>
            <h2 className="section-heading">{c.certificationTitle}</h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {c.certificationIntro}
            </p>
            <Certifications lang={lang} />
          </div>
        </section>
    </>
  );
}

export function ContactSection({ lang }: { lang: Language }) {
  const c = portfolioCopy[lang];
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  useEffect(() => {
    if (copyState === "idle") return;
    const timeout = window.setTimeout(() => setCopyState("idle"), 2400);
    return () => window.clearTimeout(timeout);
  }, [copyState]);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  };
  return (
    <>
        <section id="contact" className="scroll-mt-24 border-t border-border bg-secondary/50">
          <div className="page-width section-space">
            <p className="section-kicker">{siteCopy[lang].pages.contact.label}</p>
            <h2 className="section-heading">{c.contactTitle}</h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {c.contactText}
            </p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {[
                [c.hiring, c.hiringText],
                [c.collaboration, c.collaborationText],
              ].map(([title, text], i) => (
                <div key={title} className="border-t border-border pt-5">
                  {i === 0 ? (
                    <BriefcaseBusiness className="size-5 text-primary" />
                  ) : (
                    <Handshake className="size-5 text-primary" />
                  )}
                  <h3 className="mt-3 font-sans text-base font-semibold">{title}</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                    {text}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-auto whitespace-normal py-3.5">
                <a href={LINKEDIN} target="_blank" rel="noreferrer">
                  <Linkedin />
                  {c.connect}
                  <ArrowUpRight />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-auto whitespace-normal py-3.5"
              >
                <a href={`mailto:${EMAIL}`}>
                  <Mail />
                  {c.email}
                </a>
              </Button>
            </div>
            <div className="mt-8">
              <h3 className="text-xs font-semibold">{c.profilesTitle}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button asChild variant="outline" size="sm">
                  <a href={GITHUB} target="_blank" rel="noreferrer">
                    <Github />
                    GitHub
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a href={TABLEAU} target="_blank" rel="noreferrer">
                    <BarChart3 />
                    Tableau
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a href={SHECODES} target="_blank" rel="noreferrer">
                    <Laptop />
                    SheCodes
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a href={NETLIFY} target="_blank" rel="noreferrer">
                    <Globe2 />
                    Netlify
                  </a>
                </Button>
                <Button asChild variant="ghost" size="sm">
                  <a href={ORIGINAL_SITE_SOURCE} target="_blank" rel="noreferrer">
                    <Code2 />
                    {c.sourceCode}
                  </a>
                </Button>
              </div>
            </div>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <span className="text-xs font-semibold">Ginelle Doubek</span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${EMAIL}`}
                  className="break-all text-xs text-muted-foreground hover:text-primary"
                >
                  {EMAIL}
                </a>
                <Button variant="ghost" size="sm" onClick={copyEmail} aria-live="polite">
                  {copyState === "copied" ? <Check /> : <Copy />}
                  {copyState === "copied" ? c.copied : copyState === "error" ? c.copyError : c.copy}
                </Button>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
