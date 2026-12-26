import Link from "next/link";
import EmailActions from "@/components/original/ui/EmailActions";

export default function ContactCTA() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-14">
      <div className="rounded-[2rem] border border-cyan-400/20 bg-cyan-400/[0.06] p-6 sm:p-10 md:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
          Let’s connect
        </p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight text-white md:text-4xl">
          Have a role or a project in mind?
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">
          I’m interested in backend and full-stack engineering roles, research
          collaborations, and opportunities to build reliable software.
        </p>
        <div className="mt-7">
          <EmailActions>
            <Link href="/contact" className="action-button action-secondary">
              Contact details →
            </Link>
          </EmailActions>
        </div>
      </div>
    </section>
  );
}
