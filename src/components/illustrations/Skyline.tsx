const skyline =
    "M0 196H1440M300 196V150H330V196M345 196V128H380V196M395 196V160H440V196M455 196V138H500V196M520 196V120H560V196M570 196V100H600V90H620V196M630 196V140H670V196M698 196L702 76M714 196L710 76M688 76H724L718 62H694ZM706 62V30M740 196V110H780V196M800 196V64Q836 44 868 70V196M880 196V96H920V196M890 112H910M890 130H910M890 148H910M935 196V130H970V196M982 136Q1050 160 1118 136M982 136Q1050 190 1118 136M982 136L990 196M1118 136L1110 196M1016 152L1020 162M1050 157V170M1084 152L1080 162M1004 170V196M1096 170V196M1130 196V120H1160V105H1180V196M1200 196V150H1240V196";

type SkylineProps = {
    className?: string;
    compact?: boolean;
};

export default function Skyline({ className, compact }: SkylineProps) {
    return (
        <svg
            viewBox={compact ? "556 0 690 200" : "0 0 1440 200"}
            preserveAspectRatio={compact ? "xMidYMax meet" : "xMidYMax slice"}
            aria-hidden="true"
            className={className}
        >
            <path
                d={skyline}
                fill="none"
                stroke="#CC0000"
                strokeOpacity="0.45"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                strokeLinejoin="round"
                strokeLinecap="round"
            />
        </svg>
    );
}
