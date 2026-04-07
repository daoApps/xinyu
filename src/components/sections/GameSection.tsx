import { useState, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, Button } from '@tao/ui'
import { ifQuestions, threeWordSets, lyricSnippets } from '@/lib/data'
import { Dices, BookOpen, Music, RefreshCw, Copy, Eye, EyeOff } from 'lucide-react'
import { notify } from '@/lib/hooks'

export function GameSection() {
    return (
        <section id="games" className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: 'var(--gradient-card)' }}>
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-14 animate-on-scroll">
                    <p className="text-sm font-medium tracking-widest text-lavender/80 mb-3">INTERACTIVE GAMES</p>
                    <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
                        互动游戏
                    </h2>
                    <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
                        好的对话不一定从"在干嘛"开始。<br />试试这些有趣的游戏，让交流自然又深入。
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <IfYouCouldGame />
                    <ThreeWordStoryGame />
                    <LyricMoodGame />
                </div>
            </div>
        </section>
    )
}

function IfYouCouldGame() {
    const [idx, setIdx] = useState(0)
    const q = ifQuestions[idx]

    const next = useCallback(() => {
        setIdx((p) => (p + 1) % ifQuestions.length)
    }, [])

    const copy = useCallback(() => {
        const text = `${q.scenario}，${q.context}`
        navigator.clipboard.writeText(text).then(() => notify('已复制！发给TA一起玩 🎲')).catch(() => notify('准备好了 ✨'))
    }, [q])

    return (
        <Card className="overflow-hidden border-primary/10 animate-on-scroll">
            <CardHeader className="pb-3">
                <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-warm)' }}>
                        <Dices className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-lg">如果你会…</CardTitle>
                </div>
                <CardDescription>想象力是最好的破冰方式</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="p-4 rounded-xl bg-warm-light min-h-[140px] flex flex-col justify-center">
                    <p className="text-sm font-medium text-foreground leading-relaxed mb-2">{q.scenario}——</p>
                    <p className="text-primary font-medium">{q.context}</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="soft" size="sm" className="flex-1" onClick={next}>
                        <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> 换一题
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1" onClick={copy}>
                        <Copy className="w-3.5 h-3.5 mr-1.5" /> 复制
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}

function ThreeWordStoryGame() {
    const [idx, setIdx] = useState(0)
    const words = threeWordSets[idx]

    const next = useCallback(() => {
        setIdx((p) => (p + 1) % threeWordSets.length)
    }, [])

    const copy = useCallback(() => {
        const text = `三词故事挑战：用「${words.join('」「')}」这三个词编一个小故事吧！`
        navigator.clipboard.writeText(text).then(() => notify('已复制！看看谁的故事更精彩 ✍️')).catch(() => notify('准备好了 ✨'))
    }, [words])

    return (
        <Card className="overflow-hidden border-lavender/10 animate-on-scroll">
            <CardHeader className="pb-3">
                <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-lavender)' }}>
                        <BookOpen className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-lg">三词故事</CardTitle>
                </div>
                <CardDescription>三个词，一个故事，无限想象</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="p-4 rounded-xl bg-lavender-light min-h-[140px] flex flex-col items-center justify-center">
                    <p className="text-xs text-muted-foreground mb-3">用这三个词编一个小故事：</p>
                    <div className="flex gap-3">
                        {words.map((w, i) => (
                            <span
                                key={`${idx}-${i}`}
                                className="px-4 py-2 rounded-lg bg-card text-foreground font-medium text-base shadow-sm border border-lavender/10"
                            >
                                {w}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="soft" size="sm" className="flex-1" onClick={next}>
                        <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> 换一组
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1" onClick={copy}>
                        <Copy className="w-3.5 h-3.5 mr-1.5" /> 复制
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}

function LyricMoodGame() {
    const [idx, setIdx] = useState(0)
    const [showAnswer, setShowAnswer] = useState(false)
    const snippet = lyricSnippets[idx]

    const next = useCallback(() => {
        setIdx((p) => (p + 1) % lyricSnippets.length)
        setShowAnswer(false)
    }, [])

    const copy = useCallback(() => {
        const text = `歌词猜心情：「${snippet.lyric}」—— 猜猜我此刻是什么心情？`
        navigator.clipboard.writeText(text).then(() => notify('已复制！看TA能不能猜中 🎵')).catch(() => notify('准备好了 ✨'))
    }, [snippet])

    return (
        <Card className="overflow-hidden border-primary/10 animate-on-scroll">
            <CardHeader className="pb-3">
                <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-primary/10">
                        <Music className="w-4 h-4 text-primary" />
                    </div>
                    <CardTitle className="text-lg">歌词猜心情</CardTitle>
                </div>
                <CardDescription>发一段歌词，让TA猜你的心情</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="p-4 rounded-xl bg-warm-light min-h-[140px] flex flex-col justify-center">
                    <p className="text-base text-foreground leading-relaxed italic mb-3 text-center font-serif">
                        「{snippet.lyric}」
                    </p>
                    {showAnswer ? (
                        <div className="text-center space-y-1">
                            <p className="text-sm text-primary font-medium">心情：{snippet.mood}</p>
                            <p className="text-xs text-muted-foreground">{snippet.song}</p>
                        </div>
                    ) : (
                        <p className="text-center text-xs text-muted-foreground">猜猜这是什么心情？</p>
                    )}
                </div>
                <div className="flex gap-2">
                    <Button variant="soft" size="sm" className="flex-1" onClick={next}>
                        <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> 换一首
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => setShowAnswer(!showAnswer)}
                    >
                        {showAnswer ? <EyeOff className="w-3.5 h-3.5 mr-1.5" /> : <Eye className="w-3.5 h-3.5 mr-1.5" />}
                        {showAnswer ? '隐藏' : '揭晓'}
                    </Button>
                    <Button variant="outline" size="sm" onClick={copy}>
                        <Copy className="w-3.5 h-3.5" />
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
