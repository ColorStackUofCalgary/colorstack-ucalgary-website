import { links } from "@/data/links";

export default function About() {
    return (
        <section
            id="about"
            aria-label="About"
            className="mx-auto flex max-w-[1240px] flex-col items-center gap-8 px-5 md:px-7 pt-[72px] pb-24 text-center"
        >
            <p className="max-w-[980px] font-display text-[clamp(30px,3.6vw,50px)] leading-[1.18] font-semibold tracking-[-0.015em]">
                We want more Black and Latinx students at UCalgary to{" "}
                <em className="font-sans font-semibold text-brand-red italic">
                    finish
                </em>{" "}
                their tech degrees and{" "}
                <em className="font-sans font-semibold text-brand-red italic">
                    land
                </em>{" "}
                the jobs they came here for.
            </p>
            <p className="max-w-[620px] text-lg leading-relaxed text-ink-soft">
                Computer Science, Software Engineering, Data Science, or
                anything tech-adjacent. First year or fifth. If that's you, this
                is your crew.
            </p>
            <a
                href={links.colorstackNational}
                className="py-2.5 font-bold text-brand-red underline underline-offset-[5px] hover:text-brand-red-dark"
            >
                We're part of ColorStack National, 10,000+ members strong →
            </a>
        </section>
    );
}
