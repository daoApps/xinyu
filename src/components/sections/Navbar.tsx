import { Heart, Sparkles, MessageCircleHeart } from 'lucide-react'

const navItems = [
    { label: '每日话题', href: '#topics', icon: MessageCircleHeart },
    { label: '互动游戏', href: '#games', icon: Sparkles },
    { label: '分享活动', href: '#sharing', icon: Heart },
]

export function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-40 glass-warm">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <a href="#" className="flex items-center gap-2 group">
                        <span className="text-2xl">💝</span>
                        <span className="text-lg font-serif font-semibold text-gradient-warm">
                            心语
                        </span>
                    </a>
                    <div className="hidden sm:flex items-center gap-1">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-primary hover:bg-warm-light transition-all duration-300"
                            >
                                <item.icon className="w-4 h-4" />
                                {item.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    )
}
