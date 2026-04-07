import { Heart } from 'lucide-react'

export function Footer() {
    return (
        <footer className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
                {/* Divider */}
                <div className="section-divider mb-12" />

                {/* Quote */}
                <div className="animate-on-scroll">
                    <span className="text-4xl mb-6 block">💝</span>
                    <blockquote className="text-xl sm:text-2xl font-serif text-foreground/80 leading-relaxed mb-6">
                        所有的技巧都只是起点。<br />
                        真正让交流变得有意义的，是你愿意在屏幕的这一头，<br />
                        <span className="text-gradient-warm font-semibold">用心去感受屏幕那一头那个真实的人。</span>
                    </blockquote>
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-md mx-auto">
                        不需要每句话都深刻，但每句话都真诚——这就够了。
                    </p>
                </div>

                {/* Sustainable tips */}
                <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 animate-on-scroll">
                    {[
                        { emoji: '🌿', tip: '没心情时可以说"今天想安静"' },
                        { emoji: '💛', tip: '允许不对称，不计较谁发得多' },
                        { emoji: '🔮', tip: '保持好奇，相信对方还有未知的故事' },
                        { emoji: '🤫', tip: '有时在线不说话，也是一种陪伴' },
                    ].map((item, i) => (
                        <div key={i} className="p-4 rounded-xl bg-card border border-border/40 text-center">
                            <span className="text-2xl block mb-2">{item.emoji}</span>
                            <p className="text-xs text-muted-foreground leading-relaxed">{item.tip}</p>
                        </div>
                    ))}
                </div>

                {/* Bottom */}
                <div className="mt-16 pt-6 border-t border-border/30">
                    <p className="text-xs text-muted-foreground/50 flex items-center justify-center gap-1">
                        用 <Heart className="w-3 h-3 text-primary/50" /> 制作 · 心语
                    </p>
                </div>
            </div>
        </footer>
    )
}
