export type HeroPhoto = {
    alt: string;
    src?: string;
    caption?: string;
};

export const heroPhotos: [HeroPhoto, HeroPhoto] = [
    { alt: "Members at a kickoff social" },
    { alt: "Members at a resume night" },
];
