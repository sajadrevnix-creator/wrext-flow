"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Badge } from "@/components/ui/badge"
import {
    Sparkles,
    TrendingUp,
    Search,
    ArrowRight,
    BarChart3,
    Target,
    Layout,
    CheckCircle2,
    FileText,
    BookOpen,
    Zap,
    ChevronRight,
    ArrowLeft,
    Activity,
    Plus,
    Heart
} from "lucide-react"

type Stage = "analyze" | "select-topic" | "select-format"

// Mock data for saved keywords
const savedKeywords = [
    { id: 1, keyword: "keto diet for beginners", difficulty: 45, volume: "12K", intent: "Informational", lastAnalyzed: "2 days ago" },
    { id: 2, keyword: "seo best practices 2024", difficulty: 68, volume: "8.5K", intent: "Commercial", lastAnalyzed: "5 days ago" },
    { id: 3, keyword: "ai content generation", difficulty: 72, volume: "15K", intent: "Informational", lastAnalyzed: "1 week ago" },
    { id: 4, keyword: "high ticket dropshipping", difficulty: 55, volume: "5K", intent: "Transactional", lastAnalyzed: "3 days ago" },
]

// Assuming KeywordResults type is defined elsewhere or will be added
type KeywordResults = {
    difficulty: number;
    volume: string;
    intent: string;
    related: string[];
    topics: string[];
}

