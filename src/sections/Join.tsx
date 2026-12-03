import Wave from "@/components/Wave";
import { links } from "@/data/links";

export default function Join() {
    return (
        <section
            aria-labelledby="join-heading"
            className="relative overflow-hidden bg-gold text-ink"
        >
            <Wave flip className="z-10" />
            <div
                aria-hidden="true"
                className="absolute top-1/2 -right-[60px] -mt-[148px] hidden flex-col gap-[26px] md:flex"
            >
                <div className="h-24 w-[440px] rounded-[96px_96px_0_0] bg-brand-red" />
                <div className="h-24 w-[440px] rounded-[96px_0_96px_0] bg-brand-red" />
                <div className="h-24 w-[440px] rounded-[0_0_96px_96px] bg-brand-red" />
            </div>
            <div className="relative mx-auto flex max-w-[1240px] flex-col items-start gap-7 px-5 pt-24 pb-20 md:px-7 md:py-32">
                <h2
                    id="join-heading"
                    className="max-w-[720px] font-display text-[clamp(48px,6.4vw,96px)] leading-[0.92] font-extrabold tracking-[-0.03em] [font-stretch:80%]"
                >
                    One form. Free. You're in.
                </h2>
                <p className="max-w-[520px] text-lg md:text-[19px] leading-normal">
                    Takes about two minutes. Then come say hi on Slack and pick
                    an event to show up to.
                </p>
                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3.5">
                    <a
                        href={links.membershipForm}
                        className="rounded-full bg-ink px-[26px] py-4 text-center text-[17px] font-bold text-white hover:bg-brand-red"
                    >
                        Fill out the membership form →
                    </a>
                    <a
                        href={links.instagram}
                        className="rounded-full border-2 border-ink px-6 py-3.5 text-center text-[17px] font-bold text-ink hover:bg-ink hover:text-white"
                    >
                        Follow on Instagram
                    </a>
                </div>
            </div>
        </section>
    );
}
