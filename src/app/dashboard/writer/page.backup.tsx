import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Badge } from "@/components/ui/badge"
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
    TrendingUp
} from "lucide-react"

export default function WriterPage() {
    return (
        <div className="flex flex-1 flex-col h-screen">
            {/* Header */}
            <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
                <SidebarTrigger className="-ml-1" />
                <div className="flex-1">
                    <h1 className="text-lg font-serif font-bold">10 Best Practices for SEO in 2024</h1>
                    <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="text-xs">
                            <User className="h-3 w-3 mr-1" />
                            Dr. Sarah Mitchell
                        </Badge>
                        <span className="text-xs text-muted-foreground">Last saved 2 minutes ago</span>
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
                <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                </Button>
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
                                            <circle cx="24" cy="24" r="20" fill="transparent" strokeWidth="4" className="text-muted/20" stroke="currentColor" />
                                            <circle cx="24" cy="24" r="20" fill="transparent" strokeWidth="4" strokeDasharray="125.6" strokeDashoffset="12.5" className="text-primary" stroke="currentColor" />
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
                                            Dr. Sarah Mitchell's credentials displayed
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

