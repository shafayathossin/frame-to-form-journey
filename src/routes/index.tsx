import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowRight, ArrowLeft, Menu, X, Quote, ChefHat, Clock3, Layers, Play, Radio, Plus, Minus, Check, ChevronDown, ShieldCheck, Search, LoaderCircle, Upload, UserRound, MapPin, FileCheck2, AlertCircle, Maximize2 } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { allowAutomaticPlayback, kitchenAdvanceMs, mostVisibleVideo } from "@/lib/media-playback";
import capturedCSS from "../styles/site.css?raw";
import modernCSS from "../styles/home.css?raw";
import brandLogo from "@/assets/bca-logo-transparent.png";
import { useServerFn } from "@tanstack/react-start";
import { courseInquirySchema, inquiryCourses } from "@/lib/course-inquiry";
import { submitCourseInquiry } from "@/lib/course-inquiry.functions";
import { academyContact, academySchedule, courseCatalog, courseBenefits, commonOrientation, careerSupport, formatCourseFee } from "@/lib/academy-info";
import { registrationSchema, certificateLookupSchema, studentCertificateLookupSchema, photoIssue } from "@/lib/student-services";
import { submitRegistration, verifyCertificate, verifyStudentCertificate } from "@/lib/student-services.functions";
import brandBanner from "@/assets/bca-hero-banner.jpg.asset.json";
import { studentCookingVideos, studentPhotos, type StudentMedia } from "@/lib/student-media";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Bangladesh Chef Academy — Professional Culinary Training" },
    { name: "description", content: "One-month hands-on chef courses in Sylhet: Sushi, Continental, Italian Pizza, and Baking & Pastry. Fees from ৳15,000. Admissions open at Bangladesh Chef Academy." },
    { property: "og:title", content: "Bangladesh Chef Academy — Professional Culinary Training" },
    { property: "og:description", content: "Explore hands-on culinary courses and training at Bangladesh Chef Academy." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: {  } } },
  component: Index,
});

function Index() {
  useImportedLayout();
  useAcademyMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [registrationCourse, setRegistrationCourse] = useState<string | null>(null);
  useEffect(() => {
    const enroll = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest('[data-enroll]') : null;
      if (!target) return;
      event.preventDefault();
      setMenuOpen(false);
      setRegistrationCourse(target.getAttribute('data-enroll') || '');
    };
    document.addEventListener('click', enroll);
    return () => document.removeEventListener('click', enroll);
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); document.querySelector<HTMLButtonElement>('[aria-controls="mobile-menu"]')?.focus(); } };
    document.addEventListener("keydown", close);
    return () => { document.body.style.overflow = previous; document.removeEventListener("keydown", close); };
  }, [menuOpen]);
  return (
    <div className="academy-home">
      <style>{capturedCSS}</style>
      <style>{modernCSS}</style>
      <ImportedAsideEditWithLovable />
      <AcademyHeader menuOpen={menuOpen} toggleMenu={() => setMenuOpen(value => !value)} closeMenu={() => setMenuOpen(false)} />
      <main>
        <AcademyHero />
        <AcademyBrandBanner />
        <AcademyFacts />
        <AcademyCourses />
        <AcademyCourseIncludes />
        <AcademyKitchen />
        <AcademyLive />
        <AcademyEnrollment />
        <AcademyReviews />
        <AcademyFAQ />
        <AcademyCertificateVerification />
        <ImportedSectionVisitTheKitchenAsk />
      </main>
      <ImportedFooter />
      <AcademyRegistration course={registrationCourse} close={() => setRegistrationCourse(null)} />
      <section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" />
    </div>
  );
}

function ImportedAsideEditWithLovable() {
  return (
    <aside className="[will-change:transform,opacity]" id="lovable-badge" role="complementary" dir="ltr" lang="en" aria-label="Edit with Lovable"><a aria-label="Edit with Lovable" href="https://lovable.dev/projects/lovp_5gsat0ed6y9pgrm7tprchqhx8e?utm_source=lovable-badge" id="lovable-badge-cta" rel="noopener nofollow" target="_blank">{"\n\t\t"}<span id="lovable-badge-text">Edit with</span>{"\n\t\t"}<span id="lovable-badge-logo"><svg xmlns="http://www.w3.org/2000/svg" width="52" height="16" fill="none" viewBox="0 0 52 16">{"\n  "}<path fill="#FCFBF8" fillRule="evenodd" d="M20.318 5.25c.643 0 1.206.14 1.69.418a2.81 2.81 0 0 1 1.118 1.191c.266.513.4 1.115.4 1.807s-.134 1.296-.4 1.812a2.81 2.81 0 0 1-1.118 1.193c-.484.278-1.047.418-1.69.418s-1.208-.14-1.695-.418a2.85 2.85 0 0 1-1.125-1.193c-.262-.516-.393-1.12-.393-1.812s.131-1.294.393-1.807a2.848 2.848 0 0 1 1.125-1.191c.487-.279 1.052-.418 1.695-.418Zm0 1.425c-.27 0-.504.076-.7.228-.193.147-.34.37-.443.67-.102.295-.153.66-.153 1.093 0 .435.05.801.153 1.1.102.3.25.524.443.676.196.147.43.22.7.22.27 0 .502-.073.694-.22.193-.152.341-.375.443-.67.103-.299.153-.667.153-1.106 0-.65-.112-1.145-.337-1.481a1.08 1.08 0 0 0-.953-.51ZM32.7 5.25c.61 0 1.127.1 1.549.3.422.197.74.48.953.849.217.368.325.809.325 1.32v2.704c0 .29.02.562.062.812.044.245.108.4.19.466V12h-1.935a5.895 5.895 0 0 1-.105-.684 7.745 7.745 0 0 1-.02-.228 2.293 2.293 0 0 1-.151.203c-.205.242-.47.437-.793.584-.32.143-.685.215-1.094.215-.406 0-.77-.08-1.094-.24a1.845 1.845 0 0 1-.756-.682 1.984 1.984 0 0 1-.27-1.045c0-.606.178-1.069.535-1.388.356-.324.87-.534 1.542-.633l1.125-.16c.225-.032.403-.074.534-.123a.622.622 0 0 0 .288-.196.549.549 0 0 0 .093-.327.65.65 0 0 0-.11-.367.702.702 0 0 0-.32-.27c-.14-.07-.31-.105-.51-.105-.32 0-.576.083-.768.251-.193.164-.298.39-.314.676h-1.923c.016-.434.147-.82.393-1.155.25-.34.596-.604 1.039-.792.442-.189.954-.283 1.535-.283Zm.99 3.498a.98.98 0 0 1-.215.14 2.49 2.49 0 0 1-.584.178l-.473.092c-.315.061-.553.156-.713.283-.155.127-.233.305-.233.534 0 .23.084.412.252.547.168.135.383.203.645.203s.494-.058.694-.173c.201-.118.355-.282.461-.49.11-.21.166-.448.166-.714v-.6Zm4.526-2.375c.065-.125.138-.243.221-.349.197-.25.437-.44.719-.571.282-.135.6-.203.952-.203.528 0 .988.138 1.377.412.389.275.688.67.896 1.186.21.512.314 1.12.314 1.824 0 .7-.107 1.309-.32 1.825-.213.512-.518.906-.915 1.18-.393.275-.854.412-1.383.412-.352 0-.667-.062-.946-.184a1.832 1.832 0 0 1-.7-.554 2.2 2.2 0 0 1-.234-.383V12h-1.843V3h1.862v3.373Zm1.284.296c-.274 0-.51.085-.707.253-.192.163-.338.397-.436.7a3.376 3.376 0 0 0-.148 1.05c0 .406.05.759.148 1.058.098.299.243.53.436.694.197.164.433.246.707.246.279 0 .512-.082.7-.246.193-.164.336-.395.43-.694.099-.3.148-.652.148-1.058 0-.405-.05-.757-.147-1.056-.095-.299-.238-.53-.43-.694a1.015 1.015 0 0 0-.7-.253Zm9.416-1.419c.602 0 1.136.131 1.604.393.466.262.829.643 1.086 1.143.263.5.394 1.097.394 1.794 0 .25-.002.449-.006.596H47.51c.018.288.071.538.164.75a1.3 1.3 0 0 0 .491.596c.214.13.465.196.757.196.319 0 .583-.082.792-.246.209-.167.34-.403.393-.706h1.862a2.48 2.48 0 0 1-.485 1.235 2.54 2.54 0 0 1-1.051.805c-.439.188-.949.283-1.53.283-.655 0-1.225-.125-1.708-.375a2.672 2.672 0 0 1-1.13-1.143c-.267-.508-.4-1.137-.4-1.887 0-.712.14-1.327.418-1.843a2.86 2.86 0 0 1 1.155-1.186c.491-.27 1.051-.405 1.678-.405Zm-.044 1.345c-.274 0-.516.068-.725.203a1.29 1.29 0 0 0-.479.59 2.045 2.045 0 0 0-.132.498h2.562a1.873 1.873 0 0 0-.138-.602 1.061 1.061 0 0 0-.418-.516 1.243 1.243 0 0 0-.67-.173Z" clipRule="evenodd" />{"\n  "}<path fill="#FCFBF8" d="m26.605 9.995 1.342-4.566h1.924L27.628 12h-2.07l-2.33-6.57h1.98l1.397 4.565Zm-13.013.143h2.256c1.632 0 1.421 1.837 1.418 1.861h-5.603V3h1.93v7.138Zm31.516 1.861h-1.862V3h1.862v8.999Z" />{"\n  "}<path fill="url(#a)" fillRule="evenodd" d="M2.7 3c1.492 0 2.7 1.192 2.7 2.663v1.012h.9c1.49 0 2.7 1.192 2.7 2.662S7.791 12 6.3 12H0V5.663C0 4.193 1.209 3 2.7 3Z" clipRule="evenodd" />{"\n  "}<defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="matrix(-1.54236 7.07838 -10.231 -2.15602 4.627 5.022)" gradientUnits="userSpaceOnUse"><stop offset=".106" stopColor="#FE7B02" /><stop offset=".394" stopColor="#FE3F21" /><stop offset=".608" stopColor="#F858BC" /><stop offset=".929" stopColor="#575ECF" /></radialGradient></defs>{"\n"}</svg>{"\n\n"}</span>{"\n\t"}</a><span id="lovable-badge-divider" aria-hidden="true" /><button onClick={event => event.currentTarget.closest("aside")?.remove()} id="lovable-badge-close" aria-label="Dismiss" title="Dismiss" type="button">{"\n\t\t"}<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16" aria-hidden="true">{"\n\t\t\t"}<path d="M10.646 4.646a.5.5 0 1 1 .707.708L8.707 8l2.646 2.646a.5.5 0 1 1-.707.707L8 8.707l-2.646 2.646a.5.5 0 1 1-.708-.707L7.293 8 4.646 5.354a.5.5 0 1 1 .708-.708L8 7.293l2.646-2.647Z" />{"\n\t\t"}</svg>{"\n\t"}</button></aside>
  );
}

