import Skeleton from "@/components/Skeleton";
import Wave from "@/components/Wave";
import Contours from "@/components/illustrations/Contours";
import Ribbon from "@/components/illustrations/Ribbon";
import { heroPhotos, type HeroPhoto } from "@/data/heroPhotos";
import { links } from "@/data/links";
import { cn } from "@/lib/utils";

type FrameProps = {
    photo: HeroPhoto;
    floatClass: string;
    tapeClass: string;
    className?: string;
};

function PhotoFrame({ photo, floatClass, tapeClass, className }: FrameProps) {
    return (
        <figure
            className={cn(
                "relative flex max-w-[250px] flex-[1_1_200px] flex-col gap-2.5 bg-white px-2.5 pt-2.5 pb-3.5 shadow-[0_10px_0_var(--color-gold)]",
                floatClass,
                className
            )}
        >
            <div
                aria-hidden="true"
                className={cn(
                    "absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2",
                    tapeClass
                )}
            />
            {photo.src ? (
                <img
                    src={photo.src}
                    alt={photo.alt}
                    className="aspect-[4/5] w-full object-cover"
                />
            ) : (
                <div
                    role="img"
                    aria-label={photo.alt}
                    className="aspect-[4/5] w-full bg-[#D9CFC4]"
                />
            )}
            <figcaption className="flex gap-2 font-mono text-xs text-ink-soft">
                {photo.caption ?? (
                    <>
                        <Skeleton className="h-2.5 w-[46%]" />
                        <Skeleton className="h-2.5 w-[22%]" />
                    </>
                )}
            </figcaption>
        </figure>
    );
}

export default function Hero() {
    const [first, second] = heroPhotos;
    return (
        <section
            id="top"
            aria-labelledby="hero-heading"
            className="relative overflow-hidden bg-ink text-white"
        >
            <Contours className="absolute inset-0 block size-full" />
            <Ribbon className="absolute top-0 right-0 hidden h-full w-[48%] md:block" />
            <div className="relative z-10 mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-12 gap-y-14 px-5 pt-12 pb-28 md:px-7 md:pt-[72px] md:pb-[136px]">
                <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6 md:gap-7">
                    <h1
                        id="hero-heading"
                        className="font-display text-[clamp(50px,7.4vw,112px)] leading-[0.98] font-extrabold tracking-[-0.03em] [font-stretch:80%]"
                    >
                        Find your{" "}
                        <span className="mx-[0.02em] mb-[0.06em] inline-block rounded-[0.2em_0.2em_0.2em_0.04em] bg-brand-red px-[0.14em] pt-[0.04em] pb-[0.1em] leading-[0.86]">
                            people
                        </span>{" "}
                        in tech at <span className="text-gold">UCalgary.</span>
                    </h1>
                    <p className="max-w-[520px] text-lg leading-normal text-linen md:text-xl">
                        A home for Black and Latinx students in computing. We
                        trade resume edits, interview tips and internship leads,
                        and we show up for each other.
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                        <a
                            href={links.membershipForm}
                            className="rounded-full bg-gold px-[26px] py-4 text-center text-[17px] font-bold text-ink hover:bg-white"
                        >
                            Become a member →
                        </a>
                        <a
                            href={links.slack}
                            className="rounded-full border-2 border-white px-6 py-3.5 text-center text-[17px] font-bold text-white hover:bg-white hover:text-ink"
                        >
                            Hop in the Slack
                        </a>
                    </div>
                </div>
                <div className="hidden min-w-0 flex-[1_1_420px] flex-wrap justify-center gap-[18px] py-3 md:flex">
                    <PhotoFrame
                        photo={first}
                        floatClass="float-a"
                        tapeClass="rotate-3 bg-gold/85"
                    />
                    <PhotoFrame
                        photo={second}
                        floatClass="float-b"
                        tapeClass="-rotate-[4deg] bg-brand-red/80"
                        className="mt-9"
                    />
                </div>
            </div>
            <Wave className="z-20" />
        </section>
    );
}
