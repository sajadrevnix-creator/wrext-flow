"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Search,
    Filter,
    MoreVertical,
    Edit,
    Trash2,
    Copy,
    ExternalLink,
    Calendar,
    User,
    TrendingUp,
    Clock,
    CheckCircle2,
    AlertCircle,
    Sparkles
} from "lucide-react"
import Link from "next/link"

// Sample content data
const contentItems = [
    {
        id: 1,
        title: "10 Best Practices for SEO in 2024",
        status: "published",
        persona: "Dr. Sarah Mitchell",
        trustScore: 92,
        wordCount: 2450,
        publishDate: "2024-12-24",
        platform: "WordPress",
        views: 1250,
        excerpt: "Search Engine Optimization continues to evolve rapidly, and staying ahead of the curve is essential...",
    },
    {
        id: 2,
        title: "Complete Guide to React Hooks",
        status: "published",
        persona: "Tech Bro Tom",
        trustScore: 88,
        wordCount: 3200,
        publishDate: "2024-12-22",
        platform: "WordPress",
        views: 2100,
        excerpt: "React Hooks revolutionized how we write React components. In this comprehensive guide...",
    },
    {
        id: 3,
        title: "Product Launch Strategy Guide",
        status: "eeat-review",
        persona: "Marketing Maven Maria",
        trustScore: 75,
        wordCount: 1800,
        publishDate: null,
        platform: null,
        views: 0,
        excerpt: "Launching a product successfully requires careful planning, market research, and execution...",
    },
    {
        id: 4,
        title: "Advanced TypeScript Patterns",
        status: "drafting",
        persona: "Tech Bro Tom",
        trustScore: 0,
        wordCount: 950,
        publishDate: null,
        platform: null,
        views: 0,
        excerpt: "TypeScript's type system is incredibly powerful. Let's explore advanced patterns...",
    },
    {
        id: 5,
        title: "Skincare Routine for Sensitive Skin",
        status: "scheduled",
        persona: "Dr. Sarah Mitchell",
        trustScore: 94,
        wordCount: 2100,
        publishDate: "2024-12-27",
        platform: "WordPress",
        views: 0,
        excerpt: "Sensitive skin requires special care and attention. As a dermatologist, I've seen...",
    },
    {
        id: 6,
        title: "Content Marketing ROI Analysis",
        status: "published",
        persona: "Marketing Maven Maria",
        trustScore: 90,
        wordCount: 2800,
        publishDate: "2024-12-20",
        platform: "Shopify",
        views: 890,
        excerpt: "Understanding the return on investment for your content marketing efforts is crucial...",
    },
]

const statusConfig = {
    published: { label: "Published", color: "bg-primary", icon: CheckCircle2 },
    "eeat-review": { label: "EEAT Review", color: "bg-accent", icon: Sparkles },
    drafting: { label: "Drafting", color: "bg-secondary", icon: Edit },
    scheduled: { label: "Scheduled", color: "bg-blue-500", icon: Clock },
    ideation: { label: "Ideation", color: "bg-gray-500", icon: AlertCircle },
}

