import { useScrollAnimation } from '@/lib/hooks'
import { ToastContainer } from '@/components/ui/toast'
import { Navbar } from '@/components/sections/Navbar'
import { HeroSection } from '@/components/sections/HeroSection'
import { TopicSection } from '@/components/sections/TopicSection'
import { GameSection } from '@/components/sections/GameSection'
import { SharingSection } from '@/components/sections/SharingSection'
import { SurpriseSection } from '@/components/sections/SurpriseSection'
import { ResponseGuideSection } from '@/components/sections/ResponseGuideSection'
import { Footer } from '@/components/sections/Footer'

function App() {
    useScrollAnimation()

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />
            <main>
                <HeroSection />
                <div className="section-divider" />
                <TopicSection />
                <GameSection />
                <div className="section-divider" />
                <SharingSection />
                <SurpriseSection />
                <div className="section-divider" />
                <ResponseGuideSection />
            </main>
            <Footer />
            <ToastContainer />
        </div>
    )
}

export default App
