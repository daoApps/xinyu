import { useState, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, Button } from '@tao/ui'
import { encouragements, capsulePrompts } from '@/lib/data'
import { Sparkles, Send, Clock, Heart, Gift } from 'lucide-react'
import { notify } from '@/lib/hooks'

export function SurpriseSection() {
    return (
        <section id="surprises" className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: 'var(--gradient-card)' }}>
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-14 animate-on-scroll">
                    <p className="text-sm font-medium tracking-widest text-primary/60 mb-3">WARM SURPRISES</p>
                    <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
                        惊喜互动
                    </h2>
                    <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
                        最好的惊喜不是多贵的礼物，<br />而是让对方知道——你一直在想着TA。
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <EncouragementGenerator />
                    <TimeCapsule />
                    <SurpriseIdeas />
                </div>
            </div>
        </section>
    )
}

function EncouragementGenerator() {
    const [message, setMessage] = useState('')
    const [isAnimating, setIsAnimating] = useState(false)

    const generate = useCallback(() => {
        setIsAnimating(true)
        const idx = Math.floor(Math.random() * encouragements.length)
        setTimeout(() => {
            setMessage(encouragements[idx])
            setIsAnimating(false)
        }, 300)
    }, [])

    const send = useCallback(() => {
        if (!message) return
        navigator.clipboard.writeText(message)
            .then(() => notify('已复制！发给需要鼓励的TA 💕'))
            .catch(() => notify('准备好了 ✨'))
    }, [message])

    return (
        <Card className="border-primary/10 animate-on-scroll">
            <CardHeader className="pb-3">
                <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-warm)' }}>
                        <Heart className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-lg">随机鼓励</CardTitle>
                </div>
                <CardDescription>生成一条温暖的鼓励发给TA</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="p-4 rounded-xl bg-warm-light min-h-[100px] flex items-center justify-center">
                    {message ? (
                        <p className={`text-sm text-foreground leading-relaxed text-center font-medium transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
                            {message}
                        </p>
                    ) : (
                        <p className="text-sm text-muted-foreground/50 text-center">
                            点击下方按钮，<br />生成一条温暖的鼓励 ✨
                        </p>
                    )}
                </div>
                <div className="flex gap-2">
                    <Button variant="soft" size="sm" className="flex-1" onClick={generate}>
                        <Sparkles className="w-3.5 h-3.5 mr-1.5" /> 生成
                    </Button>
                    {message && (
                        <Button variant="outline" size="sm" className="flex-1" onClick={send}>
                            <Send className="w-3.5 h-3.5 mr-1.5" /> 发给TA
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}

function TimeCapsule() {
    const [text, setText] = useState('')
    const [prompt, setPrompt] = useState(capsulePrompts[0])
    const [saved, setSaved] = useState(false)

    const newPrompt = useCallback(() => {
        const idx = Math.floor(Math.random() * capsulePrompts.length)
        setPrompt(capsulePrompts[idx])
        setText('')
        setSaved(false)
    }, [])

    const save = useCallback(() => {
        if (!text.trim()) return
        // Save to localStorage as a simple persistence
        const capsules = JSON.parse(localStorage.getItem('xinyu-capsules') || '[]')
        capsules.push({ prompt, text, date: new Date().toISOString() })
        localStorage.setItem('xinyu-capsules', JSON.stringify(capsules))
        setSaved(true)
        notify('时间胶囊已保存 🕰️ 未来的你会感谢现在的你')
    }, [text, prompt])

    return (
        <Card className="border-lavender/10 animate-on-scroll">
            <CardHeader className="pb-3">
                <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-lavender)' }}>
                        <Clock className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-lg">时间胶囊</CardTitle>
                </div>
                <CardDescription>写给未来的自己或TA</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="p-4 rounded-xl bg-lavender-light">
                    <p className="text-xs text-muted-foreground mb-2">💡 {prompt}</p>
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="写下你想说的话..."
                        className="w-full h-20 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/40 resize-none outline-none leading-relaxed"
                    />
                </div>
                <div className="flex gap-2">
                    <Button variant="soft" size="sm" className="flex-1" onClick={newPrompt}>
                        <Sparkles className="w-3.5 h-3.5 mr-1.5" /> 换个主题
                    </Button>
                    <Button
                        variant={saved ? 'ghost' : 'outline'}
                        size="sm"
                        className="flex-1"
                        onClick={save}
                        disabled={saved || !text.trim()}
                    >
                        {saved ? '✅ 已保存' : '💌 封存'}
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}

function SurpriseIdeas() {
    const ideas = [
        { icon: '☕', text: '帮TA点一杯TA提过想喝的饮品' },
        { icon: '🎧', text: '找一首TA可能没听过的冷门好歌' },
        { icon: '📝', text: '写一张"五个我喜欢你的理由"小纸条' },
        { icon: '🌅', text: '在看到好看的晚霞时截图第一时间发给TA' },
        { icon: '🎁', text: '在普通的日子送一份小礼物，不需要理由' },
        { icon: '🗓️', text: '记住你们的"微纪念日"并偶尔提起' },
    ]

    return (
        <Card className="border-primary/10 animate-on-scroll sm:col-span-2 lg:col-span-1">
            <CardHeader className="pb-3">
                <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-primary/10">
                        <Gift className="w-4 h-4 text-primary" />
                    </div>
                    <CardTitle className="text-lg">惊喜灵感</CardTitle>
                </div>
                <CardDescription>小而美的惊喜想法清单</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="relative overflow-hidden rounded-xl">
                    <img
                        src="/images/surprise-illustration.png"
                        alt="惊喜灵感"
                        className="w-full h-32 object-cover rounded-xl mb-4"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 rounded-xl" style={{ background: 'linear-gradient(180deg, transparent 30%, hsl(36 50% 98% / 0.9) 100%)' }} />
                </div>
                <ul className="space-y-2.5 mt-1">
                    {ideas.map((idea, i) => (
                        <li
                            key={i}
                            className="flex items-start gap-2.5 text-sm group cursor-pointer"
                            onClick={() => {
                                navigator.clipboard.writeText(idea.text)
                                    .then(() => notify('灵感已复制 💡'))
                                    .catch(() => notify('准备好了 ✨'))
                            }}
                        >
                            <span className="text-base flex-shrink-0">{idea.icon}</span>
                            <span className="text-muted-foreground group-hover:text-foreground transition-colors leading-relaxed">
                                {idea.text}
                            </span>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    )
}
