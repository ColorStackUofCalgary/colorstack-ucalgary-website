import SectionHeading from "@/components/SectionHeading";
import { team, teamYear, type TeamMember } from "@/data/team";

type PhotoMember = TeamMember & { photo: string };

function MemberCard({ member }: { member: PhotoMember }) {
    return (
        <li className="flex flex-col gap-3.5">
            <img
                src={member.photo}
                alt={member.name ?? member.role}
                className="aspect-[4/5] w-full rounded-[10px] bg-clay object-cover"
            />
            <div className="flex flex-col gap-0.5">
                {member.name && (
                    <span className="text-lg font-bold">{member.name}</span>
                )}
                <span className="text-[15px] text-ink-soft">{member.role}</span>
            </div>
        </li>
    );
}

export default function Team() {
    const withPhotos = team.filter((member): member is PhotoMember =>
        Boolean(member.photo)
    );

    return (
        <section
            id="team"
            aria-labelledby="team-heading"
            className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 pb-[72px] md:px-7"
        >
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
                <SectionHeading id="team-heading">
                    The people running it
                </SectionHeading>
                <span className="font-mono text-sm text-ink-soft">
                    exec team · {teamYear}
                </span>
            </div>
            {withPhotos.length > 0 ? (
                <ul className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-x-6 gap-y-9">
                    {withPhotos.map((member, index) => (
                        <MemberCard
                            key={`${member.role}-${index}`}
                            member={member}
                        />
                    ))}
                </ul>
            ) : (
                <p className="font-display text-[clamp(30px,3.4vw,44px)] leading-[1.05] font-extrabold tracking-[-0.025em] text-ink-soft">
                    Pictures coming{" "}
                    <span className="text-brand-red">soon.</span>
                </p>
            )}
        </section>
    );
}
