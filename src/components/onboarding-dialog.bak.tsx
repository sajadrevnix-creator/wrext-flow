"use client"

import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
    FileText,
} from "lucide-react"
import { useOnboarding } from "@/hooks/use-onboarding"
import { useRouter } from "next/navigation"

export function OnboardingDialog() {
    const router = useRouter()
    const {
        isOpen,
        currentStep,
        personaData,
        selectedIntegration,
        setPersonaData,
        setSelectedIntegration,
        nextStep,
        previousStep,
        skipOnboarding,
        completeOnboarding,
    } = useOnboarding()

    const [personaForm, setPersonaForm] = useState({
        name: "",
        title: "",
        expertise: "",
    })

    const handleComplete = () => {
        // Save persona data if provided
        if (personaForm.name || personaForm.title) {
            setPersonaData({
                name: personaForm.name,
                title: personaForm.title,
                expertise: [], // Could be expanded later
            })
        }
        completeOnboarding()
        // Navigate to writer page to create first content
        router.push("/dashboard/writer")
    }

    const totalSteps = 2

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && skipOnboarding()}>
            <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto p-0 gap-0">
                {/* Progress Bar */}
                <div className="h-1 bg-muted">
                    <div
                        className="h-full bg-primary transition-all duration-500 ease-out"
                        style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
                    />
                </div>

                {/* Skip Button */}
                <div className="absolute top-4 right-4 z-10">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={skipOnboarding}
                        className="h-8 w-8 rounded-full"
                    >
                        <X className="h-4 w-4" />
                    </Button>
                </div>

                {/* Step Content */}
                <div className="p-8">
                    {/* Step 0: Welcome */}
                    {currentStep === 0 && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="text-center space-y-4">
                                <div className="flex justify-center">
                                    <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
                                        <Sparkles className="h-10 w-10 text-primary" />
                                    </div>
                                </div>
                                <div>
                                    <h2 className="text-3xl font-serif font-bold">Welcome to Wrext</h2>
                                    <p className="text-muted-foreground mt-2">
                                        Content that Ranks. AI that Cares.
                                    </p>
                                </div>
                            </div>

                            <div className="grid gap-4 md:grid-cols-3">
                                <Card className="border-primary/20 bg-primary/5">
                                    <CardHeader className="pb-3">
                                        <div className="flex justify-center mb-2">
                                            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                                <TrendingUp className="h-6 w-6 text-primary" />
                                            </div>
                                        </div>
                                        <CardTitle className="text-center text-base">EEAT Optimized</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-center text-muted-foreground">
                                            AI-powered content with authentic experience and expertise signals
                                        </p>
                                    </CardContent>
                                </Card>

                                <Card className="border-accent/20 bg-accent/5">
                                    <CardHeader className="pb-3">
                                        <div className="flex justify-center mb-2">
                                            <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                                                <User className="h-6 w-6 text-accent" />
                                            </div>
                                        </div>
                                        <CardTitle className="text-center text-base">Persona-Driven</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-center text-muted-foreground">
                                            Create authentic author personas that build trust and authority
                                        </p>
                                    </CardContent>
                                </Card>

                                <Card className="border-secondary/20 bg-secondary/5">
                                    <CardHeader className="pb-3">
                                        <div className="flex justify-center mb-2">
                                            <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                                                <Zap className="h-6 w-6 text-secondary" />
                                            </div>
                                        </div>
                                        <CardTitle className="text-center text-base">Auto-Publish</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-center text-muted-foreground">
                                            Seamlessly publish to WordPress, Shopify, and more platforms
                                        </p>
                                    </CardContent>
                                </Card>
                            </div>

                            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                                <div className="flex items-start gap-3">
                                    <Rocket className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                                    <div>
                                        <p className="text-sm font-medium">Let's get you started in under 2 minutes!</p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            We'll help you create your first persona and optionally connect a publishing platform.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between items-center pt-4">
                                <Button variant="ghost" onClick={skipOnboarding}>
                                    Skip for now
                                </Button>
                                <Button onClick={nextStep} size="lg">
                                    Get Started
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Step 1: Create Persona (Optional) */}
                    {currentStep === 1 && (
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

                            <div className="space-y-4">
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
                                    <Button onClick={handleComplete} size="lg">
                                        Complete Setup
                                        <Sparkles className="ml-2 h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step Indicator */}
                    <div className="flex justify-center gap-2 mt-8">
                        {Array.from({ length: totalSteps }).map((_, index) => (
                            <div
                                key={index}
                                className={`h-2 rounded-full transition-all duration-300 ${index === currentStep
                                    ? "w-8 bg-primary"
                                    : index < currentStep
                                        ? "w-2 bg-primary/50"
                                        : "w-2 bg-muted"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