export default function ContentLibraryPage() {
    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState<string>("all")

    const filteredContent = contentItems.filter((item) => {
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesStatus = statusFilter === "all" || item.status === statusFilter
        return matchesSearch && matchesStatus
    })

    const stats = {
        total: contentItems.length,
        published: contentItems.filter(i => i.status === "published").length,
        drafts: contentItems.filter(i => i.status === "drafting").length,
        review: contentItems.filter(i => i.status === "eeat-review").length,
    }

    return (
        <div className="flex flex-1 flex-col">
            {/* Header */}
            <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
                <SidebarTrigger className="-ml-1" />
                <div className="flex-1">
                    <h1 className="text-2xl font-serif font-bold">Content Library</h1>
                    <p className="text-sm text-muted-foreground">
                        {filteredContent.length} of {contentItems.length} articles
                    </p>
                </div>
                <Link href="/dashboard/writer">
                    <Button>
                        <Edit className="mr-2 h-4 w-4" />
                        New Article
                    </Button>
                </Link>
            </header>

            {/* Main Content */}
            <main className="flex-1 p-6 space-y-6">
                {/* Quick Stats */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setStatusFilter("all")}>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium text-muted-foreground">Total Articles</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold">{stats.total}</div>
                        </CardContent>
                    </Card>
                    <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setStatusFilter("published")}>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium text-muted-foreground">Published</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-primary">{stats.published}</div>
                        </CardContent>
                    </Card>
                    <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setStatusFilter("drafting")}>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium text-muted-foreground">Drafts</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-secondary">{stats.drafts}</div>
                        </CardContent>
                    </Card>
                    <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setStatusFilter("eeat-review")}>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium text-muted-foreground">In Review</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-accent">{stats.review}</div>
                        </CardContent>
                    </Card>
                </div>

                {/* Search and Filters */}
                <div className="flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search articles..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline">
                                <Filter className="mr-2 h-4 w-4" />
                                Filter: {statusFilter === "all" ? "All" : statusConfig[statusFilter as keyof typeof statusConfig]?.label}
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => setStatusFilter("all")}>
                                All Articles
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setStatusFilter("published")}>
                                Published
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setStatusFilter("drafting")}>
                                Drafting
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setStatusFilter("eeat-review")}>
                                EEAT Review
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setStatusFilter("scheduled")}>
                                Scheduled
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                {/* Content Grid */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {filteredContent.map((item) => {
                        const StatusIcon = statusConfig[item.status as keyof typeof statusConfig].icon
                        return (
                            <Card key={item.id} className="hover:shadow-lg transition-shadow group">
                                <CardHeader>
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="flex-1 min-w-0">
                                            <CardTitle className="font-serif text-lg line-clamp-2 group-hover:text-primary transition-colors">
                                                {item.title}
                                            </CardTitle>
                                            <CardDescription className="mt-2 line-clamp-2">
                                                {item.excerpt}
                                            </CardDescription>
                                        </div>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                                    <MoreVertical className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem>
                                                    <Edit className="mr-2 h-4 w-4" />
                                                    Edit
                                                </DropdownMenuItem>
                                                <DropdownMenuItem>
                                                    <Copy className="mr-2 h-4 w-4" />
                                                    Duplicate
                                                </DropdownMenuItem>
                                                {item.status === "published" && (
                                                    <DropdownMenuItem>
                                                        <ExternalLink className="mr-2 h-4 w-4" />
                                                        View Live
                                                    </DropdownMenuItem>
                                                )}
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem className="text-destructive">
                                                    <Trash2 className="mr-2 h-4 w-4" />
                                                    Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <Badge variant="secondary" className="gap-1">
                                            <StatusIcon className="h-3 w-3" />
                                            {statusConfig[item.status as keyof typeof statusConfig].label}
                                        </Badge>
                                        {item.platform && (
                                            <Badge variant="outline">{item.platform}</Badge>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <User className="h-4 w-4" />
                                        <span className="truncate">{item.persona}</span>
                                    </div>

                                    {item.trustScore > 0 && (
                                        <div className="flex items-center gap-2">
                                            <TrendingUp className="h-4 w-4 text-accent" />
                                            <span className="text-sm font-medium">Trust Score: {item.trustScore}%</span>
                                            <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-accent"
                                                    style={{ width: `${item.trustScore}%` }}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                                        <span>{item.wordCount.toLocaleString()} words</span>
                                        {item.publishDate && (
                                            <div className="flex items-center gap-1">
                                                <Calendar className="h-3 w-3" />
                                                {new Date(item.publishDate).toLocaleDateString()}
                                            </div>
                                        )}
                                    </div>

                                    {item.views > 0 && (
                                        <div className="text-xs text-muted-foreground">
                                            {item.views.toLocaleString()} views
                                        </div>
                                    )}
                                </CardContent>
                                <CardFooter className="border-t pt-4">
                                    <Link href="/dashboard/writer" className="w-full">
                                        <Button variant="outline" className="w-full">
                                            <Edit className="mr-2 h-4 w-4" />
                                            {item.status === "published" ? "Edit Article" : "Continue Writing"}
                                        </Button>
                                    </Link>
                                </CardFooter>
                            </Card>
                        )
                    })}
                </div>

                {filteredContent.length === 0 && (
                    <Card className="p-12">
                        <div className="text-center space-y-4">
                            <div className="flex justify-center">
                                <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                                    <Search className="h-8 w-8 text-muted-foreground" />
                                </div>
                            </div>
                            <div>
                                <h3 className="font-serif text-lg font-semibold">No articles found</h3>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Try adjusting your search or filter criteria
                                </p>
                            </div>
                            <Button variant="outline" onClick={() => { setSearchQuery(""); setStatusFilter("all") }}>
                                Clear Filters
                            </Button>
                        </div>
                    </Card>
                )}
            </main>
        </div>
    )
}
