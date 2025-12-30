"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Badge } from "@/components/ui/badge"
import {
    Globe,
    Sparkles,
    ArrowRight,
    CheckCircle2,
    Building2,
    Target,
    Zap,
    RefreshCw,
    UserCircle2
} from "lucide-react"
import { useWorkspaceStore, Workspace } from "@/lib/workspace-store"

export default function WorkspacesPage() {
    const router = useRouter()
    const { setActiveWorkspace } = useWorkspaceStore()
    const [url, setUrl] = useState("")
    const [isAnalyzing, setIsAnalyzing] = useState(false)
    const [step, setStep] = useState<"input" | "results">("input")
    const [analysisResults, setAnalysisResults] = useState<Workspace | null>(null)

    const handleAnalyze = () => {
        if (!url) return
        setIsAnalyzing(true)

        // Simulate deep website analysis
        setTimeout(() => {
            const domain = url.replace(/https?:\/\//, "").split("/")[0]
            const name = domain.split(".")[0].charAt(0).toUpperCase() + domain.split(".")[0].slice(1)

            const results: Workspace = {
                id: Math.random().toString(36).substr(2, 9),
                url: url,
                brandName: name || "My Brand",
                industry: "Health & Wellness",
                tone: "Professional, Empathetic, Trustworthy",
                description: `A leading authority in ${domain}, focused on providing high-quality solutions and evidence-based information to its community.`,
                assets: {
                    colors: ["#0D9488", "#111827", "#F9FAFB"],
                    fonts: ["Inter", "Playfair Display"]
                },
                personas: [
                    {
                        name: `Dr. ${name} Expert`,
                        title: "Lead Content Strategist",
                        expertise: ["Product Design", "Market Research", "Consumer Psychology"],
                        tone: "Authoritative yet accessible",
                        bio: `With over a decade of experience in the industry, Dr. ${name} Expert leads the brand's commitment to high-quality, trustworthy content.`
                    }
                ]
            }

            setAnalysisResults(results)
            setIsAnalyzing(false)
            setStep("results")
        }, 2500)
    }

    const handleConfirm = () => {
        if (analysisResults) {
            setActiveWorkspace(analysisResults)
            router.push("/dashboard")
        }
    }

    return (
        <div className="flex flex-1 flex-col h-screen overflow-hidden">
            <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-background">
                <SidebarTrigger className="-ml-1" />
                <h1 className="text-xl font-serif font-bold">Workspace Intelligence</h1>
            </header>

            <main className="flex-1 overflow-y-auto p-6 bg-muted/5">
                <div className="max-w-4xl mx-auto space-y-8 py-10">
                    {step === "input" && (
                        <div className="text-center space-y-12">
                            <div className="space-y-4">
                                <h2 className="text-4xl font-serif font-bold tracking-tight">Initialize Your Workspace</h2>
                                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                                    Connect your website and let Wrext extract your brand essence, personas, and authority signals.
                                </p>
                            </div>

                            <Card className="max-w-2xl mx-auto border-2 shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary animate-gradient-x" />
                                <CardContent className="p-8 space-y-6">
                                    <div className="space-y-2 text-left">
                                        <Label htmlFor="url" className="text-lg font-medium">Your Website URL</Label>
                                        <div className="flex gap-3">
                                            <div className="relative flex-1">
                                                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                                <Input
                                                    id="url"
                                                    placeholder="https://yourwebsite.com"
                                                    className="h-14 pl-10 text-lg shadow-inner border-2 focus-visible:ring-primary/20"
                                                    value={url}
                                                    onChange={(e) => setUrl(e.target.value)}
                                                />
                                            </div>
                                            <Button
                                                size="lg"
                                                className="h-14 px-8 text-lg font-bold shadow-lg hover:shadow-primary/20 transition-all"
                                                onClick={handleAnalyze}
                                                disabled={isAnalyzing || !url}
                                            >
                                                {isAnalyzing ? (
                                                    <>
                                                        <RefreshCw className="mr-2 h-5 w-5 animate-spin" />
                                                        Analyzing...
                                                    </>
                                                ) : (
                                                    <>
                                                        Let's Go
                                                        <ArrowRight className="ml-2 h-5 w-5" />
                                                    </>
                                                )}
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-3 gap-4 pt-4">
                                        {[
                                            { icon: Building2, label: "Brand Assets" },
                                            { icon: Target, label: "Personas" },
                                            { icon: Zap, label: "Authority" }
                                        ].map((item, i) => (
                                            <div key={i} className="flex flex-col items-center gap-2 p-4 rounded-xl bg-muted/30 border border-border/50">
                                                <item.icon className="h-6 w-6 text-primary" />
                                                <span className="text-xs font-semibold uppercase tracking-wider">{item.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            <p className="text-sm text-muted-foreground">
                                Wrext uses smart analysis to understand your industry, tone, and brand authority.
                            </p>
                        </div>
                    )}

                    {step === "results" && analysisResults && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <div className="flex justify-between items-end">
                                <div className="space-y-1">
                                    <Badge variant="outline" className="text-primary border-primary font-bold">Analysis Complete</Badge>
                                    <h2 className="text-3xl font-serif font-bold">Workspace Intelligence Profile</h2>
                                </div>
                                <Button onClick={() => setStep("input")} variant="ghost" size="sm" className="text-muted-foreground">
                                    <RefreshCw className="mr-2 h-4 w-4" />
                                    Re-analyze
                                </Button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <Card className="md:col-span-2 border-2 shadow-xl">
                                    <CardHeader className="border-b bg-muted/10">
                                        <CardTitle className="flex items-center gap-2">
                                            <Building2 className="h-5 w-5 text-primary" />
                                            Brand Identity
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-8 space-y-6">
                                        <div className="grid grid-cols-2 gap-8">
                                            <div className="space-y-1">
                                                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Brand Name</p>
                                                <p className="text-2xl font-serif font-bold">{analysisResults.brandName}</p>
                                            </div>
                                            <div className="space-y-1">
                                                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Industry</p>
                                                <p className="text-xl font-medium">{analysisResults.industry}</p>
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Extracted Tone</p>
                                            <p className="text-lg text-muted-foreground italic">"{analysisResults.tone}"</p>
                                        </div>

                                        <div className="space-y-2">
                                            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Brand description</p>
                                            <p className="text-muted-foreground leading-relaxed">{analysisResults.description}</p>
                                        </div>
                                    </CardContent>
                                </Card>

                                <div className="space-y-6">
                                    <Card className="border-2 shadow-lg">
                                        <CardHeader className="p-4 border-b bg-muted/5">
                                            <CardTitle className="text-sm font-bold flex items-center gap-2">
                                                <UserCircle2 className="h-4 w-4 text-accent" />
                                                Suggested Persona
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="p-4 space-y-4">
                                            <div className="flex items-start gap-3">
                                                <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
                                                    {analysisResults.personas[0].name.split(" ").map((n: string) => n[0]).join("")}
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="font-bold leading-none">{analysisResults.personas[0].name}</p>
                                                    <p className="text-xs text-muted-foreground">{analysisResults.personas[0].title}</p>
                                                </div>
                                            </div>
                                            <p className="text-xs text-muted-foreground line-clamp-3">{analysisResults.personas[0].bio}</p>
                                            <div className="flex flex-wrap gap-1">
                                                {analysisResults.personas[0].expertise.map((exp: string, i: number) => (
                                                    <Badge key={i} variant="secondary" className="text-[9px] uppercase tracking-tighter px-1.5 py-0">{exp}</Badge>
                                                ))}
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Button
                                        onClick={handleConfirm}
                                        className="w-full h-16 text-lg font-bold shadow-xl bg-primary hover:bg-primary/90"
                                    >
                                        Confirm & Setup
                                        <ArrowRight className="ml-2 h-5 w-5" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}