function ImportedHeader({ menuOpen, toggleMenu }: { menuOpen: boolean; toggleMenu: () => void }) {
  return (
    <header className={"fixed \x69nset-x-0 top-0 z-50 transition-all duration-500 \x62order-b \x62order-transparent bg-transparent"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"border-hairline\",\"bg-ivory/95\",\"backdrop-blur-md\"],\"removed\":[\"border-transparent\",\"bg-transparent\"],\"threshold\":648},\"mobile\":{\"added\":[\"border-hairline\",\"bg-ivory/95\",\"backdrop-blur-md\"],\"removed\":[\"border-transparent\",\"bg-transparent\"],\"threshold\":633}}"}>
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 transition-all duration-500 md:px-10 h-[88px]" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"h-[72px]\"],\"removed\":[\"h-[88px]\"],\"threshold\":648},\"mobile\":{\"added\":[\"h-[72px]\"],\"removed\":[\"h-[88px]\"],\"threshold\":633}}"}>
        <a className="group flex items-center gap-3" aria-label="Bangladesh Chef Academy — home" href="#top">
          <span className={"grid h-11 w-11 shrink-0 place-items-center \x62order font-display text-[0.95rem] font-medium italic tracking-tight transition-colors duration-500 \x62order-forest/\x330 text-forest \x67roup-hover:\x62order-copper \x67roup-hover:\x74ext-copper"} aria-hidden="true">BCA</span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.05rem] font-medium tracking-tight text-forest">Bangladesh Chef</span>
            <span className={"eyebrow mt-1 !\x74ext-[\x30.\x36rem] !tracking-[0.42em] text-copper"}>Academy</span>
          </span>
        </a>
        <nav className={"hidden \x78l:\x62lock"} aria-label="Main">
          <ul className="flex items-center gap-8">
            <li className="group relative">
              <a className="link-underline flex items-center gap-1 py-2 text-[0.82rem] font-medium text-charcoal transition-colors hover:text-forest" href="#top">Home</a>
            </li>
            <li className="group relative">
              <a className="link-underline flex items-center gap-1 py-2 text-[0.82rem] font-medium text-charcoal transition-colors hover:text-forest" href="#about">About Us</a>
            </li>
            <li className="group relative">
              <a className="link-underline flex items-center gap-1 py-2 text-[0.82rem] font-medium text-charcoal transition-colors hover:text-forest" aria-haspopup="true" href="#courses">Courses<svg className={"h-3.5 w-3.5 text-copper transition-transform duration-300 \x67roup-hover:\x72otate-180 \x67roup-focus-within:\x72otate-180"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></a>
              <div className={"invisible absolute left-1/2 top-full \x2dtranslate-x-1/\x32 \x74ranslate-y-2 pt-3 opacity-0 transition-all duration-300 \x67roup-hover:\x76isible \x67roup-hover:\x74ranslate-y-0 \x67roup-hover:\x6fpacity-100 \x67roup-focus-within:\x76isible \x67roup-focus-within:\x74ranslate-y-0 \x67roup-focus-within:\x6fpacity-100"}>
                <ul className={"min-w-60 \x62order \x62order-hairline \x62g-cream p-2 \x73hadow-soft"}>
                  <li>
                    <a className={"flex items-center justify-between gap-6 px-4 py-3 text-sm text-charcoal transition-colors \x68over:\x62g-ivory hover:text-forest"} href="#course-japanese-cuisine">Japanese Cuisine<span className={"h-px w-4 \x62g-copper/\x360"} aria-hidden="true" /></a>
                  </li>
                  <li>
                    <a className={"flex items-center justify-between gap-6 px-4 py-3 text-sm text-charcoal transition-colors \x68over:\x62g-ivory hover:text-forest"} href="#course-continental-cuisine">Continental Cuisine<span className={"h-px w-4 \x62g-copper/\x360"} aria-hidden="true" /></a>
                  </li>
                  <li>
                    <a className={"flex items-center justify-between gap-6 px-4 py-3 text-sm text-charcoal transition-colors \x68over:\x62g-ivory hover:text-forest"} href="#course-classic-italian-pizza">Classic Italian Pizza<span className={"h-px w-4 \x62g-copper/\x360"} aria-hidden="true" /></a>
                  </li>
                  <li>
                    <a className={"flex items-center justify-between gap-6 px-4 py-3 text-sm text-charcoal transition-colors \x68over:\x62g-ivory hover:text-forest"} href="#course-bakery-pastry">Bakery &amp; Pastry<span className={"h-px w-4 \x62g-copper/\x360"} aria-hidden="true" /></a>
                  </li>
                </ul>
              </div>
            </li>
            <li className="group relative">
              <a className="link-underline flex items-center gap-1 py-2 text-[0.82rem] font-medium text-charcoal transition-colors hover:text-forest" href="#instructors">Our Instructors</a>
            </li>
            <li className="group relative">
              <a className="link-underline flex items-center gap-1 py-2 text-[0.82rem] font-medium text-charcoal transition-colors hover:text-forest" aria-haspopup="true" href="#student-life">Student Life<svg className={"h-3.5 w-3.5 text-copper transition-transform duration-300 \x67roup-hover:\x72otate-180 \x67roup-focus-within:\x72otate-180"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></a>
              <div className={"invisible absolute left-1/2 top-full \x2dtranslate-x-1/\x32 \x74ranslate-y-2 pt-3 opacity-0 transition-all duration-300 \x67roup-hover:\x76isible \x67roup-hover:\x74ranslate-y-0 \x67roup-hover:\x6fpacity-100 \x67roup-focus-within:\x76isible \x67roup-focus-within:\x74ranslate-y-0 \x67roup-focus-within:\x6fpacity-100"}>
                <ul className={"min-w-60 \x62order \x62order-hairline \x62g-cream p-2 \x73hadow-soft"}>
                  <li>
                    <a className={"flex items-center justify-between gap-6 px-4 py-3 text-sm text-charcoal transition-colors \x68over:\x62g-ivory hover:text-forest"} href="#training">Practical Training<span className={"h-px w-4 \x62g-copper/\x360"} aria-hidden="true" /></a>
                  </li>
                  <li>
                    <a className={"flex items-center justify-between gap-6 px-4 py-3 text-sm text-charcoal transition-colors \x68over:\x62g-ivory hover:text-forest"} href="#student-life">Student Experience<span className={"h-px w-4 \x62g-copper/\x360"} aria-hidden="true" /></a>
                  </li>
                  <li>
                    <a className={"flex items-center justify-between gap-6 px-4 py-3 text-sm text-charcoal transition-colors \x68over:\x62g-ivory hover:text-forest"} href="#why">Why Choose Us<span className={"h-px w-4 \x62g-copper/\x360"} aria-hidden="true" /></a>
                  </li>
                </ul>
              </div>
            </li>
            <li className="group relative">
              <a className="link-underline flex items-center gap-1 py-2 text-[0.82rem] font-medium text-charcoal transition-colors hover:text-forest" href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
        <div className={"hidden items-center gap-5 \x78l:\x66lex"}>
          <a className="link-underline flex items-center gap-2 text-[0.82rem] font-medium text-forest" href="#student-portal"><svg className="h-4 w-4 text-copper" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" /></svg>Student Portal</a>
          <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-none \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-none \x62g-forest text-forest-foreground tracking-[0.14em] uppercase text-xs font-semibold \x68over:\x62g-copper transition-colors duration-500 h-11 px-6"} href="#contact">Apply Now</a>
        </div>
        <button className={"grid h-11 w-11 place-items-center \x62order \x62order-hairline text-forest \x78l:\x68idden"} type="button" onClick={toggleMenu} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-menu">
          <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 5h16" />
            <path d="M4 12h16" />
            <path d="M4 19h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}

function ImportedNavMobile({ closeMenu }: { closeMenu: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <nav className="px-5 pb-10 pt-4 md:px-10" aria-label="Mobile" onClick={event => { if ((event.target as Element).closest("a")) closeMenu(); }}>
      <ul className={"\x64ivide-y \x64ivide-hairline \x62order-y \x62order-hairline"}>
        <li>
          <div className="flex items-center justify-between">
            <a className="flex-1 py-5 font-display text-2xl font-light text-forest" href="#top">Home</a>
          </div>
        </li>
        <li>
          <div className="flex items-center justify-between">
            <a className="flex-1 py-5 font-display text-2xl font-light text-forest" href="#about">About Us</a>
          </div>
        </li>
        <li>
          <div className="flex items-center justify-between">
            <a className="flex-1 py-5 font-display text-2xl font-light text-forest" href="#courses">Courses</a>
            <button className="grid h-11 w-11 place-items-center text-copper" type="button" aria-label="Show Courses links" aria-expanded={expanded === "courses"} onClick={() => setExpanded(value => value === "courses" ? null : "courses")}>
              <svg className="h-5 w-5 transition-transform duration-300" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
          {expanded === "courses" && <ul className="pb-4 pl-1"><li><a href="#course-japanese-cuisine" className="block py-2.5 text-sm text-muted-foreground hover:text-forest">Japanese Cuisine</a></li><li><a href="#course-continental-cuisine" className="block py-2.5 text-sm text-muted-foreground hover:text-forest">Continental Cuisine</a></li><li><a href="#course-classic-italian-pizza" className="block py-2.5 text-sm text-muted-foreground hover:text-forest">Classic Italian Pizza</a></li><li><a href="#course-bakery-pastry" className="block py-2.5 text-sm text-muted-foreground hover:text-forest">Bakery &amp; Pastry</a></li></ul>}
        </li>
        <li>
          <div className="flex items-center justify-between">
            <a className="flex-1 py-5 font-display text-2xl font-light text-forest" href="#instructors">Our Instructors</a>
          </div>
        </li>
        <li>
          <div className="flex items-center justify-between">
            <a className="flex-1 py-5 font-display text-2xl font-light text-forest" href="#student-life">Student Life</a>
            <button className="grid h-11 w-11 place-items-center text-copper" type="button" aria-label="Show Student Life links" aria-expanded={expanded === "life"} onClick={() => setExpanded(value => value === "life" ? null : "life")}>
              <svg className="h-5 w-5 transition-transform duration-300" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
          {expanded === "life" && <ul className="pb-4 pl-1"><li><a href="#training" className="block py-2.5 text-sm text-muted-foreground hover:text-forest">Practical Training</a></li><li><a href="#student-life" className="block py-2.5 text-sm text-muted-foreground hover:text-forest">Student Experience</a></li><li><a href="#why" className="block py-2.5 text-sm text-muted-foreground hover:text-forest">Why Choose Us</a></li></ul>}
        </li>
        <li>
          <div className="flex items-center justify-between">
            <a className="flex-1 py-5 font-display text-2xl font-light text-forest" href="#contact">Contact</a>
          </div>
        </li>
      </ul>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-none \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-none \x62order \x62order-charcoal/\x330 bg-transparent text-charcoal tracking-[0.14em] uppercase text-xs font-semibold \x68over:\x62order-forest \x68over:\x62g-forest hover:text-forest-foreground transition-colors duration-500 h-14 px-8"} href="#student-portal"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" /></svg> Student Portal</a>
        <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-none \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-none \x62g-forest text-forest-foreground tracking-[0.14em] uppercase text-xs font-semibold \x68over:\x62g-copper transition-colors duration-500 h-14 px-8"} href="#contact">Apply Now</a>
      </div>
    </nav>
  );
}

function ImportedSectionTurnYourPassionFor() {
  return (
    <section className={"relative overflow-hidden \x62g-ivory pt-[88px]"} id="top">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 pb-16 pt-10 md:px-10 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-16">
        <div className="flex flex-col justify-center lg:col-span-6 xl:col-span-6">
          <p className={"eyebrow flex \x61nimate-rise items-center gap-3 text-copper"} style={{ transform: "translateY(0px)", opacity: "1" }}><span className={"h-px w-10 \x62g-copper"} aria-hidden="true" />Bangladesh Chef Academy</p>
          <h1 className={"mt-7 \x61nimate-rise text-[2.7rem] font-light uppercase leading-[0.98] tracking-[-0.02em] text-forest sm:text-6xl \x6cg:\x74ext-[\x34.\x34rem] \x78l:\x74ext-[\x35.\x32rem]"} style={{ animationDelay: "80ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>Turn your passion for cooking into a <em className="font-normal italic text-copper">profession.</em></h1>
          <p className={"mt-8 max-w-xl \x61nimate-rise text-base leading-relaxed text-muted-foreground md:text-lg"} style={{ animationDelay: "160ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>Learn professional culinary skills from expert chefs. Master international cuisines, develop practical experience, and build your future in the culinary industry.</p>
          <p className={"mt-5 max-w-xl \x61nimate-rise \x62order-l-2 \x62order-copper pl-4 \x66ont-bangla text-lg text-forest md:text-xl"} style={{ animationDelay: "220ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties} lang="bn">আপনার রান্নার প্রতিভাকে পেশাদার দক্ষতায় রূপ দিন।</p>
          <div className={"mt-10 flex \x61nimate-rise flex-col gap-3 \x73m:\x66lex-row"} style={{ animationDelay: "280ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
            <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-none \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-none \x62g-forest text-forest-foreground tracking-[0.14em] uppercase text-xs font-semibold \x68over:\x62g-copper transition-colors duration-500 h-14 px-8"} href="#courses">Explore Our Courses <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
            <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-none \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-none \x62order \x62order-charcoal/\x330 bg-transparent text-charcoal tracking-[0.14em] uppercase text-xs font-semibold \x68over:\x62order-forest \x68over:\x62g-forest hover:text-forest-foreground transition-colors duration-500 h-14 px-8"} href="#contact">Apply for Admission</a>
          </div>
          <dl className={"mt-14 grid \x61nimate-rise grid-cols-3 \x62order-t \x62order-hairline pt-8"} style={{ animationDelay: "360ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
            <div className="flex flex-col-reverse pr-4">
              <dt className="mt-2 text-[0.7rem] leading-snug text-muted-foreground md:text-xs">Professional Training</dt>
              <dd className="font-display text-xl font-light text-forest md:text-3xl">1 Month</dd>
            </div>
            <div className={"flex flex-col-reverse \x62order-l \x62order-hairline pl-4 md:pl-6"}>
              <dt className="mt-2 text-[0.7rem] leading-snug text-muted-foreground md:text-xs">Hands-on Practical Classes</dt>
              <dd className="font-display text-xl font-light text-forest md:text-3xl">10 of 12</dd>
            </div>
            <div className={"flex flex-col-reverse \x62order-l \x62order-hairline pl-4 md:pl-6"}>
              <dt className="mt-2 text-[0.7rem] leading-snug text-muted-foreground md:text-xs">Industry-Focused Learning</dt>
              <dd className="font-display text-xl font-light text-forest md:text-3xl">4 Courses</dd>
            </div>
          </dl>
        </div>
        <div className="relative lg:col-span-6 xl:col-span-6">
          <div className={"absolute -right-10 top-10 hidden h-[85%] w-[70%] \x62g-forest \x6cg:\x62lock"} aria-hidden="true" />
          <figure className={"relative \x61nimate-fade lg:ml-10"} style={{ opacity: "1" }}>
            <img className="aspect-[4/5] w-full object-cover" alt="Professional chef plating a refined dish in a modern training kitchen" width="1024" height="1280" fetchPriority="high" src="/site-assets/3d25da623779f7da.jpg" />
            <figcaption className={"absolute -bottom-6 left-4 max-w-[260px] \x62g-cream p-5 \x73hadow-soft md:-left-10 md:p-6"}>
              <p className="eyebrow text-copper">Every course</p>
              <p className="mt-2 font-display text-2xl font-light leading-tight text-forest">12 Classes</p>
              <p className="mt-1 text-sm text-muted-foreground">10 Practical + 2 Theory</p>
            </figcaption>
            <a className={"absolute -right-2 bottom-8 hidden h-20 w-20 place-items-center rounded-full \x62g-copper text-cream transition-transform duration-500 \x68over:\x72otate-45 \x6dd:\x67rid"} aria-label="Scroll to About" href="#about">
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m7 7 10 10" />
                <path d="M17 7v10H7" />
              </svg>
            </a>
          </figure>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionFourDisciplinesOneMonth() {
  return (
    <section className={"\x62g-ivory py-24 md:py-32"} id="courses">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className={"flex flex-col justify-between gap-8 \x62order-b \x62order-hairline pb-10 \x6dd:\x66lex-row \x6dd:\x69tems-end"}>
          <div className="reveal max-w-2xl is-visible">
            <p className="eyebrow flex items-center gap-3 text-copper"><span className={"h-px w-8 \x62g-copper"} aria-hidden="true" />This Month's Menu of Courses</p>
            <h2 className={"mt-5 text-4xl leading-[1.05] font-light md:text-5xl \x6cg:\x74ext-[\x33.\x34rem] text-forest"}>Four disciplines. <em className="italic text-copper">One month</em> each.</h2>
            <p className="mt-6 text-base leading-relaxed md:text-lg text-muted-foreground">Focused, practical courses taught in a professional kitchen — 12 classes per course, 10 of them hands-on.</p>
          </div>
          <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-none \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-none \x62order \x62order-charcoal/\x330 bg-transparent text-charcoal tracking-[0.14em] uppercase text-xs font-semibold \x68over:\x62order-forest \x68over:\x62g-forest hover:text-forest-foreground transition-colors duration-500 h-11 px-6 reveal self-start md:self-end is-visible"} href="#contact">Apply for Admission</a>
        </div>
        <div className="mt-14 grid gap-x-10 gap-y-16 lg:grid-cols-12">
          <article className="reveal group flex flex-col lg:col-span-7 is-visible" id="course-japanese-cuisine">
            <div className="relative overflow-hidden">
              <img className="img-zoom aspect-[4/3] w-full object-cover lg:aspect-[16/11]" alt="Japanese Cuisine — course dish" width="1024" height="1280" loading="lazy" src="/site-assets/886151222f99742b.jpg" />
              <span className={"absolute left-0 top-0 \x62g-copper px-5 py-3 font-display text-sm italic text-cream"}>Featured Course</span>
            </div>
            <div className="flex flex-1 flex-col pt-8">
              <p className="eyebrow text-copper">01 — 1 Month</p>
              <h3 className="mt-3 font-display text-4xl font-light leading-tight text-forest md:text-5xl">Japanese Cuisine</h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">Precision, balance and respect for ingredients — learn the techniques behind classic Japanese dishes.</p>
              <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-charcoal">
                <li className="flex items-center gap-3"><span className={"h-px w-4 \x62g-copper"} aria-hidden="true" /> Knife skills &amp; preparation</li>
                <li className="flex items-center gap-3"><span className={"h-px w-4 \x62g-copper"} aria-hidden="true" /> Rice and core techniques</li>
                <li className="flex items-center gap-3"><span className={"h-px w-4 \x62g-copper"} aria-hidden="true" /> Presentation &amp; plating</li>
              </ul>
              <div className="mt-8 max-w-xl">
                <dl className={"\x62order-y \x62order-hairline text-xs"}>
                  <div className="grid grid-cols-2">
                    <div className="flex flex-col-reverse gap-1 py-4 pr-3">
                      <dt className="text-muted-foreground">Duration</dt>
                      <dd className="flex items-center gap-1.5 text-sm font-semibold text-forest"><svg className="h-3.5 w-3.5 text-copper" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /><path d="M8 14h.01" /><path d="M12 14h.01" /><path d="M16 14h.01" /><path d="M8 18h.01" /><path d="M12 18h.01" /><path d="M16 18h.01" /></svg> 1 Month</dd>
                    </div>
                    <div className={"flex flex-col-reverse gap-1 \x62order-l \x62order-hairline py-4 pl-4"}>
                      <dt className="text-muted-foreground">10 Practical + 2 Theory</dt>
                      <dd className="flex items-center gap-1.5 text-sm font-semibold text-forest"><svg className="h-3.5 w-3.5 text-copper" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" /></svg> 12 Classes</dd>
                    </div>
                  </div>
                  <div className={"flex items-baseline justify-between \x62order-t \x62order-hairline py-4"}>
                    <dt className="eyebrow text-muted-foreground">Course fee</dt>
                    <dd className="font-display text-2xl font-normal leading-none text-copper">৳20,000</dd>
                  </div>
                </dl>
              </div>
              <div className={"mt-8 flex flex-col gap-3 \x73m:\x66lex-row"}>
                <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-none \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-none \x62g-forest text-forest-foreground tracking-[0.14em] uppercase text-xs font-semibold \x68over:\x62g-copper transition-colors duration-500 h-14 px-8"} href="#contact">Apply Now <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
                <CourseDetails0 />
              </div>
            </div>
          </article>
          <div className={"flex flex-col \x64ivide-y \x64ivide-hairline \x62order-y \x62order-hairline lg:col-span-5"}>
            <article className="reveal group grid grid-cols-[7.5rem_1fr] gap-5 py-7 first:pt-7 last:pb-7 sm:grid-cols-[10rem_1fr] sm:gap-7 is-visible" style={{ transitionDelay: "90ms" }} id="course-continental-cuisine">
              <div className="relative self-start overflow-hidden">
                <img className="img-zoom aspect-[4/5] w-full object-cover" alt="Continental Cuisine — course dish" width="1024" height="1280" loading="lazy" src="/site-assets/7c66f053006b19ae.jpg" />
                <span className={"absolute left-0 top-0 \x62g-ivory px-2.5 py-1.5 font-display text-xs italic text-copper"}>02</span>
              </div>
              <div className="flex flex-col">
                <h3 className="font-display text-2xl font-normal leading-snug text-forest">Continental Cuisine</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">Build a strong foundation in European cooking — stocks, sauces, proteins and refined plating.</p>
                <p className="mt-4 flex items-baseline gap-3 text-xs text-muted-foreground"><span className="font-display text-xl text-copper">৳20,000</span>1 Month · 12 classes</p>
                <div className="mt-4 flex items-center gap-4">
                  <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-none \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-none \x62g-forest text-forest-foreground tracking-[0.14em] uppercase text-xs font-semibold \x68over:\x62g-copper transition-colors duration-500 h-11 px-6"} href="#contact">Apply Now</a>
                  <CourseDetails1 />
                </div>
              </div>
            </article>
            <article className="reveal group grid grid-cols-[7.5rem_1fr] gap-5 py-7 first:pt-7 last:pb-7 sm:grid-cols-[10rem_1fr] sm:gap-7 is-visible" style={{ transitionDelay: "180ms" }} id="course-classic-italian-pizza">
              <div className="relative self-start overflow-hidden">
                <img className="img-zoom aspect-[4/5] w-full object-cover" alt="Classic Italian Pizza — course dish" width="1024" height="1280" loading="lazy" src="/site-assets/c46df7bf8e9cbc38.jpg" />
                <span className={"absolute left-0 top-0 \x62g-ivory px-2.5 py-1.5 font-display text-xs italic text-copper"}>03</span>
              </div>
              <div className="flex flex-col">
                <h3 className="font-display text-2xl font-normal leading-snug text-forest">Classic Italian Pizza</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">From dough to oven — master the craft of authentic Italian pizza with hands-on practice.</p>
                <p className="mt-4 flex items-baseline gap-3 text-xs text-muted-foreground"><span className="font-display text-xl text-copper">৳20,000</span>1 Month · 12 classes</p>
                <div className="mt-4 flex items-center gap-4">
                  <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-none \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-none \x62g-forest text-forest-foreground tracking-[0.14em] uppercase text-xs font-semibold \x68over:\x62g-copper transition-colors duration-500 h-11 px-6"} href="#contact">Apply Now</a>
                  <CourseDetails2 />
                </div>
              </div>
            </article>
            <article className="reveal group grid grid-cols-[7.5rem_1fr] gap-5 py-7 first:pt-7 last:pb-7 sm:grid-cols-[10rem_1fr] sm:gap-7 is-visible" style={{ transitionDelay: "270ms" }} id="course-bakery-pastry">
              <div className="relative self-start overflow-hidden">
                <img className="img-zoom aspect-[4/5] w-full object-cover" alt={"Bakery & Pastry — course dish"} width="1024" height="1280" loading="lazy" src="/site-assets/23474fee00361df2.jpg" />
                <span className={"absolute left-0 top-0 \x62g-ivory px-2.5 py-1.5 font-display text-xs italic text-copper"}>04</span>
              </div>
              <div className="flex flex-col">
                <h3 className="font-display text-2xl font-normal leading-snug text-forest">Bakery &amp; Pastry</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">Learn the precision of baking — breads, pastries and desserts made with professional method.</p>
                <p className="mt-4 flex items-baseline gap-3 text-xs text-muted-foreground"><span className="font-display text-xl text-copper">৳15,000</span>1 Month · 12 classes</p>
                <div className="mt-4 flex items-center gap-4">
                  <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-none \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-none \x62g-forest text-forest-foreground tracking-[0.14em] uppercase text-xs font-semibold \x68over:\x62g-copper transition-colors duration-500 h-11 px-6"} href="#contact">Apply Now</a>
                  <CourseDetails3 />
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionWherePassionMeetsProfessional() {
  return (
    <section className={"\x62g-cream py-24 md:py-32"} id="about">
      <div className="mx-auto grid max-w-[1400px] items-center gap-16 px-5 md:px-10 lg:grid-cols-12">
        <div className="relative lg:col-span-6">
          <div className="reveal group overflow-hidden is-visible">
            <img className="img-zoom aspect-[5/4] w-full object-cover" alt="Chef instructor demonstrating knife technique to students" width="1280" height="1024" loading="lazy" src="/site-assets/c654d26dcafad152.jpg" />
          </div>
          <div className={"reveal absolute -bottom-10 right-0 hidden max-w-[260px] \x62g-forest p-7 text-forest-foreground \x6dd:\x62lock is-visible"}>
            <p className="font-display text-5xl font-light text-copper">10<span className={"\x74ext-ivory/\x350"}>/12</span></p>
            <p className={"mt-3 text-sm leading-relaxed \x74ext-ivory/\x375"}>Classes in every course are practical, hands-on kitchen sessions.</p>
          </div>
        </div>
        <div className={"lg:col-span-5 \x6cg:\x63ol-start-8"}>
          <div className="reveal max-w-2xl is-visible">
            <p className="eyebrow flex items-center gap-3 text-copper"><span className={"h-px w-8 \x62g-copper"} aria-hidden="true" />About the Academy</p>
            <h2 className={"mt-5 text-4xl leading-[1.05] font-light md:text-5xl \x6cg:\x74ext-[\x33.\x34rem] text-forest"}>Where passion meets professional <em className="italic text-copper">culinary excellence</em></h2>
            <p className="mt-6 text-base leading-relaxed md:text-lg text-muted-foreground">Bangladesh Chef Academy is dedicated to developing skilled culinary professionals through practical training, expert guidance, and industry-focused education.</p>
          </div>
          <ul className={"mt-12 grid gap-px \x62g-hairline sm:grid-cols-2"}>
            <li className={"reveal \x62g-cream p-6 is-visible"} style={{ transitionDelay: "0ms" }}>
              <span className={"grid h-8 w-8 place-items-center \x62order \x62order-copper/\x340 text-copper"}>
                <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <h3 className="mt-4 font-sans text-sm font-semibold text-forest">Professional training environment</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">Learn in a working kitchen set up like the industry.</p>
            </li>
            <li className={"reveal \x62g-cream p-6 is-visible"} style={{ transitionDelay: "80ms" }}>
              <span className={"grid h-8 w-8 place-items-center \x62order \x62order-copper/\x340 text-copper"}>
                <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <h3 className="mt-4 font-sans text-sm font-semibold text-forest">Practical learning</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">Most of every course is spent cooking, not watching.</p>
            </li>
            <li className={"reveal \x62g-cream p-6 is-visible"} style={{ transitionDelay: "160ms" }}>
              <span className={"grid h-8 w-8 place-items-center \x62order \x62order-copper/\x340 text-copper"}>
                <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <h3 className="mt-4 font-sans text-sm font-semibold text-forest">Expert chef instructors</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">Guidance from experienced chefs at every station.</p>
            </li>
            <li className={"reveal \x62g-cream p-6 is-visible"} style={{ transitionDelay: "240ms" }}>
              <span className={"grid h-8 w-8 place-items-center \x62order \x62order-copper/\x340 text-copper"}>
                <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <h3 className="mt-4 font-sans text-sm font-semibold text-forest">Career-focused education</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">Skills shaped around what professional kitchens need.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionBuiltInTheKitchen() {
  return (
    <section className={"relative \x62g-forest py-24 text-forest-foreground md:py-32"} id="why">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="reveal max-w-2xl is-visible">
              <p className="eyebrow flex items-center gap-3 text-copper"><span className={"h-px w-8 \x62g-copper"} aria-hidden="true" />Why Choose Us</p>
              <h2 className={"mt-5 text-4xl leading-[1.05] font-light md:text-5xl \x6cg:\x74ext-[\x33.\x34rem] text-ivory"}>Built in the kitchen, <em className="italic text-copper">not the classroom.</em></h2>
              <p className={"mt-6 text-base leading-relaxed md:text-lg \x74ext-ivory/\x375"}>Everything about our training is designed to give you real, practical confidence.</p>
            </div>
          </div>
          <ul className={"grid gap-px \x62g-hairline-inverse sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3"}>
            <li className={"reveal group \x62g-forest p-8 transition-colors duration-500 \x68over:\x62g-forest-deep is-visible"} style={{ transitionDelay: "0ms" }}>
              <svg className={"h-7 w-7 \x73troke-[\x31.\x325] text-copper transition-transform duration-500 \x67roup-hover:\x2dtranslate-y-1"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
                <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
                <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
                <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
              </svg>
              <h3 className="mt-8 text-xl font-normal text-ivory">Hands-on Practical Training</h3>
              <p className={"mt-3 text-sm leading-relaxed \x74ext-ivory/\x365"}>10 of every 12 classes are spent cooking at your own station.</p>
            </li>
            <li className={"reveal group \x62g-forest p-8 transition-colors duration-500 \x68over:\x62g-forest-deep is-visible"} style={{ transitionDelay: "70ms" }}>
              <svg className={"h-7 w-7 \x73troke-[\x31.\x325] text-copper transition-transform duration-500 \x67roup-hover:\x2dtranslate-y-1"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z" />
                <path d="M6 17h12" />
              </svg>
              <h3 className="mt-8 text-xl font-normal text-ivory">Expert Chef Guidance</h3>
              <p className={"mt-3 text-sm leading-relaxed \x74ext-ivory/\x365"}>Learn directly from experienced chefs who correct and coach as you work.</p>
            </li>
            <li className={"reveal group \x62g-forest p-8 transition-colors duration-500 \x68over:\x62g-forest-deep is-visible"} style={{ transitionDelay: "140ms" }}>
              <svg className={"h-7 w-7 \x73troke-[\x31.\x325] text-copper transition-transform duration-500 \x67roup-hover:\x2dtranslate-y-1"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 12h20" />
                <path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
                <path d="m4 8 16-4" />
                <path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8" />
              </svg>
              <h3 className="mt-8 text-xl font-normal text-ivory">Professional Kitchen Environment</h3>
              <p className={"mt-3 text-sm leading-relaxed \x74ext-ivory/\x365"}>Train with the equipment, workflow and standards of a real kitchen.</p>
            </li>
            <li className={"reveal group \x62g-forest p-8 transition-colors duration-500 \x68over:\x62g-forest-deep is-visible"} style={{ transitionDelay: "210ms" }}>
              <svg className={"h-7 w-7 \x73troke-[\x31.\x325] text-copper transition-transform duration-500 \x67roup-hover:\x2dtranslate-y-1"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" />
                <path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" />
                <path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" />
                <circle cx="12" cy="12" r="10" />
              </svg>
              <h3 className="mt-8 text-xl font-normal text-ivory">International Cuisine Training</h3>
              <p className={"mt-3 text-sm leading-relaxed \x74ext-ivory/\x365"}>Japanese, Continental, Italian pizza, bakery and pastry under one roof.</p>
            </li>
            <li className={"reveal group \x62g-forest p-8 transition-colors duration-500 \x68over:\x62g-forest-deep is-visible"} style={{ transitionDelay: "280ms" }}>
              <svg className={"h-7 w-7 \x73troke-[\x31.\x325] text-copper transition-transform duration-500 \x67roup-hover:\x2dtranslate-y-1"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <circle cx="9" cy="7" r="4" />
              </svg>
              <h3 className="mt-8 text-xl font-normal text-ivory">Small Group Learning</h3>
              <p className={"mt-3 text-sm leading-relaxed \x74ext-ivory/\x365"}>Smaller classes mean more attention and more time on technique.</p>
            </li>
            <li className={"reveal group \x62g-forest p-8 transition-colors duration-500 \x68over:\x62g-forest-deep is-visible"} style={{ transitionDelay: "350ms" }}>
              <svg className={"h-7 w-7 \x73troke-[\x31.\x325] text-copper transition-transform duration-500 \x67roup-hover:\x2dtranslate-y-1"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="6" />
                <circle cx="12" cy="12" r="2" />
              </svg>
              <h3 className="mt-8 text-xl font-normal text-ivory">Career-Focused Skills</h3>
              <p className={"mt-3 text-sm leading-relaxed \x74ext-ivory/\x365"}>Practical skills built around what the culinary industry expects.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionLearningHappensAtThe() {
  return (
    <section className={"\x62g-cream py-24 md:py-32"} id="training">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="reveal max-w-2xl is-visible">
          <p className="eyebrow flex items-center gap-3 text-copper"><span className={"h-px w-8 \x62g-copper"} aria-hidden="true" />Practical Training Experience</p>
          <h2 className={"mt-5 text-4xl leading-[1.05] font-light md:text-5xl \x6cg:\x74ext-[\x33.\x34rem] text-forest"}>Learning happens <em className="italic text-copper">at the station.</em></h2>
          <p className="mt-6 text-base leading-relaxed md:text-lg text-muted-foreground">A look inside the kitchen — knife work, live fire, dough, pastry and international technique.</p>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
          <figure className="reveal group relative overflow-hidden col-span-2 md:col-span-5 md:row-span-2 is-visible" style={{ transitionDelay: "0ms" }}>
            <img className="img-zoom w-full object-cover aspect-[4/5] md:aspect-auto md:h-full" alt="Chef chopping fresh herbs" width="1024" height="1280" loading="lazy" src="/site-assets/bbf7e7b7b544e5aa.jpg" />
            <div className={"overlay-image absolute inset-0 opacity-80 transition-opacity duration-500 \x67roup-hover:\x6fpacity-100"} aria-hidden="true" />
            <figcaption className="absolute bottom-0 left-0 flex items-center gap-3 p-4 text-ivory md:p-6">
              <span className="font-display text-sm italic text-copper">01</span>
              <span className="text-xs font-medium tracking-wide md:text-sm">Chefs preparing food</span>
            </figcaption>
          </figure>
          <figure className="reveal group relative overflow-hidden col-span-2 md:col-span-7 is-visible" style={{ transitionDelay: "80ms" }}>
            <img className="img-zoom w-full object-cover aspect-[4/3] md:aspect-[16/9]" alt="Student tossing vegetables in a flaming pan" width="1280" height="960" loading="lazy" src="/site-assets/57ed8d6773d17840.jpg" />
            <div className={"overlay-image absolute inset-0 opacity-80 transition-opacity duration-500 \x67roup-hover:\x6fpacity-100"} aria-hidden="true" />
            <figcaption className="absolute bottom-0 left-0 flex items-center gap-3 p-4 text-ivory md:p-6">
              <span className="font-display text-sm italic text-copper">02</span>
              <span className="text-xs font-medium tracking-wide md:text-sm">Students practising</span>
            </figcaption>
          </figure>
          <figure className="reveal group relative overflow-hidden col-span-1 md:col-span-4 is-visible" style={{ transitionDelay: "160ms" }}>
            <img className="img-zoom w-full object-cover aspect-[4/5]" alt="Hands stretching pizza dough" width="1024" height="1280" loading="lazy" src="/site-assets/f8809c62d87d447e.jpg" />
            <div className={"overlay-image absolute inset-0 opacity-80 transition-opacity duration-500 \x67roup-hover:\x6fpacity-100"} aria-hidden="true" />
            <figcaption className="absolute bottom-0 left-0 flex items-center gap-3 p-4 text-ivory md:p-6">
              <span className="font-display text-sm italic text-copper">03</span>
              <span className="text-xs font-medium tracking-wide md:text-sm">Pizza preparation</span>
            </figcaption>
          </figure>
          <figure className="reveal group relative overflow-hidden col-span-1 md:col-span-3 is-visible" style={{ transitionDelay: "0ms" }}>
            <img className="img-zoom w-full object-cover aspect-[4/5]" alt="Pastry chef piping cream onto tarts" width="1024" height="1024" loading="lazy" src="/site-assets/80af6c5923dbd240.jpg" />
            <div className={"overlay-image absolute inset-0 opacity-80 transition-opacity duration-500 \x67roup-hover:\x6fpacity-100"} aria-hidden="true" />
            <figcaption className="absolute bottom-0 left-0 flex items-center gap-3 p-4 text-ivory md:p-6">
              <span className="font-display text-sm italic text-copper">04</span>
              <span className="text-xs font-medium tracking-wide md:text-sm">Bakery &amp; pastry</span>
            </figcaption>
          </figure>
          <figure className="reveal group relative overflow-hidden col-span-1 md:col-span-6 is-visible" style={{ transitionDelay: "80ms" }}>
            <img className="img-zoom w-full object-cover aspect-square md:aspect-[16/10]" alt="Chef knives and copper cookware" width="1024" height="1024" loading="lazy" src="/site-assets/9d74da16b4774581.jpg" />
            <div className={"overlay-image absolute inset-0 opacity-80 transition-opacity duration-500 \x67roup-hover:\x6fpacity-100"} aria-hidden="true" />
            <figcaption className="absolute bottom-0 left-0 flex items-center gap-3 p-4 text-ivory md:p-6">
              <span className="font-display text-sm italic text-copper">05</span>
              <span className="text-xs font-medium tracking-wide md:text-sm">Professional kitchen equipment</span>
            </figcaption>
          </figure>
          <figure className="reveal group relative overflow-hidden col-span-1 md:col-span-6 is-visible" style={{ transitionDelay: "160ms" }}>
            <img className="img-zoom w-full object-cover aspect-square md:aspect-[16/10]" alt="Sushi being plated with chopsticks" width="1024" height="1280" loading="lazy" src="/site-assets/886151222f99742b.jpg" />
            <div className={"overlay-image absolute inset-0 opacity-80 transition-opacity duration-500 \x67roup-hover:\x6fpacity-100"} aria-hidden="true" />
            <figcaption className="absolute bottom-0 left-0 flex items-center gap-3 p-4 text-ivory md:p-6">
              <span className="font-display text-sm italic text-copper">06</span>
              <span className="text-xs font-medium tracking-wide md:text-sm">International cuisine</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionLearnFromChefsWho() {
  return (
    <section className={"\x62g-ivory py-24 md:py-32"} id="instructors">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="reveal max-w-2xl mx-auto text-center is-visible">
          <p className="eyebrow flex items-center gap-3 justify-center text-copper"><span className={"h-px w-8 \x62g-copper"} aria-hidden="true" />Our Instructors</p>
          <h2 className={"mt-5 text-4xl leading-[1.05] font-light md:text-5xl \x6cg:\x74ext-[\x33.\x34rem] text-forest"}>Learn from chefs who <em className="italic text-copper">cook for a living.</em></h2>
          <p className="mt-6 text-base leading-relaxed md:text-lg text-muted-foreground">Our chef instructors guide every class at the station — demonstrating, correcting and coaching.</p>
        </div>
        <ul className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <li className="reveal group is-visible" style={{ transitionDelay: "0ms" }}>
            <div className={"placeholder-hatch relative grid aspect-[4/5] place-items-center \x62order \x62order-hairline"}>
              <div className="flex flex-col items-center gap-3 text-muted-foreground">
                <span className={"grid h-16 w-16 place-items-center rounded-full \x62order \x62order-forest/\x320 \x62g-ivory text-forest"}>
                  <svg className={"h-7 w-7 \x73troke-[\x31.\x325]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z" />
                    <path d="M6 17h12" />
                  </svg>
                </span>
                <span className={"eyebrow !\x74ext-[\x30.\x362rem]"}>Photo to be added</span>
              </div>
              <span className={"absolute bottom-0 left-0 h-1 w-0 \x62g-copper transition-all duration-700 \x67roup-hover:\x77-full"} aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-xl font-normal text-forest">Instructor Name</h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-copper">Specialisation — to be added</p>
            <p className="mt-3 text-sm text-muted-foreground">Short instructor biography to be added.</p>
          </li>
          <li className="reveal group is-visible" style={{ transitionDelay: "80ms" }}>
            <div className={"placeholder-hatch relative grid aspect-[4/5] place-items-center \x62order \x62order-hairline"}>
              <div className="flex flex-col items-center gap-3 text-muted-foreground">
                <span className={"grid h-16 w-16 place-items-center rounded-full \x62order \x62order-forest/\x320 \x62g-ivory text-forest"}>
                  <svg className={"h-7 w-7 \x73troke-[\x31.\x325]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z" />
                    <path d="M6 17h12" />
                  </svg>
                </span>
                <span className={"eyebrow !\x74ext-[\x30.\x362rem]"}>Photo to be added</span>
              </div>
              <span className={"absolute bottom-0 left-0 h-1 w-0 \x62g-copper transition-all duration-700 \x67roup-hover:\x77-full"} aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-xl font-normal text-forest">Instructor Name</h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-copper">Specialisation — to be added</p>
            <p className="mt-3 text-sm text-muted-foreground">Short instructor biography to be added.</p>
          </li>
          <li className="reveal group is-visible" style={{ transitionDelay: "160ms" }}>
            <div className={"placeholder-hatch relative grid aspect-[4/5] place-items-center \x62order \x62order-hairline"}>
              <div className="flex flex-col items-center gap-3 text-muted-foreground">
                <span className={"grid h-16 w-16 place-items-center rounded-full \x62order \x62order-forest/\x320 \x62g-ivory text-forest"}>
                  <svg className={"h-7 w-7 \x73troke-[\x31.\x325]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z" />
                    <path d="M6 17h12" />
                  </svg>
                </span>
                <span className={"eyebrow !\x74ext-[\x30.\x362rem]"}>Photo to be added</span>
              </div>
              <span className={"absolute bottom-0 left-0 h-1 w-0 \x62g-copper transition-all duration-700 \x67roup-hover:\x77-full"} aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-xl font-normal text-forest">Instructor Name</h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-copper">Specialisation — to be added</p>
            <p className="mt-3 text-sm text-muted-foreground">Short instructor biography to be added.</p>
          </li>
          <li className="reveal group is-visible" style={{ transitionDelay: "240ms" }}>
            <div className={"placeholder-hatch relative grid aspect-[4/5] place-items-center \x62order \x62order-hairline"}>
              <div className="flex flex-col items-center gap-3 text-muted-foreground">
                <span className={"grid h-16 w-16 place-items-center rounded-full \x62order \x62order-forest/\x320 \x62g-ivory text-forest"}>
                  <svg className={"h-7 w-7 \x73troke-[\x31.\x325]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z" />
                    <path d="M6 17h12" />
                  </svg>
                </span>
                <span className={"eyebrow !\x74ext-[\x30.\x362rem]"}>Photo to be added</span>
              </div>
              <span className={"absolute bottom-0 left-0 h-1 w-0 \x62g-copper transition-all duration-700 \x67roup-hover:\x77-full"} aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-xl font-normal text-forest">Instructor Name</h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-copper">Specialisation — to be added</p>
            <p className="mt-3 text-sm text-muted-foreground">Short instructor biography to be added.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}

function ImportedSectionTheJourneyFromStudent() {
  return (
    <section className={"overflow-hidden \x62g-beige py-24 md:py-32"} id="student-life">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="reveal max-w-2xl is-visible">
            <p className="eyebrow flex items-center gap-3 text-copper"><span className={"h-px w-8 \x62g-copper"} aria-hidden="true" />Student Experience</p>
            <h2 className={"mt-5 text-4xl leading-[1.05] font-light md:text-5xl \x6cg:\x74ext-[\x33.\x34rem] text-forest"}>The journey from <em className="italic text-copper">student to cook.</em></h2>
          </div>
          <ol className={"mt-12 \x62order-t \x62order-hairline"}>
            <li className={"reveal group grid grid-cols-[3rem_1fr] gap-4 \x62order-b \x62order-hairline py-6 is-visible"} style={{ transitionDelay: "0ms" }}>
              <span className={"font-display text-2xl font-light italic text-copper transition-transform duration-500 \x67roup-hover:\x74ranslate-x-1"}>01</span>
              <div>
                <h3 className="text-xl font-normal text-forest">Practical learning</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">You cook from the very first class — technique learned by doing.</p>
              </div>
            </li>
            <li className={"reveal group grid grid-cols-[3rem_1fr] gap-4 \x62order-b \x62order-hairline py-6 is-visible"} style={{ transitionDelay: "70ms" }}>
              <span className={"font-display text-2xl font-light italic text-copper transition-transform duration-500 \x67roup-hover:\x74ranslate-x-1"}>02</span>
              <div>
                <h3 className="text-xl font-normal text-forest">Professional cooking techniques</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">Knife skills, heat control, preparation and plating, done properly.</p>
              </div>
            </li>
            <li className={"reveal group grid grid-cols-[3rem_1fr] gap-4 \x62order-b \x62order-hairline py-6 is-visible"} style={{ transitionDelay: "140ms" }}>
              <span className={"font-display text-2xl font-light italic text-copper transition-transform duration-500 \x67roup-hover:\x74ranslate-x-1"}>03</span>
              <div>
                <h3 className="text-xl font-normal text-forest">Kitchen discipline</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">Clean stations, timing, organisation and food-safety habits.</p>
              </div>
            </li>
            <li className={"reveal group grid grid-cols-[3rem_1fr] gap-4 \x62order-b \x62order-hairline py-6 is-visible"} style={{ transitionDelay: "210ms" }}>
              <span className={"font-display text-2xl font-light italic text-copper transition-transform duration-500 \x67roup-hover:\x74ranslate-x-1"}>04</span>
              <div>
                <h3 className="text-xl font-normal text-forest">Teamwork</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">Work alongside fellow students the way a real brigade works.</p>
              </div>
            </li>
            <li className={"reveal group grid grid-cols-[3rem_1fr] gap-4 \x62order-b \x62order-hairline py-6 is-visible"} style={{ transitionDelay: "280ms" }}>
              <span className={"font-display text-2xl font-light italic text-copper transition-transform duration-500 \x67roup-hover:\x74ranslate-x-1"}>05</span>
              <div>
                <h3 className="text-xl font-normal text-forest">Culinary creativity</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">Once the fundamentals are solid, you learn to make dishes your own.</p>
              </div>
            </li>
          </ol>
        </div>
        <div className="relative lg:col-span-7">
          <div className="grid grid-cols-12 gap-4">
            <div className="reveal group col-span-7 overflow-hidden lg:mt-24 is-visible">
              <img className="img-zoom aspect-[4/5] w-full object-cover" alt="Student garnishing a plated dish" width="1024" height="1280" loading="lazy" src="/site-assets/42146aca0ff874d6.jpg" />
            </div>
            <div className="col-span-5 flex flex-col justify-end gap-4">
              <p className="reveal font-display text-2xl font-light leading-snug text-forest md:text-3xl is-visible">“Discipline at the station. <em className="italic text-copper">Creativity on the plate.</em>”</p>
              <span className="eyebrow text-muted-foreground">The BCA approach</span>
            </div>
            <div className="reveal group col-span-12 overflow-hidden is-visible">
              <img className="img-zoom aspect-[16/8] w-full object-cover" alt="Students plating dishes together as a team" width="1280" height="960" loading="lazy" src="/site-assets/800b2f0309b3a34b.jpg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionYourCulinaryJourneyStarts() {
  return (
    <section className={"relative isolate overflow-hidden \x62g-forest py-28 md:py-40"} id="admission">
      <img className="absolute inset-0 -z-10 h-full w-full object-cover" alt="" aria-hidden="true" width="1920" height="1088" loading="lazy" src="/site-assets/0b2ba98d82229c0c.jpg" />
      <div className="overlay-forest absolute inset-0 -z-10" aria-hidden="true" />
      <div className="reveal mx-auto max-w-4xl px-5 text-center md:px-10 is-visible">
        <p className="eyebrow flex items-center justify-center gap-3 text-copper"><span className={"h-px w-8 \x62g-copper"} aria-hidden="true" /> Admissions Open<span className={"h-px w-8 \x62g-copper"} aria-hidden="true" /></p>
        <h2 className="mt-7 text-4xl font-light uppercase leading-[1] tracking-[-0.01em] text-ivory md:text-6xl lg:text-7xl">Your culinary journey <em className="font-normal italic text-copper">starts here.</em></h2>
        <p className={"mx-auto mt-7 max-w-xl text-base \x74ext-ivory/\x375 md:text-lg"}>Take the first step toward developing your professional culinary skills.</p>
        <div className={"mt-11 flex flex-col justify-center gap-3 \x73m:\x66lex-row"}>
          <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-none \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-none \x62g-copper text-cream tracking-[0.14em] uppercase text-xs font-semibold \x68over:\x62g-forest transition-colors duration-500 h-14 px-8"} href="#contact">Apply for Admission <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
          <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-none \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-none \x62order \x62order-ivory/\x340 bg-transparent text-ivory tracking-[0.14em] uppercase text-xs font-semibold \x68over:\x62order-ivory \x68over:\x62g-ivory hover:text-forest transition-colors duration-500 h-14 px-8"} href="#courses">Explore Courses</a>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionVisitTheKitchenAsk() {
  return (
    <section className={"\x62g-cream py-24 md:py-32"} id="contact">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="reveal max-w-2xl is-visible">
            <p className="eyebrow flex items-center gap-3 text-copper"><span className={"h-px w-8 \x62g-copper"} aria-hidden="true" />Contact &amp; Admission</p>
            <h2 className={"mt-5 text-4xl leading-[1.05] font-light md:text-5xl \x6cg:\x74ext-[\x33.\x34rem] text-forest"}>Visit the kitchen. <em className="italic text-copper">Ask us anything.</em></h2>
            <p className="mt-6 text-base leading-relaxed md:text-lg text-muted-foreground">Questions about courses or admission? Send us a message or reach the academy directly.</p>
          </div>
          <ul className={"mt-12 \x64ivide-y \x64ivide-hairline \x62order-y \x62order-hairline"}>
            <li className="flex items-start gap-5 py-5">
              <svg className={"mt-0.5 h-5 w-5 shrink-0 \x73troke-[\x31.\x35] text-copper"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <div>
                <p className="eyebrow text-muted-foreground">Address</p>
                <p className="mt-1.5 text-charcoal">{academyContact.address}</p>
              </div>
            </li>
            <li className="flex items-start gap-5 py-5">
              <svg className={"mt-0.5 h-5 w-5 shrink-0 \x73troke-[\x31.\x35] text-copper"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
              </svg>
              <div>
                <p className="eyebrow text-muted-foreground">Phone</p>
                <p className="mt-1.5 text-charcoal"><a href={academyContact.phoneHref}>{academyContact.phone}</a></p>
              </div>
            </li>
            <li className="flex items-start gap-5 py-5">
              <svg className={"mt-0.5 h-5 w-5 shrink-0 \x73troke-[\x31.\x35] text-copper"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                <rect x="2" y="4" width="20" height="16" rx="2" />
              </svg>
              <div>
                <p className="eyebrow text-muted-foreground">Email</p>
                <p className="mt-1.5 text-charcoal"><a href={`mailto:${academyContact.email}`}>{academyContact.email}</a></p>
              </div>
            </li>
            <li className="flex items-start gap-5 py-5">
              <svg className={"mt-0.5 h-5 w-5 shrink-0 \x73troke-[\x31.\x35] text-copper"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
              <div>
                <p className="eyebrow text-muted-foreground">Facebook</p>
                <p className="mt-1.5 text-charcoal"><a href="https://www.facebook.com/BangladeshChefAcademy" target="_blank" rel="noopener noreferrer" className="underline decoration-copper/40 underline-offset-4 transition-colors hover:text-forest">facebook.com/BangladeshChefAcademy</a></p>
              </div>
            </li>
          </ul>
          <div className={"mt-8 aspect-[16/10] w-full overflow-hidden \x62order \x62order-hairline"}>
            <div className="placeholder-hatch grid h-full w-full place-items-center text-center">
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <svg className="h-6 w-6 text-forest" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className={"eyebrow !\x74ext-[\x30.\x362rem]"}>Google Maps location — to be added</span>
              </div>
            </div>
          </div>
        </div>
        <div className={"lg:col-span-6 \x6cg:\x63ol-start-7"}>
          <AcademyInquiryForm />
        </div>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className={"\x62g-forest-deep text-forest-foreground"}>
      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-20 md:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a className="group flex items-center gap-3" aria-label="Bangladesh Chef Academy — home" href="#top">
              <span className={"grid h-11 w-11 shrink-0 place-items-center \x62order font-display text-[0.95rem] font-medium italic tracking-tight transition-colors duration-500 \x62order-ivory/\x340 text-ivory \x67roup-hover:\x62order-copper \x67roup-hover:\x74ext-copper"} aria-hidden="true">BCA</span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-[1.05rem] font-medium tracking-tight text-ivory">Bangladesh Chef</span>
                <span className={"eyebrow mt-1 !\x74ext-[\x30.\x36rem] !tracking-[0.42em] \x74ext-ivory/\x360"}>Academy</span>
              </span>
            </a>
            <p className={"mt-6 max-w-sm text-sm leading-relaxed \x74ext-ivory/\x365"}>Bangladesh Chef Academy is dedicated to developing skilled culinary professionals through practical training, expert guidance, and industry-focused education.</p>
            <ul className="mt-8 flex gap-3">
              <li>
                <a className={"grid h-10 w-10 place-items-center \x62order \x62order-hairline-inverse \x74ext-ivory/\x340 transition-colors hover:text-ivory"} href="https://www.facebook.com/BangladeshChefAcademy" target="_blank" rel="noopener noreferrer" aria-label="Bangladesh Chef Academy on Facebook" title="Bangladesh Chef Academy on Facebook">
                  <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              </li>
              <li>
                <span className={"grid h-10 w-10 place-items-center \x62order \x62order-hairline-inverse \x74ext-ivory/\x340"} aria-label="Instagram link to be added" title="Instagram link to be added">
                  <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </span>
              </li>
              <li>
                <span className={"grid h-10 w-10 place-items-center \x62order \x62order-hairline-inverse \x74ext-ivory/\x340"} aria-label="YouTube link to be added" title="YouTube link to be added">
                  <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                    <path d="m10 15 5-3-5-3z" />
                  </svg>
                </span>
              </li>
            </ul>
          </div>
          <nav className={"lg:col-span-2 \x6cg:\x63ol-start-6"} aria-label="Footer">
            <h3 className="eyebrow text-copper">Academy</h3>
            <ul className={"mt-6 \x73pace-y-3 text-sm"}>
              <li>
                <a className={"\x74ext-ivory/\x375 transition-colors hover:text-ivory"} href="#top">Home</a>
              </li>
              <li>
                <a className={"\x74ext-ivory/\x375 transition-colors hover:text-ivory"} href="#about">About Us</a>
              </li>
              <li>
                <a className={"\x74ext-ivory/\x375 transition-colors hover:text-ivory"} href="#courses">Courses</a>
              </li>
              <li>
                <a className={"\x74ext-ivory/\x375 transition-colors hover:text-ivory"} href="#instructors">Our Instructors</a>
              </li>
              <li>
                <a className={"\x74ext-ivory/\x375 transition-colors hover:text-ivory"} href="#student-life">Student Life</a>
              </li>
              <li>
                <a className={"\x74ext-ivory/\x375 transition-colors hover:text-ivory"} href="#contact">Contact</a>
              </li>
              <li>
                <a className={"\x74ext-ivory/\x375 transition-colors hover:text-ivory"} href="#student-portal">Student Portal</a>
              </li>
            </ul>
          </nav>
          <div className="lg:col-span-2">
            <h3 className="eyebrow text-copper">Courses</h3>
            <ul className={"mt-6 \x73pace-y-3 text-sm"}>
              <li>
                <a className={"\x74ext-ivory/\x375 transition-colors hover:text-ivory"} href="#course-japanese-cuisine">Japanese Cuisine</a>
              </li>
              <li>
                <a className={"\x74ext-ivory/\x375 transition-colors hover:text-ivory"} href="#course-continental-cuisine">Continental Cuisine</a>
              </li>
              <li>
                <a className={"\x74ext-ivory/\x375 transition-colors hover:text-ivory"} href="#course-classic-italian-pizza">Classic Italian Pizza</a>
              </li>
              <li>
                <a className={"\x74ext-ivory/\x375 transition-colors hover:text-ivory"} href="#course-bakery-pastry">Bakery &amp; Pastry</a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h3 className="eyebrow text-copper">Contact</h3>
            <ul className={"mt-6 \x73pace-y-3 text-sm \x74ext-ivory/\x375"}>
              <li>{academyContact.address}</li>
              <li><a href={academyContact.phoneHref}>{academyContact.phone}</a></li>
              <li><a href={`mailto:${academyContact.email}`}>{academyContact.email}</a></li>
            </ul>
          </div>
        </div>
        <div className={"mt-20 flex flex-col justify-between gap-4 \x62order-t \x62order-hairline-inverse pt-8 text-xs \x74ext-ivory/\x350 \x6dd:\x66lex-row"}>
          <p>© 2026 Bangladesh Chef Academy. All rights reserved.</p>
          <p className={"\x66ont-bangla"} lang="bn">আপনার রান্নার প্রতিভাকে পেশাদার দক্ষতায় রূপ দিন।</p>
        </div>
      </div>
    </footer>
  );
}


function useImportedLayout() {
  useEffect(() => {
    const scrollingAreas = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-root]"));
    const scrollTop = () =>
      scrollingAreas.find(
        (node) =>
          node.clientHeight > 0 &&
          node.scrollHeight > node.clientHeight &&
          /^(auto|scroll)$/.test(getComputedStyle(node).overflowY),
      )?.scrollTop ?? window.scrollY;
    const scrollHeaders = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-header]"))
      .slice(0, 128)
      .flatMap((node) => {
        try {
          const states = JSON.parse(node.dataset["siteImportScrollHeader"] || "{}");
          if (!states || typeof states !== "object") return [];
          for (const key of ["desktop", "mobile"]) {
            const state = states[key];
            if (
              !state ||
              !Array.isArray(state.added) ||
              !Array.isArray(state.removed) ||
              state.added.length + state.removed.length > 32
            )
              delete states[key];
          }
          return [
            {
              node,
              states,
              original: new Set(node.classList),
              originalFill: node.getAttribute("fill"),
              transform: node.style.getPropertyValue("transform"),
              priority: node.style.getPropertyPriority("transform"),
            },
          ];
        } catch {
          return [];
        }
      });
    function syncScrollHeaders(reset = false) {
      for (const { node, states, original, originalFill, transform, priority } of scrollHeaders) {
        if (!reset && node.getAttribute("data-import-menu-open") === "true") continue;
        const state = states[innerWidth < 768 ? "mobile" : "desktop"];
        if ([states.desktop, states.mobile].some((entry) => entry && Object.hasOwn(entry, "fill"))) {
          if (originalFill === null) node.removeAttribute("fill");
          else node.setAttribute("fill", originalFill);
        }
        if (states.desktop?.transform || states.mobile?.transform) {
          if (transform) node.style.setProperty("transform", transform, priority);
          else node.style.removeProperty("transform");
        }
        for (const value of [states.desktop, states.mobile].filter(Boolean) as {
          added: string[];
          removed: string[];
        }[]) {
          for (const token of [...(value.added || []), ...(value.removed || [])]) {
            if (typeof token !== "string" || !token || /\s/.test(token)) continue;
            node.classList.toggle(token, original.has(token));
          }
        }
        if (reset || !state || !Number.isFinite(state.threshold) || scrollTop() < state.threshold) continue;
        let until = state.until;
        if (
          typeof state.untilAnchor === "string" &&
          /^\d$/.test(state.untilAnchor) &&
          Number.isFinite(state.untilProgress) &&
          Math.abs(state.untilProgress) <= 2
        ) {
          const anchor = document.querySelector<HTMLElement>(
            '[data-site-import-header-end="' + state.untilAnchor + '"]',
          );
          if (anchor) until = anchor.getBoundingClientRect().top + scrollTop() + innerHeight * state.untilProgress;
        }
        if (Number.isFinite(until) && scrollTop() >= until) continue;
        if (state.fill === null) node.removeAttribute("fill");
        else if (typeof state.fill === "string" && state.fill.length <= 256 && !/url\(/i.test(state.fill))
          node.setAttribute("fill", state.fill);
        if (
          typeof state.transform === "string" &&
          state.transform.length <= 128 &&
          CSS.supports("transform", state.transform)
        )
          node.style.setProperty("transform", state.transform, "important");
        for (const token of state.added || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.add(token);
        for (const token of state.removed || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.remove(token);
      }
    }
    const handleScroll = () => {
      syncScrollHeaders();
    };
    function resizeSummaries() {
      syncScrollHeaders();
    }
    document.addEventListener("load", handleScroll, true);
    resizeSummaries();
    const parallaxFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("resize", resizeSummaries);
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    return () => {
      cancelAnimationFrame(parallaxFrame);
      syncScrollHeaders(true);
      document.removeEventListener("load", handleScroll, true);
      window.removeEventListener("resize", resizeSummaries);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);
}

function CourseDetails0() { return <AcademyCourseDetails course={courseCatalog[0]} />; }
function CourseDetails1() { return <AcademyCourseDetails course={courseCatalog[1]} />; }
function CourseDetails2() { return <AcademyCourseDetails course={courseCatalog[2]} />; }
function CourseDetails3() { return <AcademyCourseDetails course={courseCatalog[3]} />; }
function AcademyCourseDetails({ course }: { course: (typeof courseCatalog)[number] }) {
  const [open, setOpen] = useState(false);
  return <Dialog.Root open={open} onOpenChange={setOpen}><Dialog.Trigger asChild><Button variant="link" className="course-detail-trigger">View details <ArrowUpRight /></Button></Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="video-overlay" /><Dialog.Content className="video-dialog course-curriculum"><Dialog.Title>{course.name}</Dialog.Title><Dialog.Description>Short &amp; Basic Course · {academySchedule.months} month · {academySchedule.classes} classes · {formatCourseFee(course.fee)}</Dialog.Description><img className="curriculum-photo" src={course.image} alt={course.name + " dish"} /><p>{academySchedule.practical} practical + {academySchedule.theory} theory sessions · {academySchedule.classHours} hours per class · {academySchedule.batchSize} learners per batch</p><h3>What you’ll learn</h3><div className="curriculum-groups">{course.groups.map(group => <div key={group.title}><h4>{group.title}</h4><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div><h3>Course orientation</h3><ul>{course.orientation.map(item => <li key={item}>{item}</li>)}</ul><h3>Professional kitchen fundamentals</h3><ul>{commonOrientation.map(item => <li key={item}>{item}</li>)}</ul><p>Professional course certificate with online verification. Career support includes interviews, CV preparation, professional grooming, and overseas chef job preparation.</p><Button variant="academy" asChild><a href="#enrollment" data-enroll={course.id} onClick={() => setOpen(false)}>Enroll in this course <ArrowUpRight /></a></Button><Dialog.Close asChild><Button variant="ghost" size="icon" className="video-close" aria-label="Close course details"><X /></Button></Dialog.Close></Dialog.Content></Dialog.Portal></Dialog.Root>;
}
const academyCourses = courseCatalog.map((course, i) => ({ ...course, price: formatCourseFee(course.fee), Details: [CourseDetails0, CourseDetails1, CourseDetails2, CourseDetails3][i] ?? CourseDetails0 }));
function AcademyCourseIncludes() {
  return <section className="academy-section course-includes"><div className="academy-wrap"><div className="academy-section-heading"><div><span className="academy-kicker">Included in every course</span><h2>Real recipes.<br /><em>Professional foundations.</em></h2></div><p>Hands-on training. Small batches of {academySchedule.batchSize}.<br />Personal guidance in a professional kitchen.</p></div><ul className="course-benefits">{courseBenefits.map(item => <li key={item}><Check /><span>{item}</span></li>)}</ul><div className="course-support"><div><h3>Career support</h3><ul>{careerSupport.map(item => <li key={item}>{item}</li>)}</ul></div><div><h3>Certificate &amp; online verification</h3><p>Receive a professional course certificate with online verification.</p><p>Learn • Cook • Create • Succeed</p><p lang="bn">শিখুন • প্র্যাকটিস করুন • দক্ষ হোন • ক্যারিয়ার গড়ুন</p></div></div></div></section>;
}
const academyNavigation = [["Home", "top"], ["Courses", "courses"], ["Student life", "student-life"], ["Videos", "student-videos"], ["Reviews", "reviews"], ["Certificates", "certificates"], ["Contact", "contact"]];
const academyCourseIds = ["course-japanese-cuisine", "course-continental-cuisine", "course-classic-italian-pizza", "course-bakery-pastry"];
function useAcademyMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const targets = document.querySelectorAll<HTMLElement>(".academy-home main>section>div, .academy-course, .video-grid>article, .live-layout");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("academy-in-view"); observer.unobserve(entry.target); } });
    }, { threshold: 0.08 });
    targets.forEach(target => { target.classList.add("academy-reveal"); observer.observe(target); });
    return () => { observer.disconnect(); targets.forEach(target => target.classList.remove("academy-reveal", "academy-in-view")); };
  }, []);
}
function AcademyCourseMenu({ close }: { close: () => void }) {
  return <><div className="mega-heading"><div><span className="academy-kicker">Find your culinary direction</span><h2>Four courses. Endless possibilities.</h2></div><Button variant="link" asChild><a href="#courses" onClick={close}>Explore all courses <ArrowUpRight /></a></Button></div><div className="mega-courses">{academyCourses.map((course, i) => <a className="mega-course" key={course.name} href={`#${academyCourseIds[i]}`} onClick={close}><div className="mega-photo"><img src={course.image} alt={course.name + " dish"} /><span>0{i + 1}</span></div><div className="mega-course-title"><strong>{course.name}</strong><ArrowUpRight size={17} /></div><p>{course.description}</p><span className="mega-meta">1 month · 12 classes <strong>{course.price}</strong></span></a>)}</div></>;
}
function AcademyHeader({ menuOpen, toggleMenu, closeMenu }: { menuOpen: boolean; toggleMenu: () => void; closeMenu: () => void }) {
  const [coursesOpen, setCoursesOpen] = useState(false);
  const closeCourses = () => setCoursesOpen(false);
  useEffect(() => {
    if (!coursesOpen) return;
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") { closeCourses(); document.querySelector<HTMLButtonElement>('.academy-nav [aria-controls="courses-mega-menu"]')?.focus(); } };
    const outside = (event: PointerEvent) => { if (event.target instanceof Element && !event.target.closest(".academy-header")) closeCourses(); };
    document.addEventListener("keydown", escape); document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("keydown", escape); document.removeEventListener("pointerdown", outside); };
  }, [coursesOpen]);
  return <header className="academy-header" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) closeCourses(); }}><div className="academy-wrap academy-header-inner">
    <a className="academy-brand" href="#top" aria-label="Bangladesh Chef Academy home"><img className="academy-brand-logo" src={brandLogo} alt="Bangladesh Chef Academy — Skills for Global Kitchens" width={64} height={64} /><span><strong>Bangladesh Chef</strong><small>Academy · Culinary arts</small></span></a>
    <nav className="academy-nav" aria-label="Main">{academyNavigation.map(([label, id]) => id === "courses" ? <Button key={id} variant="ghost" className="mega-trigger" aria-expanded={coursesOpen} aria-controls="courses-mega-menu" onClick={() => setCoursesOpen(value => !value)}>Courses <ChevronDown className={coursesOpen ? "mega-chevron-open" : ""} /></Button> : <a key={id} href={`#${id}`} onClick={closeCourses}>{label}</a>)}</nav>
    <div className="flex items-center gap-3"><Button asChild variant="academy" className="hidden sm:inline-flex"><a href="#enrollment" data-enroll="">Enroll now <ArrowUpRight /></a></Button><Button variant="academyMenu" size="icon" onClick={toggleMenu} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-menu">{menuOpen ? <X /> : <Menu />}</Button></div>
  </div>{coursesOpen && <div id="courses-mega-menu" className="academy-mega-menu"><div className="academy-wrap"><AcademyCourseMenu close={closeCourses} /></div></div>}{menuOpen && <nav id="mobile-menu" className="academy-mobile-nav" aria-label="Mobile">{academyNavigation.map(([label,id]) => id === "courses" ? <div key={id}><Button variant="ghost" className="mobile-courses-trigger" aria-expanded={coursesOpen} aria-controls="mobile-course-list" onClick={() => setCoursesOpen(value => !value)}>Courses <ChevronDown /></Button>{coursesOpen && <div id="mobile-course-list"><AcademyCourseMenu close={() => { closeCourses(); closeMenu(); }} /></div>}</div> : <a key={id} href={`#${id}`} onClick={() => { closeCourses(); closeMenu(); }}>{label}</a>)}<Button variant="academy" asChild><a href="#enrollment" data-enroll="" onClick={closeMenu}>Enroll now <ArrowUpRight /></a></Button></nav>}</header>;
}
function AcademyHero() {
  return <section id="top" className="academy-hero"><img className="academy-hero-photo" src="/site-assets/c654d26dcafad152.jpg" alt="Chef guiding students in a professional culinary training kitchen" fetchPriority="high" /><div className="academy-wrap"><div className="academy-hero-copy"><span className="academy-kicker">A little passion. A world of possibility.</span><h1>Bangladesh<br />Chef Academy<span className="block"><em>Made for your future.</em></span></h1><p>Good food starts with great skills. Find yours through hands-on cooking, international cuisines, and the joy of creating something extraordinary.</p><div className="academy-hero-actions"><Button variant="academy" asChild><a href="#courses">Find your course <ArrowUpRight /></a></Button><Button variant="academyOutline" asChild><a href="#student-videos"><Play /> Student cooking stories</a></Button></div><div className="hero-chips"><span><Check /> Hands-on learning</span><span><Check /> Chef-led training</span><span><Check /> International cuisines</span></div></div></div><span className="hero-location"><ChefHat /> Your next chapter starts in the kitchen.</span></section>;
}
function AcademyBrandBanner() {
  return <section className="academy-brand-banner" aria-label="Bangladesh Chef Academy — Skills for Global Kitchens"><div className="academy-wrap"><img src={brandBanner.url} alt="Bangladesh Chef Academy — Skills for Global Kitchens. Professional Chef Training, International Standards, Career-Focused Learning." loading="lazy" /></div></section>;
}
function AcademyFacts() {
 return <section className="academy-facts" aria-label="Training at a glance"><div className="academy-wrap academy-facts-inner">{[["01", "Month per course"], ["12", "Classes per course"], ["10", "Hands-on practical classes"], ["04", "Culinary disciplines"]].map(([value,label]) => <article key={label}><strong>{value}</strong><span>{label}</span></article>)}</div></section>;
}
function AcademyCourses() {
 return <section id="courses" className="academy-section"><div className="academy-wrap"><div className="academy-section-heading"><div><span className="academy-kicker">Short &amp; Basic Courses</span><h2>Small steps.<br /><em>Extraordinary skills.</em></h2></div><p>Pick your passion. Learn the techniques.<br />Make something you’re proud of.</p></div><div className="academy-course-grid">{academyCourses.map(({name,image,price,description,Details},i) => <article className="academy-course" key={name} id={["course-japanese-cuisine","course-continental-cuisine","course-classic-italian-pizza","course-bakery-pastry"][i]}><div className="academy-course-image"><img src={image} alt={name + " course dish"} loading="lazy" /><span>{i === 0 ? "Signature course" : "Hands-on course"}</span></div><div className="course-body"><span className="course-category"><ChefHat /> Short &amp; Basic / 0{i+1}</span><h3>{name}</h3><p>{description}</p><div className="course-duration"><span><Clock3 /> {academySchedule.months} month</span><span><Layers /> {academySchedule.classes} classes</span></div><div className="academy-course-meta"><div><span>Course fee</span><strong className="block">{price}</strong></div><Details /></div><div className="academy-course-actions"><Button variant="academy" asChild><a href="#enrollment" data-enroll={courseCatalog[i]?.id}>Enroll now <ArrowUpRight /></a></Button></div></div></article>)}</div></div></section>;
}
const kitchenHighlights = [
 { image:"/site-assets/800b2f0309b3a34b.jpg",title:"The kitchen is your classroom.",description:"Learn together, prepare together, and bring every plate to life." },
 { image:"/site-assets/42146aca0ff874d6.jpg",title:"Your ideas. Your finishing touch.",description:"From the first ingredient to the final garnish, make every detail count." },
 { image:"/site-assets/f8809c62d87d447e.jpg",title:"Get a feel for the craft.",description:"Discover the patience, precision, and practice behind beautiful food." },
 { image:"/site-assets/57ed8d6773d17840.jpg",title:"Confidence comes with practice.",description:"Build your technique through hands-on cooking in a professional kitchen." },
];
function useAutomaticMedia() {
 const [allowed, setAllowed] = useState(false);
 useEffect(() => {
   const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
   const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
   const sync = () => setAllowed(allowAutomaticPlayback(motion.matches, Boolean(connection?.saveData)));
   sync(); motion.addEventListener('change', sync); connection?.addEventListener('change', sync);
   return () => { motion.removeEventListener('change', sync); connection?.removeEventListener('change', sync); };
 }, []);
 return allowed;
}
function AcademyKitchen() {
 const allowed = useAutomaticMedia();
 const autoplay = useRef(Autoplay({delay:kitchenAdvanceMs, playOnInit:false, stopOnMouseEnter:true, stopOnFocusIn:true, stopOnInteraction:false}));
 const [ref, api] = useEmblaCarousel({loop:true,align:"start"}, [autoplay.current]);
 useEffect(() => { if (!api) return; if (allowed) autoplay.current.play(); else autoplay.current.stop(); }, [api, allowed]);
 const [selected,setSelected] = useState(0);
 useEffect(() => { if (!api) return; const sync=()=>setSelected(api.selectedScrollSnap());sync();api.on("select",sync);return ()=>{api.off("select",sync);}; },[api]);
 return <section className="academy-section kitchen-section" id="student-life"><div className="academy-wrap"><div className="academy-section-heading"><div><span className="academy-kicker">Beyond the recipe</span><h2>A taste of<br /><em>life in our kitchen.</em></h2></div><p>A little teamwork. A lot of creativity.<br />This is where your skills take shape.</p></div><div className="kitchen-viewport" ref={ref}><div className="kitchen-track">{kitchenHighlights.map(item=><article className="kitchen-slide" key={item.title}><img src={item.image} alt={item.title} loading="lazy" /><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></div><div className="slider-bottom"><span>0{selected+1} / 0{kitchenHighlights.length}</span><div className="slider-controls"><Button variant="ghost" size="icon" aria-label="Previous kitchen highlight" title="Previous highlight" onClick={()=>api?.scrollPrev(!allowed)}><ArrowLeft /></Button><Button variant="ghost" size="icon" aria-label="Next kitchen highlight" title="Next highlight" onClick={()=>api?.scrollNext(!allowed)}><ArrowRight /></Button></div></div></div></section>;
}
function AcademyLive() {
 return <section className="academy-section live-section" id="training"><div className="academy-wrap"><div className="live-layout"><div className="live-image"><img src="/site-assets/bbf7e7b7b544e5aa.jpg" alt="Chef demonstrating ingredient preparation" loading="lazy" /><span className="live-label"><Radio /> Cooking, up close</span></div><div className="live-copy"><span className="academy-kicker">See the technique. Learn the craft.</span><h2>Cooking classes.<br /><em>Real-time inspiration.</em></h2><p>Explore chef-led demonstrations, practical techniques, and the details that make a dish. Ask the academy about live cooking classes and upcoming sessions.</p><div className="live-topics"><span>Knife skills</span><span>Perfect plating</span><span>Kitchen essentials</span></div><span className="live-status"><Clock3 /> Live session schedule to be announced</span><Button variant="academy" asChild><a href="#contact">Ask about cooking classes <ArrowUpRight /></a></Button></div></div><AcademyVideoGallery /></div></section>;
}
function AcademyEnrollment() {
 return <section id="enrollment" className="academy-section academy-enrollment"><div className="academy-wrap academy-enrollment-grid"><img src="/site-assets/3d25da623779f7da.jpg" className="academy-enrollment-photo" alt="Chef carefully finishing a plated dish" loading="lazy" /><div><span className="academy-kicker">The next step is yours</span><h2>Bring your passion.<br /><em>We’ll bring the practice.</em></h2><p>Admissions are open. Enroll today and start learning tomorrow. Choose one of our four batches to fit your day.</p><div className="admission-schedule"><strong>{academySchedule.batches} batches · {academySchedule.start}–{academySchedule.end}</strong><p>{academySchedule.classHours}-hour classes · {academySchedule.practical} practical + {academySchedule.theory} theory sessions over {academySchedule.months} month</p></div><ol className="academy-steps"><li><span>01</span><strong>Find the course that excites you.</strong></li><li><span>02</span><strong>Enquire about admission and availability.</strong></li><li><span>03</span><strong>Confirm your enrollment and class schedule.</strong></li></ol><Button variant="academy" asChild><a href="#enrollment" data-enroll="">Enroll now <ArrowUpRight /></a></Button></div></div></section>;
}
function AcademyReviews() {
 return <section id="reviews" className="academy-section academy-review-section"><div className="academy-wrap review-layout"><div><span className="academy-kicker">Student voices</span><h2>Good food.<br /><em>Stories worth sharing.</em></h2><p className="review-caption">A space for the people behind the plates.</p></div><div className="academy-review-empty"><Quote size={38} /><div><h3>Our first student stories<br />are still being written.</h3><p>No student reviews yet. Real experiences and honest feedback will appear here as our students share them.</p><Button variant="link" className="course-detail-trigger mt-4" asChild><a href="#contact">Talk to the academy <ArrowUpRight /></a></Button></div></div></div></section>;
}
const academyFAQs = [
 ["How long is each class?", "Each class lasts 2 hours. Every course has 12 classes over one month: 10 practical and 2 theory sessions."],
 ["How many students are in a batch?", "Small batches of just 6 learners allow hands-on practice and personal guidance."],
 ["Do courses include a certificate?", "Courses include a professional course certificate with online verification, plus chef interview, CV, grooming, and overseas job preparation support."],
 ["Do I need previous cooking experience?","Our Short & Basic courses build essential techniques through practical training. Contact the academy to discuss the best course for your starting point."],
 ["How long is each course?","Each course runs for one month, with 12 classes: 10 practical sessions and 2 theory classes."],
 ["Which course can I choose?","Choose Japanese Cuisine (Sushi), Continental Cuisine, Classic Italian Pizza, or Baking & Pastry under our Short & Basic Course category."],
 ["How do I enroll?","Admissions are open. Choose your course and one of four batches between 11:00 AM and 9:00 PM. Enroll today and start learning tomorrow; contact the academy to confirm your batch."],
];
function AcademyFAQ() {
 const [open,setOpen]=useState<number|null>(1);
 return <section className="academy-section" id="about"><div className="academy-wrap faq-layout"><div><span className="academy-kicker">A few things you might wonder</span><h2>Curious minds.<br /><em>Great beginnings.</em></h2></div><div className="faq-list">{academyFAQs.map(([question,answer],i)=><article key={question}><Button variant="ghost" aria-expanded={open===i} aria-controls={`faq-${i}`} onClick={()=>setOpen(open===i?null:i)}>{question}{open===i?<Minus />:<Plus />}</Button>{open===i&&<p id={`faq-${i}`}>{answer}</p>}</article>)}</div></div></section>;
}


function AcademyInquiryForm() {
  const submitInquiry = useServerFn(submitCourseInquiry);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [course, setCourse] = useState('');
  useEffect(() => {
    const pickCourse = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest('[data-bca-course]') : null;
      const value = link?.getAttribute('data-bca-course');
      if (value && inquiryCourses.some(item => item.id === value)) { setCourse(value); setSent(false); }
    };
    document.addEventListener('click', pickCourse);
    return () => document.removeEventListener('click', pickCourse);
  }, []);
  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const parsed = courseInquirySchema.safeParse(Object.fromEntries(new FormData(form)));
    setError('');
    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach(issue => { next[String(issue.path[0])] = issue.message; });
      setErrors(next);
      const first = form.elements.namedItem(Object.keys(next)[0] ?? "name");
      if (first instanceof HTMLElement) first.focus();
      return;
    }
    setErrors({}); setBusy(true);
    try { await submitInquiry({ data: parsed.data }); setSent(true); form.reset(); setCourse(''); }
    catch { setError('Your inquiry could not be sent. Please try again.'); }
    finally { setBusy(false); }
  }
  if (sent) return <div className="inquiry-success" role="status"><Check size={32} /><h3>Inquiry received.</h3><p>Your chosen course and contact details have been sent to the academy for follow-up.</p><Button variant="academyOutline" onClick={() => setSent(false)}>Send another inquiry <ArrowRight /></Button></div>;
  return <form className="inquiry-form" noValidate onSubmit={send} aria-labelledby="contact-form-title">
    <span className="academy-kicker">Your next chapter</span><h3 id="contact-form-title">Course inquiry</h3><p>Tell us which course interests you.</p>
    <div className="inquiry-fields">
      {[{id:'name',label:'Full name *',type:'text',auto:'name',max:100},{id:'phone',label:'Phone number *',type:'tel',auto:'tel',max:20},{id:'email',label:'Email address (optional)',type:'email',auto:'email',max:255}].map(field => <div key={field.id}><label htmlFor={field.id}>{field.label}</label><input id={field.id} name={field.id} type={field.type} autoComplete={field.auto} maxLength={field.max} required={field.id !== 'email'} aria-invalid={Boolean(errors[field.id])} aria-describedby={errors[field.id] ? `${field.id}-error` : undefined} />{errors[field.id] && <small className="inquiry-error" id={`${field.id}-error`}>{errors[field.id]}</small>}</div>)}
      <div><label htmlFor="course">Course of interest *</label><select id="course" name="course" value={course} onChange={event => setCourse(event.target.value)} required aria-invalid={Boolean(errors['course'])} aria-describedby={errors['course'] ? 'course-error' : undefined}><option value="">Select a course</option>{inquiryCourses.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select>{errors['course'] && <small className="inquiry-error" id="course-error">{errors['course']}</small>}</div>
      <div className="inquiry-wide"><label htmlFor="message">Your questions (optional)</label><textarea id="message" name="message" maxLength={1000} rows={4} />{errors['message'] && <small className="inquiry-error">{errors['message']}</small>}</div>
    </div><div hidden aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></div>
    <p className="inquiry-privacy">Your details are shared only with the academy to respond to your inquiry.</p>
    {error && <p className="inquiry-error" role="alert">{error}</p>}
    <Button type="submit" variant="academy" disabled={busy}>{busy ? 'Sending inquiry…' : 'Send course inquiry'}<ArrowUpRight /></Button>
  </form>;
}

function AcademyVideoGallery() {
  const [category, setCategory] = useState('All');
  const photoIds = ["IMG_0158","IMG_0160","IMG_0165","IMG_0263","IMG_0326","IMG_0168","IMG_0126","IMG_0325","IMG_0327","IMG_0328","IMG_0330","IMG_0329"];
  const videoIds = ["IMG_0161","IMG_0306","IMG_0308","IMG_0320","IMG_0321","IMG_0337"];
  const [active, setActive] = useState<StudentMedia | null>(null);
  const [playError, setPlayError] = useState(false);
  const gallery = useRef<HTMLDivElement>(null);
  const allowed = useAutomaticMedia();
  useEffect(() => {
    const videos = Array.from(gallery.current?.querySelectorAll<HTMLVideoElement>('.video-still video') ?? []);
    const visibility = new Map<HTMLVideoElement, number>();
    const manuallyPaused = new Set<HTMLVideoElement>();
    let selected: HTMLVideoElement | null = null;
    let switching = false;
    const pause = (video: HTMLVideoElement) => { switching = true; video.pause(); switching = false; };
    const sync = () => {
      const next = !active && !document.hidden && allowed ? mostVisibleVideo(visibility) : null;
      if (selected !== next) {
        for (const video of videos) if (video !== next) pause(video);
        selected = next;
        if (next && !manuallyPaused.has(next)) {
          next.muted = true;
          void next.play().catch(() => { /* Native controls remain available if autoplay is blocked. */ });
        }
      }
    };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        visibility.set(video, entry.intersectionRatio);
        if (entry.intersectionRatio < 0.5) { pause(video); manuallyPaused.delete(video); }
      }
      sync();
    }, {threshold:[0, 0.25, 0.5, 0.75, 1]});
    const onPlay = (event: Event) => {
      const target = event.currentTarget as HTMLVideoElement;
      for (const video of videos) if (video !== target) pause(video);
      manuallyPaused.delete(target); selected = target;
    };
    const onPause = (event: Event) => {
      if (!switching && selected === event.currentTarget) manuallyPaused.add(event.currentTarget as HTMLVideoElement);
    };
    for (const video of videos) { observer.observe(video); video.addEventListener('play', onPlay); video.addEventListener('pause', onPause); }
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect(); document.removeEventListener('visibilitychange', sync);
      for (const video of videos) { video.removeEventListener('play', onPlay); video.removeEventListener('pause', onPause); pause(video); }
    };
  }, [category, allowed, active]);
  return <div id="student-videos" className="student-gallery" ref={gallery}>
    <div className="video-heading"><div><span className="academy-kicker">Students in action</span><h3>From our students’ kitchens.</h3></div><span>{videoIds.length} videos · {photoIds.length} photos</span></div>
    <div className="video-filters" role="group" aria-label="Filter student videos">{['All', 'Cooking', 'Plating', 'Baking'].map(item => <Button key={item} variant="ghost" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</Button>)}</div>
    {([["Student photography",studentPhotos,photoIds],["Student videos",studentCookingVideos,videoIds]] as const).map(([heading,items,ids])=><section className="student-media-row" key={heading}><div className="student-row-heading"><h4>{heading==="Student videos"?"Student videos":"Student photos"}</h4><div className="student-row-arrows">{[-1,1].map(direction=><button key={direction} type="button" aria-label={direction<0?"Previous "+heading:"Next "+heading} onClick={event=>{const track=event.currentTarget.closest("section")?.querySelector(".video-grid");if(track)track.scrollBy({left:direction*track.clientWidth*.8,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});}}>{direction<0?"←":"→"}</button>)}</div></div><div className="video-grid" tabIndex={0} aria-label={heading}>{items.filter(item => ids.includes(item.id) && (category === 'All' || item.category === category)).map(video => <article key={video.id}><div className="video-still">{video.src ? <video src={video.src} poster={video.image} controls muted playsInline preload="none" aria-label={video.title} /> : <img src={video.image} alt={video.description} loading="lazy" />}<Button variant="academy" size="icon" className={video.src ? "video-expand" : "video-play"} aria-label={video.src ? `Open ${video.title}` : `View ${video.title} ${video.id}`} title={video.src ? 'Open full video' : 'View photo'} onClick={() => { setPlayError(false); setActive(video); }}>{video.src ? <Maximize2 /> : <Plus />}</Button><span>{video.src ? 'Video' : 'Photo'}</span></div><h4>{video.title}</h4><p>{video.category} · {video.description}</p></article>)}</div></section>)}
    <Dialog.Root open={Boolean(active)} onOpenChange={open => { if (!open) setActive(null); }}><Dialog.Portal><Dialog.Overlay className="video-overlay" /><Dialog.Content className="video-dialog" aria-describedby="video-description"><Dialog.Title>{active?.title}</Dialog.Title><Dialog.Description id="video-description">{active?.description}</Dialog.Description><Dialog.Close asChild><Button variant="ghost" size="icon" className="video-close" aria-label={active?.src ? 'Close video' : 'Close photo'}><X /></Button></Dialog.Close>{active?.src ? <video key={active.src} controls autoPlay={allowed} muted playsInline preload="metadata" poster={active.image} onError={() => setPlayError(true)} src={active.src} aria-label={active.title} /> : active && <img className="student-photo-full" src={active.image} alt={active.title} />}{playError && <p role="alert">This recording is unavailable right now. Please try again later.</p>}</Dialog.Content></Dialog.Portal></Dialog.Root>
  </div>;
}

function AcademyRegistration({ course, close }: { course: string | null; close: () => void }) {
  const submit = useServerFn(submitRegistration);
  const [busy,setBusy] = useState(false);
  const [reference,setReference] = useState('');
  const [errors,setErrors] = useState<Record<string,string>>({});
  const [error,setError] = useState('');
  const [preview,setPreview] = useState('');
  useEffect(() => {setReference('');setErrors({});setError('');setPreview('');},[course]);
  useEffect(() => () => {if(preview)URL.revokeObjectURL(preview);},[preview]);
  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); if(busy)return;
    const form=event.currentTarget; const payload=new FormData(form);
    const parsed=registrationSchema.safeParse(Object.fromEntries(payload));
    const next:Record<string,string>={};
    if(!parsed.success)parsed.error.issues.forEach(issue=>{next[String(issue.path[0])]=issue.message;});
    const file=payload.get('photo'); const issue=photoIssue(file instanceof File ? file : null);
    if(issue)next['photo']=issue;
    setErrors(next);setError('');
    if(Object.keys(next).length){const first=form.elements.namedItem(Object.keys(next)[0] || 'name');if(first instanceof HTMLElement)first.focus();return;}
    setBusy(true);
    try{const result=await submit({data:payload});setReference(result.reference);form.reset();setPreview('');}
    catch(e){setError(e instanceof Error ? e.message : 'Registration could not be saved. Please try again.');}
    finally{setBusy(false);}
  }
  const fields = [{id:'name',label:'Full name',type:'text',max:100,auto:'name'},{id:'phone',label:'Phone number',type:'tel',max:20,auto:'tel'},{id:'email',label:'Email address',type:'email',max:255,auto:'email'},{id:'location',label:'City / location',type:'text',max:150,auto:'address-level2'},{id:'passport_number',label:'Passport number',type:'text',max:30,auto:'off'},{id:'nid_number',label:'NID number',type:'text',max:30,auto:'off'}];
  const renderField = (field: typeof fields[number]) => <div key={field.id}><label htmlFor={'reg-'+field.id}>{field.label} <span aria-hidden="true">*</span></label><input id={'reg-'+field.id} name={field.id} type={field.type} maxLength={field.max} autoComplete={field.auto} required aria-invalid={Boolean(errors[field.id])} aria-describedby={errors[field.id]?'reg-error-'+field.id:undefined} />{errors[field.id]&&<small className="inquiry-error" id={'reg-error-'+field.id}>{errors[field.id]}</small>}</div>;
  return <Dialog.Root open={course!==null} onOpenChange={open=>{if(!open && !busy)close();}}><Dialog.Portal><Dialog.Overlay className="video-overlay" /><Dialog.Content className="video-dialog registration-dialog" onEscapeKeyDown={event=>{if(busy)event.preventDefault();}} onPointerDownOutside={event=>{if(busy)event.preventDefault();}}>
    <header className="registration-heading"><span className="form-emblem"><ChefHat aria-hidden="true" /></span><div><span className="form-eyebrow">Bangladesh Chef Academy</span><Dialog.Title>Student registration</Dialog.Title><Dialog.Description>Course enrollment</Dialog.Description></div></header>
    <Dialog.Close asChild><Button variant="ghost" size="icon" className="video-close" aria-label="Close registration" disabled={busy}><X /></Button></Dialog.Close>
    {reference ? <div className="inquiry-success" role="status"><Check size={32} /><h3>Registration received</h3><p>Your details and photo have been saved privately for academy review.</p><p>Reference: <span className="registration-reference">{reference}</span></p><Button variant="academy" onClick={close}>Done <Check /></Button></div> : <form noValidate onSubmit={send} aria-busy={busy}><fieldset disabled={busy}>
      <fieldset className="registration-group"><legend><UserRound aria-hidden="true" /> Personal &amp; contact details</legend><div className="inquiry-fields">{fields.slice(0,3).map(renderField)}</div></fieldset>
      <fieldset className="registration-group"><legend><FileCheck2 aria-hidden="true" /> Identity &amp; course</legend><div className="inquiry-fields">{fields.slice(4).map(renderField)}<div className="inquiry-wide"><label htmlFor="reg-course">Course selection *</label><select id="reg-course" name="course" defaultValue={course || ''} required aria-invalid={Boolean(errors['course'])} aria-describedby={errors['course']?'reg-error-course':undefined}><option value="">Select your course</option>{courseCatalog.map(item=><option value={item.id} key={item.id}>{item.name} — {formatCourseFee(item.fee)}</option>)}</select>{errors['course']&&<small className="inquiry-error" id="reg-error-course">{errors['course']}</small>}</div></div></fieldset>
      <fieldset className="registration-group"><legend><MapPin aria-hidden="true" /> Location &amp; address</legend><div className="inquiry-fields">{fields.slice(3,4).map(renderField)}<div className="inquiry-wide"><label htmlFor="reg-address">Full address *</label><textarea id="reg-address" name="address" maxLength={500} rows={3} autoComplete="street-address" required aria-invalid={Boolean(errors['address'])} aria-describedby={errors['address']?'reg-error-address':undefined} />{errors['address']&&<small className="inquiry-error" id="reg-error-address">{errors['address']}</small>}</div></div></fieldset>
      <fieldset className="registration-group"><legend><Upload aria-hidden="true" /> Student photo</legend><div className="inquiry-fields"><div className="inquiry-wide registration-upload"><label htmlFor="reg-photo">Student photo *</label><input id="reg-photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" required aria-invalid={Boolean(errors['photo'])} aria-describedby={'reg-photo-note'+(errors['photo']?' reg-error-photo':'')} onChange={event=>{const file=event.target.files?.[0];setPreview(file && !photoIssue(file)?URL.createObjectURL(file):'');}} /><small id="reg-photo-note">JPG, PNG, or WebP · Maximum 5 MB</small>{preview&&<img className="registration-preview" src={preview} alt="Selected student photo" />}{errors['photo']&&<small className="inquiry-error" id="reg-error-photo">{errors['photo']}</small>}</div></div></fieldset>
      <div hidden aria-hidden="true"><label htmlFor="reg-website">Website</label><input id="reg-website" name="website" defaultValue="" tabIndex={-1} autoComplete="off" /></div>
      <div className="registration-submit"><p className="registration-privacy"><ShieldCheck aria-hidden="true" /><span>Your contact details, identity numbers, and photo are private and available only to academy management. Submission is an application, not confirmation of admission.</span></p>{error&&<p role="alert" className="inquiry-error">{error}</p>}<Button type="submit" variant="academy" disabled={busy}>{busy?<LoaderCircle className="media-spinner" />:<ArrowUpRight />}{busy?'Submitting registration…':'Submit registration'}</Button></div>
    </fieldset></form>}</Dialog.Content></Dialog.Portal></Dialog.Root>;
}
function AcademyCertificateVerification() {
 const verifyByNumber=useServerFn(verifyCertificate);
 const verifyByIdentity=useServerFn(verifyStudentCertificate);
 const [mode,setMode]=useState<'number'|'identity'>('number');
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 const [result,setResult]=useState<{records:Array<{certificate_number:string;student_name:string;course:string;issued_on:string;status:string}>} | null>(null);
 function switchMode(next:'number'|'identity'){
  if(busy || next===mode)return;
  setMode(next);setResult(null);setError('');
 }
 async function check(event:React.FormEvent<HTMLFormElement>){
  event.preventDefault();if(busy)return;
  const raw=Object.fromEntries(new FormData(event.currentTarget));
  setResult(null);setError('');
  if(mode==='number'){
   const parsed=certificateLookupSchema.safeParse(raw);
   if(!parsed.success){setError(parsed.error.issues[0]?.message || 'Enter the complete certificate number.');return;}
   setBusy(true);
   try{const res=await verifyByNumber({data:parsed.data});setResult({records:res.record?[res.record]:[]});}
   catch{setError('Verification unavailable. Please try again.');}
   finally{setBusy(false);}
   return;
  }
  const parsed=studentCertificateLookupSchema.safeParse(raw);
  if(!parsed.success){setError(parsed.error.issues[0]?.message || 'Check your details.');return;}
  setBusy(true);
  try{setResult(await verifyByIdentity({data:parsed.data}));}
  catch{setError('Verification unavailable. Please try again.');}
  finally{setBusy(false);}
 }
 return <section id="certificates" className="academy-section certificate-section"><div className="academy-wrap certificate-layout certificate-reference-layout"><div className="certificate-reference-hero"><span className="certificate-emblem"><ShieldCheck aria-hidden="true" /></span><span className="academy-kicker">Academy credentials</span><h2>Earned with skill.<br/><em>Verified with confidence.</em></h2><p>Every culinary achievement deserves recognition. Verify your official academy credentials in seconds.</p></div><div className="certificate-steps">{[["Enter your details","Type your certificate number, or search using your Passport or NID number."],["We check our records","We match your details against official academy records."],["Get instant confirmation","See the student name, course and certificate status."]].map(([title,description],i)=><article key={title}><span>{i+1}</span><h3>{title}</h3><p>{description}</p></article>)}</div><div className="certificate-tool"><div className="certificate-tool-heading"><FileCheck2/><div><h3>Verify your certificate</h3><p>Official Bangladesh Chef Academy records</p></div></div><div className="certificate-tabs" role="tablist" aria-label="Verification method"><button type="button" role="tab" aria-selected={mode==='number'} onClick={()=>switchMode('number')}>Certificate number</button><button type="button" role="tab" aria-selected={mode==='identity'} onClick={()=>switchMode('identity')}>Passport / NID</button></div><form key={mode} className="inquiry-fields" onSubmit={check} onChange={()=>{setResult(null);setError('');}} aria-busy={busy} noValidate><fieldset disabled={busy} className="inquiry-wide grid gap-4">{mode==='number'?<div><label htmlFor="verify-number">Certificate number *</label><input id="verify-number" name="number" required maxLength={64} autoComplete="off" placeholder="e.g. BCA-2026-0001"/></div>:<><div><label htmlFor="verify-identity">Passport / NID number *</label><input id="verify-identity" name="identity" required maxLength={30} autoComplete="off" placeholder="Enter passport or NID number"/></div><div><label htmlFor="verify-phone">Phone number (optional)</label><input id="verify-phone" name="phone" type="tel" maxLength={20} autoComplete="off" placeholder="Registered phone number"/></div></>}<Button type="submit" variant="academy" disabled={busy}>{busy?<LoaderCircle className="media-spinner"/>:<Search/>}{busy?'Checking…':'Verify certificate'}</Button></fieldset></form><p className="certificate-hint">{mode==='number'?'Enter the exact certificate number printed on your official academy certificate.':'Matches certificates linked to your student registration. Your identity details are used for matching only and are not displayed.'}</p><div className="certificate-feedback" aria-live="polite">{busy?<div className="certificate-state"><LoaderCircle className="media-spinner"/><p>Checking official records…</p></div>:error?<div role="alert" className="certificate-state certificate-state-error"><AlertCircle/><p>{error}</p></div>:result?result.records.length?result.records.map(record=><div key={record.certificate_number} className="certificate-result"><div className={'certificate-status '+(record.status==='valid'?'':'certificate-status-revoked')}><ShieldCheck/><h3>{record.status==='valid'?'Certificate verified':'Certificate not valid'}</h3></div><dl><dt>Student</dt><dd>{record.student_name}</dd><dt>Course</dt><dd>{courseCatalog.find(c=>c.id===record.course)?.name || record.course}</dd><dt>Certificate number</dt><dd>{record.certificate_number}</dd><dt>Issue date</dt><dd>{record.issued_on}</dd><dt>Status</dt><dd>{record.status}</dd></dl></div>):<div className="certificate-state"><Search/><p>No matching issued certificate. Check your details or contact the academy.</p></div>:<div className="certificate-state"><ShieldCheck/><p>Ready to verify your academy credentials.</p></div>}</div></div></div></section>;
}
