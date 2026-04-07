import { ArrowDown } from 'lucide-react'
import { Button } from '@tao/ui'

export function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
            {/* Background image with overlay */}
            <div className="absolute inset-0">
                <img
                    src="/images/hero-bg.png"
                    alt="温暖的黄昏画面"
                    className="w-full h-full object-cover"
                    loading="eager"
                />
                <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(180deg, hsl(36 50% 98% / 0.3) 0%, hsl(36 50% 98% / 0.6) 40%, hsl(36 50% 98% / 0.92) 80%, hsl(36 50% 98%) 100%)' }}
                />
            </div>

            {/* Floating decorative elements */}
            <div className="absolute top-32 left-[10%] w-3 h-3 rounded-full bg-primary/20 animate-float" />
            <div className="absolute top-48 right-[15%] w-2 h-2 rounded-full bg-lavender/30 animate-float animation-delay-200" />
            <div className="absolute bottom-40 left-[20%] w-4 h-4 rounded-full bg-warm/15 animate-float animation-delay-400" />
            <div className="absolute top-60 left-[60%] w-2.5 h-2.5 rounded-full bg-primary/15 animate-float animation-delay-600" />

            {/* Content */}
            <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
                <div className="animate-fade-in-up">
                    <p className="text-sm font-medium tracking-widest text-primary/70 uppercase mb-4">
                        Beyond Surface-Level Chat
                    </p>
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight">
                        <span className="text-gradient-warm">心语</span>
                    </h1>
                    <p className="text-xl sm:text-2xl font-serif text-foreground/80 mb-4">
                        让每一次交流都充满温度
                    </p>
                    <p className="text-base text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed">
                        不需要每句话都深刻，但每句话都真诚。<br />
                        这里有温暖的话题、有趣的游戏、有意义的分享——<br />
                        帮你和在乎的人，建立真正的情感连接。
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Button
                            variant="warm"
                            size="lg"
                            className="btn-glow min-w-[180px]"
                            onClick={() => document.getElementById('topics')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            开始探索
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="min-w-[180px]"
                            onClick={() => document.getElementById('games')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            互动游戏
                        </Button>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-breathe">
                    <a href="#topics" className="flex flex-col items-center gap-2 text-muted-foreground/50 hover:text-primary transition-colors">
                        <span className="text-xs">向下探索</span>
                        <ArrowDown className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </section>
    )
}
