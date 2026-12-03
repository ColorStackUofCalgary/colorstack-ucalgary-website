import SectionHeading from "@/components/SectionHeading";
import ProgramIllustration from "@/components/illustrations/ProgramIllustration";
import { programs } from "@/data/programs";

export default function Programs() {
    return (
        <section
            id="programs"
            aria-labelledby="programs-heading"
            className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 md:px-7 pb-28"
        >
            <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-x-10 sm:gap-y-4 sm:text-left">
                <SectionHeading id="programs-heading">
                    What we actually do
                </SectionHeading>
                <span className="font-mono text-sm text-ink-soft">
                    // all free for members
                </span>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-x-10 gap-y-16 pt-4">
                {programs.map((program) => (
                    <article
                        key={program.title}
                        className="flex flex-col items-center gap-4 text-center sm:items-start sm:text-left"
                    >
                        <ProgramIllustration kind={program.illustration} />
                        <p className="mt-2 -mb-2 text-[17px] font-semibold text-brand-red italic">
                            {program.frequency}
                        </p>
                        <h3 className="font-display text-[30px] sm:min-h-[2.1em] sm:text-[32px] leading-[1.05] font-extrabold tracking-[-0.025em]">
                            {program.title}
                        </h3>
                        <p className="max-w-[420px] text-lg sm:max-w-[480px] leading-relaxed text-ink-soft">
                            {program.description}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    );
}
