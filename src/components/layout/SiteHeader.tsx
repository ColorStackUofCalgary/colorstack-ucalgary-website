import { useState } from "react";
import { Link } from "react-router";
import Logo from "@/components/Logo";
import { links } from "@/data/links";

const navItems = [
    { label: "About", href: "#about" },
    { label: "Programs", href: "#programs" },
    { label: "Events", href: "#events" },
    { label: "Team", href: "#team" },
];

function MenuIcon({ open }: { open: boolean }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
            <path
                d={open ? "M6 6L18 18M18 6L6 18" : "M4 7H20M4 12H20M4 17H20"}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
            />
        </svg>
    );
}

export default function SiteHeader() {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);

    return (
        <header className="relative z-30 bg-ink text-white">
            <nav
                aria-label="Main"
                className="mx-auto flex max-w-[1240px] items-center justify-between gap-x-8 px-5 py-3.5 md:px-7 md:py-[18px]"
            >
                <Link to="/" className="py-1 text-white" onClick={close}>
                    <Logo />
                </Link>
                <div className="hidden items-center gap-x-[26px] text-[15px] font-medium md:flex">
                    {navItems.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="py-3 text-white hover:text-gold"
                        >
                            {item.label}
                        </a>
                    ))}
                    <a
                        href={links.membershipForm}
                        className="rounded-full bg-gold px-5 py-[11px] font-bold text-ink hover:bg-white"
                    >
                        Join the chapter
                    </a>
                </div>
                <button
                    type="button"
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    aria-label={open ? "Close menu" : "Open menu"}
                    onClick={() => setOpen((value) => !value)}
                    className="-mr-2 grid size-11 place-items-center rounded-full text-white hover:text-gold md:hidden"
                >
                    <MenuIcon open={open} />
                </button>
            </nav>
            <div
                id="mobile-menu"
                hidden={!open}
                className="absolute inset-x-0 top-full border-t border-night-line bg-ink px-5 pt-2 pb-6 shadow-[0_18px_30px_-12px_rgb(0_0_0/0.5)] md:hidden"
            >
                <ul className="flex flex-col">
                    {navItems.map((item) => (
                        <li
                            key={item.href}
                            className="border-b border-night-line"
                        >
                            <a
                                href={item.href}
                                onClick={close}
                                className="flex items-center justify-between py-4 font-display text-2xl font-bold tracking-[-0.02em] text-white hover:text-gold"
                            >
                                {item.label}
                                <span aria-hidden="true" className="text-gold">
                                    →
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
                <a
                    href={links.membershipForm}
                    onClick={close}
                    className="mt-6 flex justify-center rounded-full bg-gold px-5 py-4 text-[17px] font-bold text-ink hover:bg-white"
                >
                    Join the chapter
                </a>
            </div>
        </header>
    );
}
