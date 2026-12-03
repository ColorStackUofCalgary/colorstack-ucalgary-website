export type ProgramIllustration = "resume" | "mentors" | "industry" | "network";

export type Program = {
    title: string;
    frequency: string;
    description: string;
    illustration: ProgramIllustration;
};

export const programs: Program[] = [
    {
        title: "Resume glow-ups",
        frequency: "Every term",
        description:
            "Bring your resume, LinkedIn or GitHub. Leave with real edits from people who just went through recruiting.",
        illustration: "resume",
    },
    {
        title: "Upper-year mentors",
        frequency: "Year-round",
        description:
            "Course picks, co-op, interview prep, imposter syndrome. Ask the stuff you'd never ask in lecture.",
        illustration: "mentors",
    },
    {
        title: "Rooms with industry",
        frequency: "Monthly",
        description:
            "Panels, workshops and socials with engineers and recruiters. Smaller than a career fair, way less awkward.",
        illustration: "industry",
    },
    {
        title: "The national network",
        frequency: "Included",
        description:
            "Membership also gets you into the national ColorStack community, its job board and the annual conference.",
        illustration: "network",
    },
];
