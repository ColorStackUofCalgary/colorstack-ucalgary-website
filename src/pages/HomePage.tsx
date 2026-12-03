import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import About from "@/sections/About";
import Community from "@/sections/Community";
import Events from "@/sections/Events";
import Hero from "@/sections/Hero";
import Join from "@/sections/Join";
import Programs from "@/sections/Programs";
import Team from "@/sections/Team";

export default function HomePage() {
    return (
        <div className="overflow-x-clip bg-cream text-ink">
            <SiteHeader />
            <main>
                <Hero />
                <About />
                <Programs />
                <Community />
                <Events />
                <Team />
                <Join />
            </main>
            <SiteFooter />
        </div>
    );
}
