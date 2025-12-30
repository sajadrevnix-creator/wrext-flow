"use client"

import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import {
    Sparkles,
    User,
    Zap,
    ArrowRight,
    ArrowLeft,
    X,
    CheckCircle2,
    Rocket,
    TrendingUp,
    Globe,
    RefreshCw,
    Building2,
    Target,
    UserCircle2
} from "lucide-react"
import { useOnboarding } from "@/hooks/use-onboarding"
import { useRouter } from "next/navigation"
import { useWorkspaceStore, Workspace } from "@/lib/workspace-store"

export function OnboardingDialog() {
    const router = useRouter()
    const { setActiveWorkspace } = useWorkspaceStore()
    const {
        isOpen,
        currentStep,
        onboardingPath,
        workspaceData,
        setOnboardingPath,
        setPersonaData,
        setWorkspaceData,
        nextStep,
        previousStep,
        skipOnboarding,
        completeOnboarding,
    } = useOnboarding()

    const [url, setUrl] = useState("")
    const [isAnalyzing, setIsAnalyzing] = useState(false)
    const [personaForm, setPersonaForm] = useState({
        name: "",
        title: "",
        expertise: "",
    })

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

            setWorkspaceData(results)
            setIsAnalyzing(false)
            nextStep()
        }, 2000)
    }

    const handleComplete = () => {
        if (onboardingPath === "workspace" && workspaceData) {
            setActiveWorkspace(workspaceData)
        } else if (onboardingPath === "persona" && (personaForm.name || personaForm.title)) {
            setPersonaData({
                name: personaForm.name,
                title: personaForm.title,
                expertise: personaForm.expertise.split(",").map(i => i.trim()),
            })
        }
        completeOnboarding()
        router.push("/dashboard/writer")
    }

    const totalSteps = 4

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && skipOnboarding()}>
            <DialogContent className="sm:max-w-[700px] max-h-[95vh] overflow-y-auto p-0 gap-0 border-none shadow-2xl">
                {/* Progress Bar */}
                <div className="h-1.5 bg-muted">
                    <div
                        className="h-full bg-primary transition-all duration-700 ease-in-out"
                        style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
                    />
                </div>

                {/* Skip Button */}
                <div className="absolute top-4 right-4 z-10">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={skipOnboarding}
                        className="h-8 w-8 rounded-full hover:bg-muted/80"
                    >
                        <X className="h-4 w-4" />
                    </Button>
                </div>

                {/* Step Content */}
                <div className="p-10">
                    {/* Step 0: Welcome */}
                    {currentStep === 0 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="text-center space-y-4">
                                <div className="flex justify-center">
                                    <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
                                        <Sparkles className="h-12 w-12 text-primary" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <h2 className="text-4xl font-serif font-bold tracking-tight">Welcome to Wrext</h2>
                                    <p className="text-xl text-muted-foreground font-medium italic underline underline-offset-8 decoration-primary/20">
                                        Content that Ranks. AI that Cares.
                                    </p>
                                </div>
                            </div>

                            <div className="grid gap-6 md:grid-cols-3">
                                {[
                                    { icon: TrendingUp, title: "EEAT Ready", desc: "Expertise-led content that search engines trust.", color: "primary" },
                                    { icon: User, title: "Persona First", desc: "Build authority through authentic author profiles.", color: "accent" },
                                    { icon: Zap, title: "Auto-Pilot", desc: "One-click publishing to your favorite platforms.", color: "secondary" }
                                ].map((item, i) => (
                                    <Card key={i} className={`border-${item.color}/20 bg-${item.color}/5 hover:scale-105 transition-transform`}>
                                        <CardHeader className="pb-3 text-center">
                                            <div className="flex justify-center mb-2">
                                                <div className={`h-12 w-12 rounded-lg bg-${item.color}/10 flex items-center justify-center`}>
                                                    <item.icon className={`h-6 w-6 text-${item.color}`} />
                                                </div>
                                            </div>
                                            <CardTitle className="text-base">{item.title}</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-xs text-center text-muted-foreground font-medium leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>

                            <div className="flex justify-between items-center pt-6">
                                <Button variant="ghost" onClick={skipOnboarding} className="text-muted-foreground">
                                    Skip setup
                                </Button>
                                <Button onClick={nextStep} size="lg" className="px-10 h-14 text-lg font-bold shadow-xl shadow-primary/20">
                                    Begin Journey
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Step 1: Choice Path */}
                    {currentStep === 1 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="text-center space-y-2">
                                <h2 className="text-3xl font-serif font-bold">How should we start?</h2>
                                <p className="text-muted-foreground">Choose the foundation for your content strategy.</p>
                            </div>

                            <div className="grid gap-6 md:grid-cols-2">
                                <Card
                                    className={`cursor-pointer hover:border-primary transition-all border-2 ${onboardingPath === "workspace" ? "border-primary bg-primary/5" : "border-border"}`}
                                    onClick={() => setOnboardingPath("workspace")}
                                >
                                    <CardHeader>
                                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                                            <Globe className="h-6 w-6 text-primary" />
                                        </div>
                                        <CardTitle>Analyze Website</CardTitle>
                                        <CardDescription>We'll extract your brand identity and suggest personas automatically.</CardDescription>
                                    </CardHeader>
                                </Card>

                                <Card
                                    className={`cursor-pointer hover:border-accent transition-all border-2 ${onboardingPath === "persona" ? "border-accent bg-accent/5" : "border-border"}`}
                                    onClick={() => setOnboardingPath("persona")}
                                >
                                    <CardHeader>
                                        <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-2">
                                            <UserCircle2 className="h-6 w-6 text-accent" />
                                        </div>
                                        <CardTitle>Manual Persona</CardTitle>
                                        <CardDescription>Directly create your first author profile from scratch.</CardDescription>
                                    </CardHeader>
                                </Card>
                            </div>

                            <div className="flex justify-between items-center pt-4">
                                <Button variant="ghost" onClick={previousStep}>
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Back
                                </Button>
                                <Button onClick={nextStep} size="lg" className="px-8">
                                    Continue
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Task Execution */}
                    {currentStep === 2 && onboardingPath === "workspace" && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="text-center space-y-2">
                                <h2 className="text-3xl font-serif font-bold">Workspace Intelligence</h2>
                                <p className="text-muted-foreground">Enter your website URL to extract authority signals.</p>
                            </div>

                            <div className="space-y-4 max-w-md mx-auto">
                                <div className="space-y-2">
                                    <Label htmlFor="url">Website URL</Label>
                                    <div className="relative">
                                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="url"
                                            placeholder="https://yourbrand.com"
                                            className="pl-10"
                                            value={url}
                                            onChange={(e) => setUrl(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <Button
                                    className="w-full h-12"
                                    onClick={handleAnalyze}
                                    disabled={isAnalyzing || !url}
                                >
                                    {isAnalyzing ? (
                                        <>
                                            <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                                            Analyzing Website...
                                        </>
                                    ) : (
                                        <>
                                            Start Analysis
                                            <Sparkles className="ml-2 h-4 w-4" />
                                        </>
                                    )}
                                </Button>
                            </div>

                            <div className="flex justify-start pt-4">
                                <Button variant="ghost" onClick={previousStep}>
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Back
                                </Button>
                            </div>
                        </div>
                    )}

                    {currentStep === 2 && onboardingPath === "persona" && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="text-center space-y-2">
                                <div className="flex justify-center">
                                    <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center">
                                        <User className="h-8 w-8 text-accent" />
                                    </div>
                                </div>
                                <h2 className="text-2xl font-serif font-bold">Add Author Persona (Optional)</h2>
                                <p className="text-muted-foreground">
                                    Boost EEAT signals by defining who's writing your content
                                </p>
                            </div>

                            <div className="space-y-4 max-w-md mx-auto">
                                <div className="space-y-2">
                                    <Label htmlFor="persona-name">Full Name</Label>
                                    <Input
                                        id="persona-name"
                                        placeholder="e.g., Dr. Sarah Mitchell"
                                        value={personaForm.name}
                                        onChange={(e) => setPersonaForm({ ...personaForm, name: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="persona-title">Professional Title</Label>
                                    <Input
                                        id="persona-title"
                                        placeholder="e.g., Board-Certified Dermatologist"
                                        value={personaForm.title}
                                        onChange={(e) => setPersonaForm({ ...personaForm, title: e.target.value })}
                                    />
                                </div>

                                <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                                    <div className="flex items-start gap-3">
                                        <Sparkles className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                                        <div>
                                            <p className="text-sm font-medium">Boost your content authority</p>
                                            <p className="text-xs text-muted-foreground mt-1">
                                                Personas inject authentic expertise and experience signals into your content.
                                                You can always add this later from the Persona Forge.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between items-center pt-4">
                                <Button variant="ghost" onClick={previousStep}>
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Back
                                </Button>
                                <div className="flex gap-2">
                                    <Button variant="outline" onClick={handleComplete}>
                                        Skip & Start Creating
                                    </Button>
                                    <Button onClick={handleComplete} size="lg" className="shadow-xl shadow-primary/20">
                                        Complete Setup
                                        <Sparkles className="ml-2 h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Result Preview (Workspace Only) */}
                    {currentStep === 3 && onboardingPath === "workspace" && workspaceData && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="text-center space-y-2">
                                <h2 className="text-3xl font-serif font-bold">Magic Found!</h2>
                                <p className="text-muted-foreground">We've extracted your brand authority signals.</p>
                            </div>

                            <div className="grid gap-6 md:grid-cols-2">
                                <Card className="border-2 border-primary/20 bg-primary/5">
                                    <CardHeader className="p-4 border-b">
                                        <CardTitle className="text-sm font-bold flex items-center gap-2">
                                            <Building2 className="h-4 w-4 text-primary" />
                                            Brand Focus
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-4 space-y-2">
                                        <div>
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Name</p>
                                            <p className="font-serif font-bold text-lg">{workspaceData.brandName}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Industry</p>
                                            <p className="text-sm">{workspaceData.industry}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Tone</p>
                                            <p className="text-xs text-muted-foreground italic line-clamp-2">{workspaceData.tone}</p>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="border-2 border-accent/20 bg-accent/5">
                                    <CardHeader className="p-4 border-b">
                                        <CardTitle className="text-sm font-bold flex items-center gap-2">
                                            <Target className="h-4 w-4 text-accent" />
                                            Expert Recommendation
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-4 space-y-3">
                                        <div className="flex items-center gap-2">
                                            <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center text-[10px] font-bold">EX</div>
                                            <div className="leading-tight">
                                                <p className="text-sm font-bold">{workspaceData.personas[0].name}</p>
                                                <p className="text-[10px] text-muted-foreground">{workspaceData.personas[0].title}</p>
                                            </div>
                                        </div>
                                        <div className="flex flex-wrap gap-1">
                                            {workspaceData.personas[0].expertise.slice(0, 2).map((exp: string, i: number) => (
                                                <Badge key={i} variant="secondary" className="text-[8px] uppercase tracking-tighter">{exp}</Badge>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            <div className="flex justify-between items-center pt-4">
                                <Button variant="ghost" onClick={previousStep}>
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Back
                                </Button>
                                <Button onClick={handleComplete} size="lg" className="px-10 shadow-xl shadow-primary/20">
                                    Confirm & Write
                                    <CheckCircle2 className="ml-2 h-5 w-5" />
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Step Indicator */}
                    <div className="flex justify-center gap-2 mt-10">
                        {Array.from({ length: totalSteps }).map((_, index) => (
                            <div
                                key={index}
                                className={`h-2 rounded-full transition-all duration-300 ${index === currentStep
                                    ? "w-10 bg-primary"
                                    : index < currentStep
                                        ? "w-2 bg-primary/40"
                                        : "w-2 bg-muted-foreground/20"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </DialogContent>
        </Dialog >
    )
}
