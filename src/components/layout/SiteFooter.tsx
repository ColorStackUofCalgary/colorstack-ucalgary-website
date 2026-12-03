import Logo from "@/components/Logo";
import { links } from "@/data/links";

const footerGroups = [
    {
        title: "Hang out",
        items: [
            { label: "Slack", href: links.slack },
            { label: "Instagram", href: links.instagram },
        ],
    },
    {
        title: "Get involved",
        items: [
            { label: "Membership form", href: links.membershipForm },
            { label: "colorstack.org ↗", href: links.colorstackNational },
        ],
    },
];

export default function SiteFooter() {
    return (
        <footer className="bg-ink text-white">
            <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 pt-14 pb-9 md:px-7 md:pt-16">
                <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
                    <div className="flex flex-col gap-4">
                        <Logo size="lg" />
                        <p className="max-w-[300px] text-[15px] leading-relaxed text-stone">
                            Black and Latinx students in computing at the
                            University of Calgary.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:gap-x-16">
                        {footerGroups.map((group) => (
                            <div
                                key={group.title}
                                className="flex flex-col gap-1"
                            >
                                <h2 className="mb-2 font-mono text-xs tracking-[0.08em] text-gold uppercase">
                                    {group.title}
                                </h2>
                                {group.items.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        className="py-2 text-[15px] font-medium text-white hover:text-gold"
                                    >
                                        {item.label}
                                    </a>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col gap-2 border-t border-night-line pt-[22px] font-mono text-xs text-stone sm:flex-row sm:flex-wrap sm:justify-between sm:gap-3">
                    <span>
                        © {new Date().getFullYear()} ColorStack UCalgary · a
                        chapter of ColorStack
                    </span>
                    <span>made by members, in Calgary</span>
                </div>
            </div>
        </footer>
    );
}
