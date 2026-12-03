import SectionHeading from "@/components/SectionHeading";
import Skeleton from "@/components/Skeleton";
import { slackChannel, slackMessages } from "@/data/community";
import { links } from "@/data/links";

const avatarColors = ["bg-gold", "bg-brand-red", "bg-linen"];

const placeholderRows = [
    { name: "w-[110px]", lines: ["w-[92%]", "w-[64%]"] },
    { name: "w-[84px]", lines: ["w-[76%]"] },
    { name: "w-[124px]", lines: ["w-[86%]", "w-[48%]"] },
];

function Avatar({ index }: { index: number }) {
    return (
        <div
            aria-hidden="true"
            className={`size-10 shrink-0 rounded-full ${avatarColors[index % avatarColors.length]}`}
        />
    );
}

function Messages() {
    if (slackMessages.length > 0) {
        return (
            <ul className="flex flex-col gap-5">
                {slackMessages.map((message, index) => (
                    <li key={index} className="flex gap-3.5">
                        <Avatar index={index} />
                        <div className="flex flex-col gap-1">
                            <span className="text-[15px] font-bold">
                                {message.author}{" "}
                                <span className="font-mono text-xs font-normal text-stone">
                                    {message.time}
                                </span>
                            </span>
                            <span className="text-base leading-normal text-[#F2ECE6]">
                                {message.text}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        );
    }
    return (
        <div aria-hidden="true" className="flex flex-col gap-5">
            {placeholderRows.map((row, index) => (
                <div key={index} className="flex gap-3.5">
                    <Avatar index={index} />
                    <div className="flex flex-1 flex-col gap-2.5 pt-1">
                        <span className="flex items-center gap-2.5">
                            <Skeleton
                                tone="dark"
                                className={`h-3 ${row.name}`}
                            />
                            <Skeleton tone="dark" className="h-2.5 w-11" />
                        </span>
                        {row.lines.map((width) => (
                            <Skeleton
                                key={width}
                                tone="dark"
                                className={`h-3 ${width}`}
                            />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default function Community() {
    return (
        <section aria-labelledby="community-heading" className="bg-sand">
            <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-12 px-5 py-20 md:px-7 md:py-[104px]">
                <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-5">
                    <SectionHeading id="community-heading">
                        The group chat is half the club.
                    </SectionHeading>
                    <p className="text-lg leading-relaxed text-ink-soft">
                        Internship postings, study sessions, "does anyone have
                        the CPSC 331 notes", and people cheering when someone
                        gets an offer.
                    </p>
                    <a
                        href={links.slack}
                        className="self-start py-2.5 text-[17px] font-bold text-brand-red underline underline-offset-[5px] hover:text-brand-red-dark"
                    >
                        Join the Slack →
                    </a>
                </div>
                <div className="min-w-0 flex-[1.3_1_460px] overflow-hidden rounded-[18px] bg-ink text-white shadow-[12px_12px_0_var(--color-brand-red)]">
                    <div className="flex items-center gap-2 border-b border-night-line px-[18px] py-3.5">
                        <span className="size-3 rounded-full bg-brand-red" />
                        <span className="size-3 rounded-full bg-gold" />
                        <span className="size-3 rounded-full bg-[#6B5D53]" />
                        <span className="ml-3 font-mono text-[13px] text-linen">
                            # {slackChannel}
                        </span>
                    </div>
                    <div className="px-[18px] pt-5 pb-6">
                        <Messages />
                    </div>
                </div>
            </div>
        </section>
    );
}
