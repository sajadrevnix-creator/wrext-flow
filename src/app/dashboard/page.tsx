"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Badge } from "@/components/ui/badge"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { FileText, Plus, TrendingUp, Users, Sparkles, ArrowRight, Clock } from "lucide-react"
import Link from "next/link"
import { OnboardingDialog } from "@/components/onboarding-dialog"

// Sample content data
const recentContent = [
    {
        id: 1,
        title: "10 Best Practices for SEO",
        status: "published",
        persona: "Dr. Sarah Mitchell",
        platform: "WordPress",
        time: "2 hours ago",
        color: "bg-primary",
    },
    {
        id: 2,
        title: "Product Launch Guide",
        status: "eeat-review",
        persona: "Marketing Maven Maria",
        platform: null,
        time: "5 hours ago",
        color: "bg-accent",
    },
    {
        id: 3,
        title: "React Performance Tips",
        status: "drafting",
        persona: "Tech Bro Tom",
        platform: null,
        time: "1 day ago",
        color: "bg-secondary",
    },
]

export default function DashboardPage() {
    const [newContentOpen, setNewContentOpen] = useState(false)
    const [contentTitle, setContentTitle] = useState("")
    const [contentKeywords, setContentKeywords] = useState("")

    const handleCreateContent = () => {
        // In a real app, this would create a new content item and navigate to the editor
        console.log("Creating content:", { title: contentTitle, keywords: contentKeywords })
        setNewContentOpen(false)
        setContentTitle("")
        setContentKeywords("")
        // Navigate to writer page (in real implementation)
        window.location.href = "/dashboard/writer"
    }

    return (
        <div className="flex flex-1 flex-col">
            {/* Onboarding Dialog */}
            <OnboardingDialog />

            {/* Header */}
            <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
                <SidebarTrigger className="-ml-1" />
                <div className="flex-1">
                    <h1 className="text-2xl font-serif font-bold">Command Center</h1>
                </div>
                <Link href="/dashboard/keywords">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        New Content
                    </Button>
                </Link>
            </header>

            {/* Main Content */}
            <main className="flex-1 p-6 space-y-6">
                {/* Stats Overview */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Total Content
                            </CardTitle>
                            <FileText className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">24</div>
                            <p className="text-xs text-muted-foreground">
                                +3 from last week
                            </p>
                            <div className="mt-2">
                                <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                                    <div className="h-full bg-primary" style={{ width: '75%' }} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Trust Score
                            </CardTitle>
                            <TrendingUp className="h-4 w-4 text-accent" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">87%</div>
                            <p className="text-xs text-muted-foreground">
                                +5% from last month
                            </p>
                            <div className="mt-2">
                                <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                                    <div className="h-full bg-accent" style={{ width: '87%' }} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Active Personas
                            </CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">5</div>
                            <p className="text-xs text-muted-foreground">
                                2 pending review
                            </p>
                            <Link href="/dashboard/personas">
                                <Button variant="link" size="sm" className="h-auto p-0 mt-2 text-xs">
                                    Manage Personas →
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Publish Success
                            </CardTitle>
                            <TrendingUp className="h-4 w-4 text-primary" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">98%</div>
                            <p className="text-xs text-muted-foreground">
                                Last 30 days
                            </p>
                            <div className="mt-2">
                                <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                                    <div className="h-full bg-primary" style={{ width: '98%' }} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Content Pipeline */}
                <Card>
                    <CardHeader>
                        <CardTitle className="font-serif">Content Pipeline</CardTitle>
                        <CardDescription>
                            Track your content from ideation to publication
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-5">
                            <div className="space-y-2 p-4 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                                <div className="text-sm font-medium text-muted-foreground">Ideation</div>
                                <div className="text-2xl font-bold">8</div>
                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Clock className="h-3 w-3" />
                                    <span>Avg: 2 days</span>
                                </div>
                            </div>
                            <div className="space-y-2 p-4 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                                <div className="text-sm font-medium text-muted-foreground">Drafting</div>
                                <div className="text-2xl font-bold">5</div>
                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Clock className="h-3 w-3" />
                                    <span>Avg: 3 days</span>
                                </div>
                            </div>
                            <div className="space-y-2 p-4 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer border-2 border-accent/50 bg-accent/5">
                                <div className="text-sm font-medium text-accent">EEAT Review</div>
                                <div className="text-2xl font-bold text-accent">3</div>
                                <div className="flex items-center gap-1 text-xs text-accent">
                                    <Sparkles className="h-3 w-3" />
                                    <span>Needs attention</span>
                                </div>
                            </div>
                            <div className="space-y-2 p-4 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                                <div className="text-sm font-medium text-muted-foreground">Scheduled</div>
                                <div className="text-2xl font-bold">4</div>
                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Clock className="h-3 w-3" />
                                    <span>Next: Today</span>
                                </div>
                            </div>
                            <div className="space-y-2 p-4 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                                <div className="text-sm font-medium text-muted-foreground">Published</div>
                                <div className="text-2xl font-bold text-primary">24</div>
                                <div className="flex items-center gap-1 text-xs text-primary">
                                    <TrendingUp className="h-3 w-3" />
                                    <span>+12.5%</span>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card>
                    <CardHeader>
                        <CardTitle className="font-serif">Recent Content</CardTitle>
                        <CardDescription>
                            Your latest content updates and actions
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {recentContent.map((content) => (
                                <div
                                    key={content.id}
                                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group"
                                >
                                    <div className={`h-2 w-2 rounded-full ${content.color}`} />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                                            {content.title}
                                        </p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <Badge variant="secondary" className="text-xs">
                                                {content.persona}
                                            </Badge>
                                            {content.platform && (
                                                <Badge variant="outline" className="text-xs">
                                                    {content.platform}
                                                </Badge>
                                            )}
                                            <span className="text-xs text-muted-foreground">{content.time}</span>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 pt-4 border-t">
                            <Button variant="outline" className="w-full">
                                View All Content
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </main>

            {/* New Content Dialog */}
            <Dialog open={newContentOpen} onOpenChange={setNewContentOpen}>
                <DialogContent className="sm:max-w-[525px]">
                    <DialogHeader>
                        <DialogTitle className="font-serif text-2xl">Create New Content</DialogTitle>
                        <DialogDescription>
                            Start a new article with AI-powered EEAT optimization
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Content Title</Label>
                            <Input
                                id="title"
                                placeholder="e.g., 10 Best Practices for SEO in 2024"
                                value={contentTitle}
                                onChange={(e) => setContentTitle(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="keywords">Target Keywords (Optional)</Label>
                            <Textarea
                                id="keywords"
                                placeholder="e.g., SEO, search engine optimization, ranking factors"
                                value={contentKeywords}
                                onChange={(e) => setContentKeywords(e.target.value)}
                                rows={3}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="persona">Select Persona</Label>
                            <select
                                id="persona"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <option value="">Choose an author persona...</option>
                                <option value="dr-sarah">Dr. Sarah Mitchell (Dermatologist)</option>
                                <option value="tech-tom">Tech Bro Tom (Software Engineer)</option>
                                <option value="maria">Marketing Maven Maria (Strategist)</option>
                            </select>
                        </div>
                        <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                            <div className="flex items-start gap-3">
                                <Sparkles className="h-5 w-5 text-accent mt-0.5" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">AI-Powered EEAT</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Wrext will automatically inject experience, expertise, and trust signals
                                        based on your selected persona.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setNewContentOpen(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleCreateContent} disabled={!contentTitle.trim()}>
                            <Sparkles className="mr-2 h-4 w-4" />
                            Create & Start Writing
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
