import { useState, useMemo } from 'react'
import { Card, CardContent } from '@tao/ui'
import { lightTopics, warmTopics, deepTopics } from '@/lib/data'
import type { Topic } from '@/lib/data'
import { RefreshCw } from 'lucide-react'
import { notify } from '@/lib/hooks'

const layers = [
    { key: 'light', label: '🌤️ 轻松日常', topics: lightTopics, desc: '适合每天聊' },
    { key: 'warm', label: '🌻 温暖感受', topics: warmTopics, desc: '每周 2-3 次' },
    { key: 'deep', label: '🌙 深度连接', topics: deepTopics, desc: '每周 1 次' },
] as const

export function TopicSection() {
    const [activeLayer, setActiveLayer] = useState<string>('light')
    const [topicIdx, setTopicIdx] = useState(0)

    const currentLayer = layers.find((l) => l.key === activeLayer)!
    const currentTopic: Topic = currentLayer.topics[topicIdx % currentLayer.topics.length]

    const nextTopic = () => {
        setTopicIdx((prev) => (prev + 1) % currentLayer.topics.length)
    }

    const copyTopic = () => {
        navigator.clipboard.writeText(currentTopic.question).then(() => {
            notify('话题已复制到剪贴板，发给TA吧 💌')
        }).catch(() => {
            notify('已为你准备好话题 ✨')
        })
    }

    // Pick 3 extra topics to show as preview
    const previewTopics = useMemo(() => {
        const all = currentLayer.topics
        const extras: Topic[] = []
        for (let i = 1; i <= 3; i++) {
            extras.push(all[(topicIdx + i) % all.length])
        }
        return extras
    }, [currentLayer, topicIdx])

    return (
        <section id="topics" className="py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Section header */}
                <div className="text-center mb-12 animate-on-scroll">
                    <p className="text-sm font-medium tracking-widest text-primary/60 mb-3">DAILY TOPICS</p>
                    <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
                        每日话题
                    </h2>
                    <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
                        不用担心"不知道聊什么"。从轻松日常到深度连接，<br />每天一个话题，慢慢走进彼此的世界。
                    </p>
                </div>

                {/* Layer tabs */}
                <div className="flex justify-center gap-2 mb-10 animate-on-scroll">
                    {layers.map((layer) => (
                        <button
                            key={layer.key}
                            onClick={() => { setActiveLayer(layer.key); setTopicIdx(0) }}
                            className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${activeLayer === layer.key
                                    ? 'topic-tab-active'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-warm-light'
                                }`}
                        >
                            <span className="block">{layer.label}</span>
                            <span className="text-[10px] opacity-70 block mt-0.5">{layer.desc}</span>
                        </button>
                    ))}
                </div>

                {/* Main topic card */}
                <div className="animate-on-scroll">
                    <Card
                        className="relative overflow-hidden cursor-pointer group border-primary/10"
                        style={{ background: 'var(--gradient-sunrise)' }}
                        onClick={copyTopic}
                    >
                        <CardContent className="p-8 sm:p-12 text-center">
                            <span className="text-5xl mb-6 block animate-breathe">{currentTopic.emoji}</span>
                            <p className="text-xl sm:text-2xl font-serif text-foreground leading-relaxed mb-6">
                                {currentTopic.question}
                            </p>
                            <div className="flex items-center justify-center gap-3">
                                <span className="text-xs text-muted-foreground">点击复制话题</span>
                                <button
                                    onClick={(e) => { e.stopPropagation(); nextTopic() }}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-primary hover:bg-card/60 transition-all duration-300"
                                >
                                    <RefreshCw className="w-3.5 h-3.5" />
                                    换一个
                                </button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Preview topics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 animate-on-scroll">
                    {previewTopics.map((t, i) => (
                        <Card
                            key={`${activeLayer}-${i}`}
                            className="cursor-pointer hover:border-primary/20 border-transparent transition-all duration-300"
                            onClick={() => {
                                setTopicIdx((topicIdx + i + 1) % currentLayer.topics.length)
                            }}
                        >
                            <CardContent className="p-4 flex items-center gap-3">
                                <span className="text-2xl flex-shrink-0">{t.emoji}</span>
                                <p className="text-sm text-muted-foreground leading-snug line-clamp-2">{t.question}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
