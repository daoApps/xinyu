import { useState } from 'react'
import { Card, CardContent, Button } from '@tao/ui'
import { sharingActivities } from '@/lib/data'
import { ChevronRight, X } from 'lucide-react'
import { notify } from '@/lib/hooks'

export function SharingSection() {
    const [expandedIdx, setExpandedIdx] = useState<number | null>(null)

    return (
        <section id="sharing" className="py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-14 animate-on-scroll">
                    <p className="text-sm font-medium tracking-widest text-primary/60 mb-3">MEANINGFUL SHARING</p>
                    <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
                        分享活动
                    </h2>
                    <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
                        深入了解一个人，不是问TA喜欢什么颜色，<br />而是听TA讲一个属于自己的故事。
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 animate-on-scroll">
                    {/* Left column: illustration */}
                    <div className="relative rounded-2xl overflow-hidden aspect-square sm:aspect-auto sm:row-span-2">
                        <img
                            src="/images/sharing-illustration.png"
                            alt="温暖的分享时刻"
                            className="w-full h-full object-cover"
                            loading="lazy"
                        />
                        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 50%, hsl(36 50% 98% / 0.8) 100%)' }} />
                        <div className="absolute bottom-6 left-6 right-6">
                            <p className="text-foreground font-serif text-lg font-medium mb-1">分享真实的自己</p>
                            <p className="text-sm text-muted-foreground">每一段故事都是一扇通往内心的门</p>
                        </div>
                    </div>

                    {/* Right column: activity cards */}
                    {sharingActivities.map((activity, idx) => (
                        <Card
                            key={idx}
                            className={`cursor-pointer group transition-all duration-300 ${expandedIdx === idx ? 'border-primary/20 shadow-warm' : 'hover:border-primary/10'
                                }`}
                            onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
                        >
                            <CardContent className="p-5">
                                <div className="flex items-start gap-3">
                                    <span className="text-2xl flex-shrink-0 mt-0.5">{activity.icon}</span>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-1">
                                            <h3 className="font-medium text-foreground">{activity.title}</h3>
                                            <ChevronRight
                                                className={`w-4 h-4 text-muted-foreground transition-transform duration-300 flex-shrink-0 ${expandedIdx === idx ? 'rotate-90' : 'group-hover:translate-x-0.5'
                                                    }`}
                                            />
                                        </div>
                                        <p className="text-sm text-muted-foreground leading-relaxed">{activity.description}</p>

                                        {expandedIdx === idx && (
                                            <div className="mt-3 pt-3 border-t border-border/60 animate-fade-in">
                                                <p className="text-sm text-foreground/80 leading-relaxed mb-3">
                                                    💡 {activity.prompt}
                                                </p>
                                                <Button
                                                    variant="soft"
                                                    size="sm"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        navigator.clipboard.writeText(`${activity.title}：${activity.description}\n\n${activity.prompt}`)
                                                            .then(() => notify('活动已复制，邀请TA一起参与吧 💛'))
                                                            .catch(() => notify('准备好了 ✨'))
                                                    }}
                                                >
                                                    复制活动发给TA
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Modal overlay */}
            {expandedIdx !== null && (
                <div className="fixed inset-0 z-30 bg-foreground/5 sm:hidden" onClick={() => setExpandedIdx(null)}>
                    <button className="absolute top-4 right-4 p-2 rounded-full bg-card shadow-warm">
                        <X className="w-5 h-5 text-muted-foreground" />
                    </button>
                </div>
            )}
        </section>
    )
}
