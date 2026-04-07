import { useState } from 'react'
import { Card, CardContent } from '@tao/ui'
import { responseGuides } from '@/lib/data'
import { ArrowRight } from 'lucide-react'

export function ResponseGuideSection() {
    const [activeIdx, setActiveIdx] = useState(0)
    const guide = responseGuides[activeIdx]

    return (
        <section id="responses" className="py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-14 animate-on-scroll">
                    <p className="text-sm font-medium tracking-widest text-primary/60 mb-3">BEYOND EMOJIS</p>
                    <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
                        更有温度的回应
                    </h2>
                    <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
                        不再只是一个表情符号。<br />学会用文字真正地回应一个人的心情。
                    </p>
                </div>

                {/* Guide tabs */}
                <div className="flex flex-wrap justify-center gap-2 mb-8 animate-on-scroll">
                    {responseGuides.map((g, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveIdx(i)}
                            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm transition-all duration-300 ${activeIdx === i
                                    ? 'bg-primary text-primary-foreground shadow-warm'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-warm-light'
                                }`}
                        >
                            <span>{g.icon}</span>
                            <span>{g.title}</span>
                        </button>
                    ))}
                </div>

                {/* Active guide display */}
                <div className="animate-on-scroll">
                    <Card className="overflow-hidden border-primary/10">
                        <CardContent className="p-0">
                            {/* Description */}
                            <div className="px-6 pt-6 pb-4">
                                <h3 className="text-lg font-serif font-semibold text-foreground mb-1">
                                    {guide.icon} {guide.title}
                                </h3>
                                <p className="text-sm text-muted-foreground">{guide.description}</p>
                            </div>

                            {/* Comparison */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
                                {/* Bad example */}
                                <div className="p-6 border-t border-r-0 sm:border-r border-border/60">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="w-2 h-2 rounded-full bg-muted-foreground/30" />
                                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{guide.bad.label}</span>
                                    </div>
                                    <div className="p-4 rounded-xl bg-muted/50">
                                        <p className="text-sm text-muted-foreground leading-relaxed italic">
                                            "{guide.bad.text}"
                                        </p>
                                    </div>
                                </div>

                                {/* Good example */}
                                <div className="p-6 border-t border-border/60" style={{ background: 'hsl(var(--warm-light) / 0.5)' }}>
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="w-2 h-2 rounded-full bg-primary" />
                                        <span className="text-xs font-medium text-primary uppercase tracking-wider">{guide.good.label}</span>
                                    </div>
                                    <div className="p-4 rounded-xl bg-card border border-primary/10 shadow-warm">
                                        <p className="text-sm text-foreground leading-relaxed">
                                            "{guide.good.text}"
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Tip */}
                            <div className="px-6 py-4 bg-warm-light/50 border-t border-border/40">
                                <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                                    <ArrowRight className="w-3 h-3 text-primary" />
                                    试试看，下次回复时用这种方式。你会发现对话的深度完全不同。
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    )
}
