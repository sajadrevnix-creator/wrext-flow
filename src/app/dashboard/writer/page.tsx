"use client"

import { useState, useEffect, Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Badge } from "@/components/ui/badge"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
    Save,
    Send,
    MoreVertical,
    Plus,
    GripVertical,
    CheckCircle2,
    AlertCircle,
    Lightbulb,
    Quote,
    User,
    Sparkles,
    Activity,
    Search,
    TrendingUp,
    Target,
    Zap,
    ListTree,
    PenTool,
    ShieldCheck,
    FileDown,
    FileText,
    Copy,
    FileJson,
    RefreshCw,
    Edit2,
    BookOpen,
    ArrowRight
} from "lucide-react"

function WriterContent() {
    const searchParams = useSearchParams()
    const keyword = searchParams.get("keyword")
    const topic = searchParams.get("topic")
    const format = searchParams.get("format")

    const [isGenerating, setIsGenerating] = useState(true)
    const [generationStep, setGenerationStep] = useState(0)
    const [showTopicSelection, setShowTopicSelection] = useState(false)
    const [selectedTopic, setSelectedTopic] = useState<string | null>(null)
    const [customTopic, setCustomTopic] = useState("")

    const initialTopics = [
        "10 SEO Trends You Can't Ignore in 2024",
        "How to Build High-Quality Backlinks Naturally",
        "The Ultimate Guide to On-Page Optimization",
        "Voice Search Optimization: Are You Ready?"
    ]
    const [suggestedTopics, setSuggestedTopics] = useState(initialTopics)

    const steps = [
        { label: "Analyzing complexity", icon: Search },
        { label: "Researching topic trends", icon: TrendingUp },
        { label: "Structuring content outline", icon: ListTree },
        { label: "Drafting sections", icon: PenTool },
        { label: "Optimizing EEAT signals", icon: ShieldCheck },
        { label: "Final polish", icon: Sparkles }
    ]

    const handleRegenerateTopics = () => {
        const newTopics = [
            "AI Content vs Human Writing: The Great Debate",
            "Local SEO Strategies for Small Businesses",
            "Understanding Google's Helpful Content Update",
            "Mobile-First Indexing: Best Practices"
        ]
        setSuggestedTopics(newTopics)
    }

    const handleTopicSelect = (topic: string) => {
        setSelectedTopic(topic)
        setShowTopicSelection(false)
        // Resume generation from next step
        setGenerationStep(2)
    }

    useEffect(() => {
        if (isGenerating && (keyword || topic) && !showTopicSelection) {
            const interval = setInterval(() => {
                setGenerationStep((prev) => {
                    // Pause at step 2 for topic selection if no topic selected yet
                    if (prev === 1 && !selectedTopic && !topic) {
                        setShowTopicSelection(true)
                        return prev
                    }

                    if (prev >= steps.length - 1) {
                        clearInterval(interval)
                        setIsGenerating(false)
                        return prev
                    }
                    return prev + 1
                })
            }, 1000)

            return () => clearInterval(interval)
        }
    }, [isGenerating, keyword, topic, showTopicSelection, selectedTopic]) // eslint-disable-line react-hooks/exhaustive-deps

    const displayTitle = selectedTopic || topic || "10 Best Practices for SEO in 2024"

    if (!keyword && !topic) {
        return (
            <div className="flex flex-1 flex-col h-screen">
                <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-background">
                    <SidebarTrigger className="-ml-1" />
                    <h1 className="text-lg font-serif font-bold">Wrext Writer Now</h1>
                </header>
                <main className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-8 bg-muted/5">
                    <div className="relative">
                        <div className="h-24 w-24 rounded-2xl bg-primary/10 flex items-center justify-center animate-pulse">
                            <Sparkles className="h-12 w-12 text-primary" />
                        </div>
                        <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground shadow-lg">
                            <Zap className="h-4 w-4" />
                        </div>
                    </div>

                    <div className="max-w-md space-y-4">
                        <h2 className="text-3xl font-serif font-bold tracking-tight">Ready to build authority?</h2>
                        <p className="text-muted-foreground text-lg">
                            Every great article starts with research. Let's find a high-impact topic for you to write about.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link href="/dashboard/keywords">
                            <Button size="lg" className="h-14 px-8 text-lg font-medium shadow-xl hover:shadow-2xl transition-all">
                                <TrendingUp className="mr-2 h-5 w-5" />
                                Start with Keyword Research
                            </Button>
                        </Link>

                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="secondary" size="lg" className="h-14 px-8 text-lg">
                                    <BookOpen className="mr-2 h-5 w-5" />
                                    Pick from Library
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                    <DialogTitle className="font-serif text-2xl">Saved Keywords</DialogTitle>
                                    <DialogDescription>
                                        Select a keyword you've previously researched to start writing immediately.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
                                    {[
                                        { id: 1, keyword: "keto diet for beginners", difficulty: 45, volume: "12K", intent: "Informational" },
                                        { id: 2, keyword: "seo best practices 2024", difficulty: 68, volume: "8.5K", intent: "Commercial" },
                                        { id: 3, keyword: "ai content generation", difficulty: 72, volume: "15K", intent: "Informational" },
                                    ].map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center justify-between p-4 rounded-xl border hover:border-primary/50 hover:bg-muted/50 cursor-pointer transition-all group"
                                            onClick={() => window.location.href = `/dashboard/writer?keyword=${encodeURIComponent(item.keyword)}`}
                                        >
                                            <div>
                                                <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{item.keyword}</h3>
                                                <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                                                    <Badge variant="outline" className="text-[10px] uppercase">{item.intent}</Badge>
                                                    <span>Vol: {item.volume}</span>
                                                    <span>Diff: {item.difficulty}/100</span>
                                                </div>
                                            </div>
                                            <Button size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                                Use <ArrowRight className="ml-1 h-4 w-4" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </DialogContent>
                        </Dialog>

                        <Button variant="outline" size="lg" className="h-14 px-8 text-lg" onClick={() => window.location.href = "/dashboard/writer?topic=Untitled+Draft"}>
                            Skip to Blank Draft
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl pt-12">
                        <div className="p-4 rounded-xl bg-background border shadow-sm space-y-2">
                            <div className="h-8 w-8 rounded-lg bg-green-100 text-green-700 flex items-center justify-center">
                                <Search className="h-4 w-4" />
                            </div>
                            <h3 className="font-semibold text-sm">Smart Research</h3>
                            <p className="text-xs text-muted-foreground">Find keywords with high trust potential</p>
                        </div>
                        <div className="p-4 rounded-xl bg-background border shadow-sm space-y-2">
                            <div className="h-8 w-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                                <Lightbulb className="h-4 w-4" />
                            </div>
                            <h3 className="font-semibold text-sm">Topic Strategy</h3>
                            <p className="text-xs text-muted-foreground">Convert keywords into winning headlines</p>
                        </div>
                        <div className="p-4 rounded-xl bg-background border shadow-sm space-y-2">
                            <div className="h-8 w-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center">
                                <Activity className="h-4 w-4" />
                            </div>
                            <h3 className="font-semibold text-sm">EEAT Scoring</h3>
                            <p className="text-xs text-muted-foreground">Real-time trust signals as you write</p>
                        </div>
                    </div>
                </main>
            </div>
        )
    }

    if (showTopicSelection) {
        return (
            <div className="flex flex-1 flex-col h-screen items-center justify-center bg-background p-6">
                <div className="w-full max-w-2xl space-y-8 animate-in fade-in zoom-in duration-300">
                    <div className="text-center space-y-2">
                        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                            <Lightbulb className="h-6 w-6 text-primary" />
                        </div>
                        <h2 className="text-3xl font-serif font-bold">Choose a Winning Topic</h2>
                        <p className="text-muted-foreground text-lg">
                            We found these high-potential angles for your keyword.
                        </p>
                    </div>

                    <div className="grid gap-4">
                        {suggestedTopics.map((t, i) => (
                            <div
                                key={i}
                                onClick={() => handleTopicSelect(t)}
                                className="group p-4 rounded-xl border bg-card hover:bg-accent/50 hover:border-primary/50 cursor-pointer transition-all flex items-center justify-between"
                            >
                                <span className="font-medium group-hover:text-primary transition-colors">{t}</span>
                                <Button size="icon" variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center gap-4">
                        <Button variant="outline" className="flex-1" onClick={handleRegenerateTopics}>
                            <RefreshCw className="mr-2 h-4 w-4" />
                            Regenerate Ideas
                        </Button>
                        <div className="relative flex-1">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Or write your own..."
                                    className="flex-1 h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={customTopic}
                                    onChange={(e) => setCustomTopic(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && customTopic) {
                                            handleTopicSelect(customTopic)
                                        }
                                    }}
                                />
                                <Button disabled={!customTopic} onClick={() => handleTopicSelect(customTopic)}>
                                    Use
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    if (isGenerating) {
        const CurrentIcon = steps[generationStep]?.icon

        return (
            <div className="flex flex-1 flex-col h-screen">
                <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-background">
                    <SidebarTrigger className="-ml-1" />
                    <h1 className="text-lg font-serif font-bold">Creating Your Masterpiece</h1>
                </header>
                <main className="flex-1 flex flex-col items-center justify-center p-6 bg-muted/5">
                    <div className="w-full max-w-md space-y-8 text-center">
                        <div className="relative mx-auto h-24 w-24">
                            <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
                            <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                {CurrentIcon && (
                                    <CurrentIcon className="h-8 w-8 text-primary animate-pulse" />
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-2xl font-serif font-bold transition-all duration-300">
                                {steps[generationStep]?.label || "Processing..."}...
                            </h2>
                            <p className="text-muted-foreground animate-pulse">
                                Step {generationStep + 1} of {steps.length}
                            </p>
                        </div>

                        <div className="space-y-2">
                            {steps.map((step, idx) => (
                                <div
                                    key={idx}
                                    className={`flex items-center gap-3 p-3 rounded-lg border transition-all duration-500 ${idx === generationStep
                                        ? "bg-primary/10 border-primary scale-105 shadow-md"
                                        : idx < generationStep
                                            ? "bg-muted/50 border-transparent opacity-50"
                                            : "bg-background border-transparent opacity-30"
                                        }`}
                                >
                                    <div className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold border ${idx <= generationStep ? "bg-primary text-primary-foreground border-primary" : "border-muted-foreground"
                                        }`}>
                                        {idx < generationStep ? <CheckCircle2 className="h-3 w-3" /> : idx + 1}
                                    </div>
                                    <span className={`text-sm font-medium ${idx === generationStep ? "text-primary" : ""}`}>
                                        {step.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        )
    }
    return (
        <div className="flex flex-1 flex-col h-screen">
            {/* Header */}
            <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
                <SidebarTrigger className="-ml-1" />
                <div className="flex-1">
                    <h1 className="text-lg font-serif font-bold truncate max-w-[500px]">{displayTitle}</h1>
                    <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="text-xs">
                            <User className="h-3 w-3 mr-1" />
                            Dr. Sarah Mitchell
                        </Badge>
                        {format && (
                            <Badge variant="outline" className="text-xs capitalize">
                                {format}
                            </Badge>
                        )}
                        {keyword && (
                            <Badge variant="outline" className="text-xs text-primary bg-primary/5 border-primary/20">
                                <Target className="h-3 w-3 mr-1" />
                                {keyword}
                            </Badge>
                        )}
                        <span className="text-xs text-muted-foreground ml-2">Draft Mode</span>
                    </div>
                </div>
                <Button variant="outline">
                    <Save className="mr-2 h-4 w-4" />
                    Save Draft
                </Button>
                <Button>
                    <Send className="mr-2 h-4 w-4" />
                    Publish
                </Button>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                        <DropdownMenuLabel>Export Options</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => navigator.clipboard.writeText("Content copied!")}>
                            <Copy className="mr-2 h-4 w-4" />
                            Copy to Clipboard
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <FileText className="mr-2 h-4 w-4" />
                            Export as Markdown
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <FileDown className="mr-2 h-4 w-4" />
                            Export as HTML
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <FileJson className="mr-2 h-4 w-4" />
                            Export as JSON
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </header>

            {/* 3-Column Layout */}
            <div className="flex flex-1 overflow-hidden">
                {/* Left: Outline/Navigation */}
                <div className="w-64 border-r bg-muted/30 p-4 overflow-y-auto">
                    <div className="space-y-2">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold text-sm">Outline</h3>
                            <Button variant="ghost" size="icon" className="h-6 w-6">
                                <Plus className="h-4 w-4" />
                            </Button>
                        </div>

                        {/* Outline Items */}
                        <div className="space-y-1">
                            <div className="flex items-center gap-2 p-2 rounded-md bg-primary/10 text-primary">
                                <GripVertical className="h-4 w-4" />
                                <span className="text-sm font-medium">Introduction</span>
                            </div>
                            <div className="flex items-center gap-2 p-2 rounded-md hover:bg-muted">
                                <GripVertical className="h-4 w-4" />
                                <span className="text-sm">1. Keyword Research</span>
                            </div>
                            <div className="flex items-center gap-2 p-2 rounded-md hover:bg-muted">
                                <GripVertical className="h-4 w-4" />
                                <span className="text-sm">2. Content Quality</span>
                            </div>
                            <div className="flex items-center gap-2 p-2 rounded-md hover:bg-muted">
                                <GripVertical className="h-4 w-4" />
                                <span className="text-sm">3. Technical SEO</span>
                            </div>
                            <div className="flex items-center gap-2 p-2 rounded-md hover:bg-muted">
                                <GripVertical className="h-4 w-4" />
                                <span className="text-sm">4. Link Building</span>
                            </div>
                            <div className="flex items-center gap-2 p-2 rounded-md hover:bg-muted">
                                <GripVertical className="h-4 w-4" />
                                <span className="text-sm">5. User Experience</span>
                            </div>
                            <div className="flex items-center gap-2 p-2 rounded-md hover:bg-muted">
                                <GripVertical className="h-4 w-4" />
                                <span className="text-sm">Conclusion</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Center: Editor Canvas */}
                <div className="flex-1 overflow-y-auto">
                    <div className="max-w-4xl mx-auto p-8">
                        <div className="prose prose-lg max-w-none">
                            <h1 className="font-serif text-4xl font-bold mb-4">
                                10 Best Practices for SEO in 2024
                            </h1>

                            <div className="bg-muted/50 border-l-4 border-primary p-4 my-6 rounded-r-md">
                                <p className="text-sm text-muted-foreground mb-2">
                                    <Sparkles className="inline h-4 w-4 mr-1" />
                                    AI Suggestion
                                </p>
                                <p className="text-sm">
                                    Consider adding a personal anecdote about your experience with SEO
                                    to strengthen the EEAT signals in this introduction.
                                </p>
                            </div>

                            <p className="text-lg leading-relaxed">
                                Search Engine Optimization continues to evolve rapidly, and staying ahead
                                of the curve is essential for digital success. In my years of working with
                                clients across various industries, I've seen firsthand how these fundamental
                                practices can transform a website's visibility and traffic.
                            </p>

                            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                                1. Keyword Research: The Foundation of SEO
                            </h2>

                            <p className="leading-relaxed">
                                Effective keyword research isn't just about finding high-volume search terms.
                                It's about understanding user intent and matching your content to what people
                                are actually looking for. I remember working with a client who was targeting
                                "best running shoes" but wasn't seeing results...
                            </p>

                            <div className="border-l-4 border-accent bg-accent/5 p-4 my-4 rounded-r-md">
                                <p className="text-sm font-medium flex items-center gap-2">
                                    <Quote className="h-4 w-4" />
                                    Citation Needed
                                </p>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Consider adding a citation to support this claim about keyword research effectiveness.
                                </p>
                            </div>

                            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                                2. Content Quality Over Quantity
                            </h2>

                            <p className="leading-relaxed">
                                The days of churning out thin content are long gone. Google's algorithms
                                have become increasingly sophisticated at identifying truly valuable content...
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right: EEAT Assistant (The Sidekick) */}
                <div className="w-80 border-l bg-muted/30 p-4 overflow-y-auto">
                    <div className="space-y-4">
                        {/* Content Health Section */}
                        <div>
                            <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
                                <Activity className="h-4 w-4 text-primary" />
                                Content Health
                            </h3>
                        </div>

                        {/* Readability Score */}
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm flex items-center justify-between">
                                    Readability
                                    <Badge variant="secondary" className="text-[10px] h-4 px-1">Grade 8</Badge>
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center gap-2">
                                    <div className="text-2xl font-bold">Good</div>
                                    <div className="text-xs text-muted-foreground ml-auto line-clamp-1">
                                        4 min read
                                    </div>
                                </div>
                                <div className="mt-2 space-y-1">
                                    <div className="flex justify-between text-[10px]">
                                        <span>Sentence length</span>
                                        <span className="text-primary">Optimal</span>
                                    </div>
                                    <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                                        <div className="h-full bg-primary w-[85%] rounded-full" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* SEO Score */}
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm">On-Page SEO</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex items-center gap-4">
                                    <div className="relative h-12 w-12 flex items-center justify-center">
                                        <svg className="h-12 w-12 -rotate-90">
                                            <circle cx="24" cy="24" r="20" fill="transparent" stroke="currentColor" strokeWidth="4" className="text-muted/20" />
                                            <circle cx="24" cy="24" r="20" fill="transparent" stroke="currentColor" strokeWidth="4" strokeDasharray="125.6" strokeDashoffset="12.5" className="text-primary" />
                                        </svg>
                                        <span className="absolute text-[10px] font-bold">92</span>
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-xs font-medium">Almost Perfect!</p>
                                        <p className="text-[10px] text-muted-foreground">3 minor optimizations left</p>
                                    </div>
                                </div>
                                <div className="space-y-1.5 pt-1">
                                    <div className="flex items-center gap-2 text-[10px]">
                                        <CheckCircle2 className="h-3 w-3 text-primary" />
                                        <span>Focus keyword in H1</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px]">
                                        <CheckCircle2 className="h-3 w-3 text-primary" />
                                        <span>Meta description length</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px]">
                                        <AlertCircle className="h-3 w-3 text-accent" />
                                        <span>Keyword density (0.8%)</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <div className="pt-4 border-t">
                            <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
                                <Sparkles className="h-4 w-4 text-accent" />
                                EEAT Assistant
                            </h3>
                        </div>

                        {/* Trust Score */}
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-sm">Trust Score</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center gap-2">
                                    <div className="text-3xl font-bold text-primary">87%</div>
                                    <TrendingUp className="h-5 w-5 text-primary" />
                                </div>
                                <p className="text-xs text-muted-foreground mt-2">
                                    Good EEAT signals detected
                                </p>
                            </CardContent>
                        </Card>

                        {/* Quick Actions */}
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-sm">Quick Actions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <Button variant="outline" size="sm" className="w-full justify-start">
                                    <Lightbulb className="mr-2 h-4 w-4" />
                                    Inject Experience
                                </Button>
                                <Button variant="outline" size="sm" className="w-full justify-start">
                                    <Quote className="mr-2 h-4 w-4" />
                                    Add Citation
                                </Button>
                                <Button variant="outline" size="sm" className="w-full justify-start">
                                    <CheckCircle2 className="mr-2 h-4 w-4" />
                                    Fact Check
                                </Button>
                            </CardContent>
                        </Card>

                        {/* EEAT Checklist */}
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-sm">Trust Signals</CardTitle>
                                <CardDescription className="text-xs">
                                    Strengthen your content's authority
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex items-start gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">Author Bio Visible</p>
                                        <p className="text-xs text-muted-foreground">
                                            Dr. Sarah Mitchell&apos;s credentials displayed
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">Personal Experience</p>
                                        <p className="text-xs text-muted-foreground">
                                            3 anecdotes included
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-2">
                                    <AlertCircle className="h-4 w-4 text-accent mt-0.5" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">Citations Needed</p>
                                        <p className="text-xs text-muted-foreground">
                                            2 claims require sources
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">External Links</p>
                                        <p className="text-xs text-muted-foreground">
                                            5 authoritative sources linked
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* AI Suggestions */}
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-sm flex items-center gap-2">
                                    <Sparkles className="h-4 w-4 text-accent" />
                                    AI Suggestions
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="p-3 bg-accent/10 border border-accent/20 rounded-md">
                                    <p className="text-xs font-medium mb-1">Enhance Authority</p>
                                    <p className="text-xs text-muted-foreground">
                                        Add a case study from your experience to section 3
                                    </p>
                                    <Button variant="link" size="sm" className="h-auto p-0 mt-2 text-xs">
                                        Apply Suggestion →
                                    </Button>
                                </div>
                                <div className="p-3 bg-accent/10 border border-accent/20 rounded-md">
                                    <p className="text-xs font-medium mb-1">Missing Citation</p>
                                    <p className="text-xs text-muted-foreground">
                                        The claim about algorithm updates needs a source
                                    </p>
                                    <Button variant="link" size="sm" className="h-auto p-0 mt-2 text-xs">
                                        Find Citation →
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function WriterPage() {
    return (
        <Suspense fallback={<div className="flex h-screen items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>}>
            <WriterContent />
        </Suspense>
    )
}
