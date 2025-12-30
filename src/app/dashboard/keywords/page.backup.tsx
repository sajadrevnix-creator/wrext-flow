"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SidebarTrigger } from "@/components/ui/sidebar"
import {
    Sparkles,
    TrendingUp,
    Search,
    ArrowRight,
    BarChart3,
    Target,
    Layout
} from "lucide-react"

export default function KeywordsPage() {
    const [keyword, setKeyword] = useState("")
    const [isAnalyzing, setIsAnalyzing] = useState(false)
    const [results, setResults] = useState<null | any>(null)

    const handleAnalyze = () => {
        setIsAnalyzing(true)
        // Simulate analysis delay
        setTimeout(() => {
            setIsAnalyzing(false)
            setResults({
                difficulty: 45,
                volume: "1.2K",
                intent: "Informational",
                related: [
                    "seo best practices 2024",
                    "how to rank on google",
                    "organic traffic strategies",
                    "on-page seo checklist"
                ]
            })
        }, 1500)
    }

    return (
        <div className="flex flex-col h-screen overflow-hidden">
            {/* Header */}
            <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
                <SidebarTrigger className="-ml-1" />
                <div className="flex-1">
                    <h1 className="text-lg font-serif font-bold">Keyword Research</h1>
                </div>
            </header>

            <main className="flex-1 overflow-y-auto p-6">
                <div className="max-w-4xl mx-auto space-y-8">
                    {/* Search Section */}
                    <Card className="border-primary/20 bg-primary/5">
                        <CardHeader>
                            <CardTitle className="text-2xl font-serif">Authority Search</CardTitle>
                            <CardDescription>
                                Enter a topic or keyword to analyze SERP, difficulty, and intent for high-EEAT content.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex gap-4">
                                <div className="flex-1 space-y-2">
                                    <Label htmlFor="keyword" className="sr-only">Keyword</Label>
                                    <div className="relative">
                                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="keyword"
                                            placeholder="e.g., best skincare routine for sensitive skin"
                                            className="pl-9 h-12 text-lg"
                                            value={keyword}
                                            onChange={(e) => setKeyword(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <Button
                                    size="lg"
                                    className="h-12 px-8"
                                    onClick={handleAnalyze}
                                    disabled={!keyword.trim() || isAnalyzing}
                                >
                                    {isAnalyzing ? "Analyzing..." : "Analyze"}
                                    {!isAnalyzing && <Sparkles className="ml-2 h-4 w-4" />}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Results Section */}
                    {results ? (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <Card>
                                    <CardHeader className="pb-2">
                                        <CardDescription className="flex items-center gap-2">
                                            <BarChart3 className="h-4 w-4" />
                                            Difficulty
                                        </CardDescription>
                                        <CardTitle className="text-3xl font-bold">{results.difficulty}/100</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-primary"
                                                style={{ width: `${results.difficulty}%` }}
                                            />
                                        </div>
                                        <p className="text-xs text-muted-foreground mt-2">
                                            Medium Competition - Focus on EEAT signals
                                        </p>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardHeader className="pb-2">
                                        <CardDescription className="flex items-center gap-2">
                                            <TrendingUp className="h-4 w-4" />
                                            Monthly Volume
                                        </CardDescription>
                                        <CardTitle className="text-3xl font-bold">{results.volume}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-xs text-muted-foreground">
                                            Steady growth over last 3 months
                                        </p>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardHeader className="pb-2">
                                        <CardDescription className="flex items-center gap-2">
                                            <Target className="h-4 w-4" />
                                            Search Intent
                                        </CardDescription>
                                        <CardTitle className="text-3xl font-bold">{results.intent}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-xs text-muted-foreground">
                                            User seeks information or education
                                        </p>
                                    </CardContent>
                                </Card>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-lg">Related Keywords</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <ul className="space-y-3">
                                            {results.related.map((kw: string, i: number) => (
                                                <li key={i} className="flex items-center justify-between p-2 rounded-md hover:bg-muted transition-colors">
                                                    <span className="text-sm">{kw}</span>
                                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                                        <ArrowRight className="h-4 w-4" />
                                                    </Button>
                                                </li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                </Card>

                                <Card className="border-accent/20 bg-accent/5">
                                    <CardHeader>
                                        <CardTitle className="text-lg flex items-center gap-2">
                                            <Layout className="h-5 w-5 text-accent" />
                                            Wrext Recommendation
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <p className="text-sm">
                                            Based on the informational intent, we recommend a <b>Comprehensive Guide</b>
                                            with at least 3 personal expert insights to boost EEAT.
                                        </p>
                                        <div className="space-y-2">
                                            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Suggested Outline:</div>
                                            <ul className="text-sm space-y-1 text-muted-foreground">
                                                <li>• Identifying Common Pain Points</li>
                                                <li>• Expert-Led Solution Framework</li>
                                                <li>• Case Study: Real World Results</li>
                                            </ul>
                                        </div>
                                        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                                            Generate with Writer
                                            <Sparkles className="ml-2 h-4 w-4" />
                                        </Button>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    ) : (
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