export default function KeywordsPage() {
    const router = useRouter()
    const [stage, setStage] = useState<"analyze" | "select-topic" | "select-format">("analyze")
    const [subStage, setSubStage] = useState<"choice" | "new" | "saved">("choice")
    const [keywordInput, setKeywordInput] = useState("")
    const [isAnalyzing, setIsAnalyzing] = useState(false)
    const [results, setResults] = useState<KeywordResults | null>(null)
    const [selectedKeyword, setSelectedKeyword] = useState<string>("")
    const [selectedTopic, setSelectedTopic] = useState<string>("")
    const [selectedFormat, setSelectedFormat] = useState<string>("")

    const handleAnalyze = () => {
        setIsAnalyzing(true)
        // Simulate API call
        setTimeout(() => {
            setResults({
                difficulty: 45,
                volume: "1.2K",
                intent: "Informational",
                related: [
                    "seo best practices 2024",
                    "how to rank on google",
                    "organic traffic strategies",
                    "on-page seo checklist"
                ],
                topics: [
                    "The Ultimate Guide to SEO Best Practices in 2024",
                    "Why Most SEO Strategies Fail (and how to fix yours)",
                    "10 Data-Backed SEO Tactics for Rapid Growth",
                    "Expert Breakdown: The Future of Search Authority"
                ]
            })
            setIsAnalyzing(false)
        }, 1500)
    }

    const handleSelectSaved = (keyword: any) => {
        setResults({
            difficulty: keyword.difficulty,
            volume: keyword.volume,
            intent: keyword.intent,
            related: [
                "related keyword 1",
                "related keyword 2",
                "related keyword 3"
            ],
            topics: [
                `The Ultimate Guide to ${keyword.keyword}`,
                `How to Master ${keyword.keyword} in 2024`,
                `5 Data-Backed Tips for ${keyword.keyword}`,
                `Expert Perspective on ${keyword.keyword}`
            ]
        })
        setSelectedKeyword(keyword.keyword)
        setStage("select-topic")
    }

    const startWriting = () => {
        const params = new URLSearchParams({
            keyword: selectedKeyword,
            topic: selectedTopic,
            format: selectedFormat
        })
        router.push(`/dashboard/writer?${params.toString()}`)
    }

    const resetSelection = () => {
        setStage("analyze")
        setSelectedTopic("")
        setSelectedFormat("")
    }

    return (
        <div className="flex flex-col h-screen overflow-hidden bg-muted/5">
            {/* Header */}
            <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
                <SidebarTrigger className="-ml-1" />
                <div className="flex-1">
                    <h1 className="text-lg font-serif font-bold font-serif italic">Content Lab</h1>
                </div>
            </header>

            <main className="flex-1 overflow-y-auto p-6">
                <div className="max-w-5xl mx-auto space-y-8">

                    {/* Navigation Progress (Simple) */}
                    {results && (
                        <div className="flex items-center justify-center gap-6 py-2">
                            <div className={`flex items-center gap-3 text-sm font-semibold transition-colors ${stage === "analyze" ? "text-primary scale-110" : "text-muted-foreground opacity-50"}`}>
                                <div className={`h-8 w-8 rounded-full flex items-center justify-center ${stage === "analyze" ? "bg-primary text-primary-foreground shadow-lg" : "bg-muted text-muted-foreground"}`}>1</div>
                                Explore
                            </div>
                            <div className="h-px w-8 bg-muted-foreground/20" />
                            <div className={`flex items-center gap-3 text-sm font-semibold transition-colors ${stage === "select-topic" ? "text-primary scale-110" : "text-muted-foreground opacity-50"}`}>
                                <div className={`h-8 w-8 rounded-full flex items-center justify-center ${stage === "select-topic" ? "bg-primary text-primary-foreground shadow-lg" : "bg-muted text-muted-foreground"}`}>2</div>
                                Strategize
                            </div>
                            <div className="h-px w-8 bg-muted-foreground/20" />
                            <div className={`flex items-center gap-3 text-sm font-semibold transition-colors ${stage === "select-format" ? "text-primary scale-110" : "text-muted-foreground opacity-50"}`}>
                                <div className={`h-8 w-8 rounded-full flex items-center justify-center ${stage === "select-format" ? "bg-primary text-primary-foreground shadow-lg" : "bg-muted text-muted-foreground"}`}>3</div>
                                Format
                            </div>
                        </div>
                    )}

                    {/* Step 1: Research & Selection */}
                    {stage === "analyze" && (
                        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            {subStage === "choice" && (
                                <div className="space-y-12 py-10">
                                    <div className="text-center space-y-4">
                                        <h2 className="text-4xl font-serif font-bold tracking-tight">How would you like to start?</h2>
                                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                                            Choose your starting point for building content authority.
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                                        <Card
                                            className="group cursor-pointer hover:shadow-2xl transition-all border-2 hover:border-primary/50 relative overflow-hidden"
                                            onClick={() => setSubStage("new")}
                                        >
                                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-20 transition-opacity">
                                                <Search className="h-24 w-24" />
                                            </div>
                                            <CardHeader className="pt-8 px-8">
                                                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                                                    <Sparkles className="h-6 w-6" />
                                                </div>
                                                <CardTitle className="text-2xl font-serif">Start Fresh</CardTitle>
                                                <CardDescription className="text-base text-muted-foreground mt-2">
                                                    Analyze a new keyword and explore the SERP landscape.
                                                </CardDescription>
                                            </CardHeader>
                                            <CardContent className="px-8 pb-8">
                                                <div className="flex items-center text-primary font-medium">
                                                    Begin Research <ArrowRight className="ml-2 h-4 w-4" />
                                                </div>
                                            </CardContent>
                                        </Card>

                                        <Card
                                            className="group cursor-pointer hover:shadow-2xl transition-all border-2 hover:border-accent/50 relative overflow-hidden"
                                            onClick={() => setSubStage("saved")}
                                        >
                                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-20 transition-opacity">
                                                <BookOpen className="h-24 w-24" />
                                            </div>
                                            <CardHeader className="pt-8 px-8">
                                                <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-4 group-hover:scale-110 transition-transform">
                                                    <BookOpen className="h-6 w-6" />
                                                </div>
                                                <CardTitle className="text-2xl font-serif">Pick from Library</CardTitle>
                                                <CardDescription className="text-base text-muted-foreground mt-2">
                                                    Use a previously analyzed keyword to skip the research phase.
                                                </CardDescription>
                                            </CardHeader>
                                            <CardContent className="px-8 pb-8">
                                                <div className="flex items-center text-accent font-medium">
                                                    Browse saved keywords <ArrowRight className="ml-2 h-4 w-4" />
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>
                                </div>
                            )}

                            {subStage === "new" && (
                                <div className="space-y-12">
                                    <div className="flex items-center justify-between">
                                        <Button variant="ghost" onClick={() => setSubStage("choice")} className="text-muted-foreground">
                                            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Choice
                                        </Button>
                                    </div>
                                    <div className="text-center space-y-4">
                                        <h2 className="text-4xl font-serif font-bold tracking-tight">What's your next big idea?</h2>
                                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                                            Tell us a topic or keyword, and we'll help you build authority around it.
                                        </p>
                                    </div>

                                    <Card className="border-none bg-gradient-to-br from-primary/10 via-background to-accent/5 shadow-2xl overflow-hidden relative">
                                        <div className="absolute top-0 right-0 p-4 opacity-10">
                                            <Sparkles className="h-24 w-24" />
                                        </div>
                                        <CardContent className="pt-10 pb-12 px-10 relative z-10">
                                            <div className="flex flex-col sm:flex-row gap-4">
                                                <div className="flex-1 relative">
                                                    <Search className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                                                    <Input
                                                        placeholder="e.g., 'Eco-friendly gardening' or 'SaaS marketing tips'"
                                                        className="pl-12 h-14 text-xl bg-background/80 backdrop-blur border-primary/20 focus:ring-primary rounded-xl"
                                                        value={keywordInput}
                                                        onChange={(e) => setKeywordInput(e.target.value)}
                                                        onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                                                    />
                                                </div>
                                                <Button
                                                    size="lg"
                                                    className="h-14 px-10 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
                                                    onClick={handleAnalyze}
                                                    disabled={!keywordInput.trim() || isAnalyzing}
                                                >
                                                    {isAnalyzing ? "Processing..." : "Find My Authority"}
                                                    {!isAnalyzing && <ArrowRight className="ml-2 h-5 w-5" />}
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    {results && (
                                        <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
                                            <div className="grid gap-6 md:grid-cols-3">
                                                <Card className="hover:shadow-md transition-shadow">
                                                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                                        <CardTitle className="text-sm font-medium">Difficulty</CardTitle>
                                                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                                                    </CardHeader>
                                                    <CardContent>
                                                        <div className="text-3xl font-bold">{results?.difficulty}/100</div>
                                                        <div className="mt-2 h-2 w-full bg-muted rounded-full">
                                                            <div className="h-full bg-primary rounded-full" style={{ width: `${results?.difficulty}%` }} />
                                                        </div>
                                                    </CardContent>
                                                </Card>
                                                <Card className="hover:shadow-md transition-shadow">
                                                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                                        <CardTitle className="text-sm font-medium">Monthly Volume</CardTitle>
                                                        <Activity className="h-4 w-4 text-muted-foreground" />
                                                    </CardHeader>
                                                    <CardContent>
                                                        <div className="text-3xl font-bold">{results?.volume}</div>
                                                        <p className="text-xs text-muted-foreground mt-1">Average searches per month</p>
                                                    </CardContent>
                                                </Card>
                                                <Card className="hover:shadow-md transition-shadow">
                                                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                                        <CardTitle className="text-sm font-medium">Search Intent</CardTitle>
                                                        <Target className="h-4 w-4 text-muted-foreground" />
                                                    </CardHeader>
                                                    <CardContent>
                                                        <div className="text-3xl font-bold capitalize">{results?.intent}</div>
                                                        <p className="text-xs text-muted-foreground mt-1 text-primary italic">Targeting informational queries</p>
                                                    </CardContent>
                                                </Card>
                                            </div>

                                            <div className="grid gap-6 md:grid-cols-2">
                                                <Card className="border-primary/20">
                                                    <CardHeader className="flex flex-row items-center justify-between">
                                                        <div>
                                                            <CardTitle className="font-serif">Target Keyword</CardTitle>
                                                            <CardDescription>Select a keyword to continue</CardDescription>
                                                        </div>
                                                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-red-500 hover:bg-red-50" onClick={(e) => {
                                                            e.stopPropagation()
                                                            // Logic to save would go here
                                                        }}>
                                                            <Heart className="h-5 w-5" />
                                                        </Button>
                                                    </CardHeader>
                                                    <CardContent className="space-y-4">
                                                        <div
                                                            className="flex items-center justify-between p-4 rounded-xl border bg-primary text-primary-foreground group cursor-pointer transition-all hover:translate-x-1"
                                                            onClick={() => {
                                                                setSelectedKeyword(keywordInput)
                                                                setStage("select-topic")
                                                            }}
                                                        >
                                                            <div>
                                                                <p className="font-bold text-lg">{keywordInput}</p>
                                                                <p className="text-xs opacity-80">Primary Search</p>
                                                            </div>
                                                            <ChevronRight className="h-5 w-5" />
                                                        </div>

                                                        <div className="space-y-1 pt-4">
                                                            <p className="text-xs font-bold uppercase text-muted-foreground mb-3 text-center">Related Ideas</p>
                                                            {results?.related.map((k, i) => (
                                                                <div
                                                                    key={i}
                                                                    className="flex items-center justify-between p-4 rounded-xl border bg-card hover:bg-muted/50 transition-all cursor-pointer group"
                                                                    onClick={() => {
                                                                        setSelectedKeyword(k)
                                                                        setStage("select-topic")
                                                                    }}
                                                                >
                                                                    <span className="font-medium">{k}</span>
                                                                    <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </CardContent>
                                                </Card>

                                                <div className="p-8 rounded-2xl bg-accent/5 border border-accent/20 flex flex-col items-center justify-center text-center space-y-4">
                                                    <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                                                        <Sparkles className="h-8 w-8" />
                                                    </div>
                                                    <h3 className="text-xl font-serif font-bold text-accent">Expert Tip</h3>
                                                    <p className="text-muted-foreground max-w-sm leading-relaxed">
                                                        Choosing a long-tail keyword (like the related ideas) often makes it easier to inject authentic experience signals.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {subStage === "saved" && (
                                <div className="space-y-8">
                                    <div className="flex items-center justify-between">
                                        <Button variant="ghost" onClick={() => setSubStage("choice")} className="text-muted-foreground">
                                            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Choice
                                        </Button>
                                        <h2 className="text-2xl font-serif font-bold italic">Saved Research</h2>
                                    </div>

                                    <div className="grid gap-4">
                                        {savedKeywords.map((item) => (
                                            <Card
                                                key={item.id}
                                                className="group hover:shadow-lg transition-all border-l-4 border-l-transparent hover:border-l-accent cursor-pointer"
                                                onClick={() => handleSelectSaved(item)}
                                            >
                                                <CardContent className="p-6 flex items-center justify-between">
                                                    <div className="space-y-1">
                                                        <h3 className="text-xl font-bold group-hover:text-accent transition-colors">{item.keyword}</h3>
                                                        <div className="flex items-center gap-3 text-sm text-muted-foreground font-medium">
                                                            <Badge variant="secondary" className="px-2 py-0 text-[10px] uppercase">
                                                                {item.intent}
                                                            </Badge>
                                                            <span>Vol: {item.volume}</span>
                                                            <span>Diff: {item.difficulty}/100</span>
                                                            <span>• {item.lastAnalyzed}</span>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-4">
                                                        <Button variant="outline" size="sm" className="hidden group-hover:flex">
                                                            Quick Start →
                                                        </Button>
                                                        <ChevronRight className="h-6 w-6 text-muted-foreground" />
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>

                                    <div className="text-center pt-8">
                                        <p className="text-muted-foreground mb-4 font-medium italic">Don't see what you're looking for?</p>
                                        <Button variant="outline" onClick={() => setSubStage("new")}>
                                            <Plus className="mr-2 h-4 w-4" /> Start New Analysis
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Step 2: Topic Selection */}
                    {stage === "select-topic" && (
                        <div className="space-y-12 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="text-center space-y-4">
                                <Button variant="ghost" size="sm" onClick={() => setStage("analyze")} className="-ml-2 h-8 px-2 text-muted-foreground hover:text-primary transition-colors">
                                    <ArrowLeft className="h-4 w-4 mr-1" />
                                    Back to Explore
                                </Button>
                                <h1 className="text-4xl font-serif font-bold tracking-tight">Choose a Winning Topic</h1>
                                <p className="text-xl text-muted-foreground">
                                    We've turned <span className="text-primary font-semibold">"{selectedKeyword}"</span> into several high-conversion strategies. Which one resonates?
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {results?.topics.map((topic: string, i: number) => (
                                    <Card
                                        key={i}
                                        className={`cursor-pointer transition-all hover:border-primary/50 group ${selectedTopic === topic ? "border-primary ring-1 ring-primary" : "border-border"}`}
                                        onClick={() => {
                                            setSelectedTopic(topic)
                                            setStage("select-format")
                                        }}
                                    >
                                        <CardContent className="p-6 h-full flex flex-col justify-between">
                                            <p className="font-serif font-bold text-lg leading-tight group-hover:text-primary transition-colors">
                                                {topic}
                                            </p>
                                            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <CheckCircle2 className="h-3 w-3 text-primary" />
                                                    High Conversion Potential
                                                </span>
                                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Step 3: Format Selection */}
                    {stage === "select-format" && (
                        <div className="space-y-12 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="text-center space-y-4">
                                <Button variant="ghost" size="sm" onClick={() => setStage("select-topic")} className="-ml-2 h-8 px-2 text-muted-foreground hover:text-primary transition-colors">
                                    <ArrowLeft className="h-4 w-4 mr-1" />
                                    Change Topic
                                </Button>
                                <h1 className="text-4xl font-serif font-bold tracking-tight">Final Step: Select Your Format</h1>
                                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                                    How should we structure <span className="text-primary font-semibold italic">"{selectedTopic}"</span>?
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {[
                                    { id: "blog", name: "Comprehensive Blog", icon: FileText, desc: "2,000+ words, detailed analysis" },
                                    { id: "guide", name: "Educational Guide", icon: BookOpen, desc: "Step-by-step tutorial style" },
                                    { id: "opinion", name: "Expert Opinion", icon: Zap, desc: "Persuasive, highly personal" }
                                ].map((format) => (
                                    <Card
                                        key={format.id}
                                        className={`cursor-pointer transition-all hover:border-accent/50 group ${selectedFormat === format.id ? "border-accent ring-1 ring-accent bg-accent/5" : "bg-background"}`}
                                        onClick={() => setSelectedFormat(format.id)}
                                    >
                                        <CardHeader className="pb-2">
                                            <div className={`h-12 w-12 rounded-lg flex items-center justify-center mb-2 transition-colors ${selectedFormat === format.id ? "bg-accent text-accent-foreground" : "bg-muted"}`}>
                                                <format.icon className="h-6 w-6" />
                                            </div>
                                            <CardTitle className="text-base">{format.name}</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-xs text-muted-foreground">{format.desc}</p>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>

                            <div className="pt-8 flex justify-center">
                                <Button
                                    size="lg"
                                    className="px-12 h-14 text-lg bg-primary hover:bg-primary/90"
                                    disabled={!selectedFormat}
                                    onClick={startWriting}
                                >
                                    Start Writing
                                    <Sparkles className="ml-2 h-5 w-5" />
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Empty State (initial) */}
                    {!results && stage === "analyze" && (
                        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 text-muted-foreground">
                            <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center">
                                <TrendingUp className="h-10 w-10" />
                            </div>
                            <div>
                                <h3 className="text-xl font-medium text-foreground">No analysis yet</h3>
                                <p className="max-w-xs">
                                    Enter a keyword above to start your authority-driven research.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}
