import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 pb-16 pt-14 md:pb-24 md:pt-20">
      <div className="grid items-center gap-12 md:grid-cols-[1.35fr_0.85fr] md:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300 sm:text-sm">
            Software engineering · Digital forensics
          </p>
          <h1 className="mt-5 max-w-[13ch] text-5xl font-bold leading-[1.04] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-xl text-xl font-medium leading-8 text-slate-200 sm:text-2xl">
            Backend & Full-Stack Developer
          </p>
          <p className="mt-4 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            {profile.subtitle}
          </p>
          <div className="mt-6 border-l-2 border-cyan-400/50 pl-4 text-sm leading-6">
            <p className="font-medium text-slate-200">{profile.currentRole}</p>
            <p className="text-slate-400">{profile.organization}</p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/projects" className="action-button action-primary">
              View Projects <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <a
              href={profile.resumePath}
              download
              className="action-button action-secondary"
            >
              <Download size={16} aria-hidden="true" /> Download Resume
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-cyan-300"
            >
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-cyan-300"
            >
              LinkedIn ↗
            </a>
            <Link href="/contact" className="transition hover:text-cyan-300">
              Let’s connect →
            </Link>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-[340px] md:justify-self-end">
          <div
            className="pointer-events-none absolute -inset-4 rounded-[2.5rem] border border-cyan-400/10"
            aria-hidden="true"
          />
          <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5">
            <Image
              src="/images/profile/profile_img.jpeg"
              alt="Portrait of Yogesh Kumar Bandhe"
              width={768}
              height={1344}
              preload
              sizes="(max-width: 420px) 82vw, 340px"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <figcaption className="mt-5 flex items-start justify-between gap-4 text-sm leading-6">
            <span className="text-slate-400">
              Engineering reliable software.
              <br />
              Researching trustworthy systems.
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-cyan-300">
              3+ years
            </span>
          </figcaption>
        </figure>
      </div>
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-slate-400 md:mt-20">
        <p>Java · Python · TypeScript</p>
        <Link
          href="#selected-work"
          className="inline-flex items-center gap-2 text-cyan-300"
        >
          Explore selected work <ArrowDownRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
