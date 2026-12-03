import SectionHeading from "@/components/SectionHeading";
import Skyline from "@/components/illustrations/Skyline";
import { links } from "@/data/links";

export default function Events() {
    return (
        <section
            id="events"
            aria-labelledby="events-heading"
            className="relative isolate mx-auto flex max-w-[1240px] flex-col gap-10 px-5 pt-20 pb-[calc(2rem+29vw+72px)] md:px-7 md:pt-28 md:pb-[310px]"
        >
            <Skyline className="absolute bottom-12 left-1/2 -z-10 -ml-[50vw] hidden h-[200px] w-screen md:block" />
            <Skyline
                compact
                className="absolute bottom-8 left-1/2 -z-10 -ml-[50vw] block aspect-[690/200] w-screen md:hidden"
            />
            <SectionHeading id="events-heading">Pull up.</SectionHeading>
            <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-8 pt-2">
                <div className="flex max-w-[640px] flex-col gap-3.5">
                    <p className="font-display text-[clamp(32px,3.6vw,48px)] leading-[1.02] font-extrabold tracking-[-0.025em]">
                        Winter events are{" "}
                        <span className="text-brand-red">coming soon.</span>
                    </p>
                    <p className="text-lg leading-relaxed text-ink-soft">
                        We're locking in dates and rooms now. Slack hears about
                        them first.
                    </p>
                </div>
                <a
                    href={links.slack}
                    className="w-full rounded-full bg-ink px-7 py-4 text-center text-[17px] font-bold whitespace-nowrap text-white hover:bg-brand-red sm:w-auto"
                >
                    Join our Slack
                </a>
            </div>
        </section>
    );
}
