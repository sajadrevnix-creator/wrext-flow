"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Plus, User, Sparkles, Edit, Trash2, X, Building2, Lightbulb } from "lucide-react"
import { useWorkspaceStore } from "@/lib/workspace-store"

// Sample persona data
const initialPersonas = [
    {
        id: 1,
        name: "Dr. Sarah Mitchell",
        title: "Board-Certified Dermatologist",
        expertise: ["Dermatology", "Skincare", "Medical Research"],
        tone: "Professional, Empathetic, Evidence-based",
        bio: "Board-certified dermatologist with 15+ years of experience treating skin conditions and researching innovative skincare solutions.",
        linkedIn: "https://linkedin.com/in/sarahmitchell",
        avatar: "SM",
        color: "bg-primary",
        articlesCount: 12,
    },
    {
        id: 2,
        name: "Tech Bro Tom",
        title: "Senior Software Engineer",
        expertise: ["JavaScript", "React", "Cloud Architecture"],
        tone: "Casual, Enthusiastic, Technical",
        bio: "Full-stack developer passionate about building scalable web applications and sharing knowledge with the dev community.",
        linkedIn: "https://linkedin.com/in/tomtech",
        avatar: "TT",
        color: "bg-secondary",
        articlesCount: 8,
    },
    {
        id: 3,
        name: "Marketing Maven Maria",
        title: "Digital Marketing Strategist",
        expertise: ["SEO", "Content Strategy", "Analytics"],
        tone: "Engaging, Data-driven, Creative",
        bio: "Digital marketing expert helping brands grow through strategic content and data-driven campaigns.",
        linkedIn: "https://linkedin.com/in/mariamaven",
        avatar: "MM",
        color: "bg-accent",
        articlesCount: 15,
    },
]

type Persona = typeof initialPersonas[0]

export default function PersonasPage() {
    const { activeWorkspace, isActive } = useWorkspaceStore()
    const [personas, setPersonas] = useState(initialPersonas)
    const [createDialogOpen, setCreateDialogOpen] = useState(false)
    const [editDialogOpen, setEditDialogOpen] = useState(false)
    const [aiDialogOpen, setAiDialogOpen] = useState(false)
    const [currentPersona, setCurrentPersona] = useState<Persona | null>(null)

    // Form state
    const [formData, setFormData] = useState({
        name: "",
        title: "",
        expertise: [] as string[],
        tone: "",
        bio: "",
        linkedIn: "",
    })
    const [expertiseInput, setExpertiseInput] = useState("")

    const resetForm = () => {
        setFormData({
            name: "",
            title: "",
            expertise: [],
            tone: "",
            bio: "",
            linkedIn: "",
        })
        setExpertiseInput("")
    }

    const handleCreatePersona = () => {
        const newPersona: Persona = {
            id: personas.length + 1,
            ...formData,
            avatar: formData.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2),
            color: ["bg-primary", "bg-secondary", "bg-accent"][personas.length % 3],
            articlesCount: 0,
        }
        setPersonas([...personas, newPersona])
        setCreateDialogOpen(false)
        resetForm()
    }

    const handleEditPersona = () => {
        if (!currentPersona) return
        setPersonas(personas.map(p =>
            p.id === currentPersona.id
                ? { ...p, ...formData }
                : p
        ))
        setEditDialogOpen(false)
        setCurrentPersona(null)
        resetForm()
    }

    const handleDeletePersona = (id: number) => {
        if (confirm("Are you sure you want to delete this persona?")) {
            setPersonas(personas.filter(p => p.id !== id))
        }
    }

    const openEditDialog = (persona: Persona) => {
        setCurrentPersona(persona)
        setFormData({
            name: persona.name,
            title: persona.title,
            expertise: persona.expertise,
            tone: persona.tone,
            bio: persona.bio,
            linkedIn: persona.linkedIn,
        })
        setEditDialogOpen(true)
    }

    const addExpertise = () => {
        if (expertiseInput.trim() && !formData.expertise.includes(expertiseInput.trim())) {
            setFormData({ ...formData, expertise: [...formData.expertise, expertiseInput.trim()] })
            setExpertiseInput("")
        }
    }

    const removeExpertise = (skill: string) => {
        setFormData({ ...formData, expertise: formData.expertise.filter(s => s !== skill) })
    }

    const PersonaForm = () => (
        <div className="grid gap-4 py-4">
            <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                    id="name"
                    placeholder="e.g., Dr. Sarah Mitchell"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="title">Professional Title *</Label>
                <Input
                    id="title"
                    placeholder="e.g., Board-Certified Dermatologist"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="expertise">Areas of Expertise</Label>
                <div className="flex gap-2">
                    <Input
                        id="expertise"
                        placeholder="Add expertise tag"
                        value={expertiseInput}
                        onChange={(e) => setExpertiseInput(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addExpertise())}
                    />
                    <Button type="button" onClick={addExpertise} variant="outline">
                        Add
                    </Button>
                </div>
                {formData.expertise.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                        {formData.expertise.map((skill) => (
                            <Badge key={skill} variant="secondary" className="gap-1">
                                {skill}
                                <button
                                    onClick={() => removeExpertise(skill)}
                                    className="ml-1 hover:text-destructive"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </Badge>
                        ))}
                    </div>
                )}
            </div>

            <div className="space-y-2">
                <Label htmlFor="tone">Tone of Voice</Label>
                <Input
                    id="tone"
                    placeholder="e.g., Professional, Empathetic, Evidence-based"
                    value={formData.tone}
                    onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                    id="bio"
                    placeholder="Brief professional biography..."
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    rows={3}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="linkedin">LinkedIn URL (Optional)</Label>
                <Input
                    id="linkedin"
                    placeholder="https://linkedin.com/in/username"
                    value={formData.linkedIn}
                    onChange={(e) => setFormData({ ...formData, linkedIn: e.target.value })}
                />
            </div>

            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                <div className="flex items-start gap-3">
                    <Sparkles className="h-5 w-5 text-accent mt-0.5" />
                    <div className="flex-1">
                        <p className="text-sm font-medium">EEAT Optimization</p>
                        <p className="text-xs text-muted-foreground mt-1">
                            This persona will be used to inject authentic experience and expertise into your content,
                            improving trust signals for search engines.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )

    return (
        <div className="flex flex-1 flex-col">
            {/* Header */}
            <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
                <SidebarTrigger className="-ml-1" />
                <div className="flex-1">
                    <h1 className="text-2xl font-serif font-bold">Persona Forge</h1>
                    <p className="text-sm text-muted-foreground">
                        {personas.length} {personas.length === 1 ? 'persona' : 'personas'} created
                    </p>
                </div>
                {isActive && (
                    <div className="hidden md:flex flex-col items-end mr-4 text-right">
                        <span className="text-xs font-bold uppercase tracking-widest text-primary">{activeWorkspace?.brandName}</span>
                        <span className="text-[10px] text-muted-foreground">{activeWorkspace?.industry}</span>
                    </div>
                )}
                <Button onClick={() => setCreateDialogOpen(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Persona
                </Button>
                <Button variant="outline" onClick={() => setAiDialogOpen(true)}>
                    <Sparkles className="mr-2 h-4 w-4" />
                    AI Generate
                </Button>
            </header>

            {/* Main Content */}
            <main className="flex-1 p-6 space-y-6">
                {isActive && activeWorkspace?.personas && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-500">
                        <div className="flex items-center gap-2">
                            <Lightbulb className="h-5 w-5 text-accent" />
                            <h3 className="text-lg font-serif font-bold text-accent-foreground">Workspace Recommendations</h3>
                        </div>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {activeWorkspace.personas.map((suggested, idx) => (
                                <Card key={idx} className="border-accent/30 bg-accent/5 relative overflow-hidden group hover:border-accent/50 transition-all">
                                    <div className="absolute top-0 right-0 p-2">
                                        <Badge variant="outline" className="bg-accent/10 border-accent/20 text-accent text-[10px] font-bold">SUGGESTED</Badge>
                                    </div>
                                    <CardHeader>
                                        <CardTitle className="text-lg font-serif">{suggested.name}</CardTitle>
                                        <CardDescription>{suggested.title}</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">{suggested.bio}</p>
                                        <div className="flex flex-wrap gap-1">
                                            {suggested.expertise.map((skill: string) => (
                                                <Badge key={skill} variant="secondary" className="text-[10px] uppercase tracking-tighter px-1.5 py-0">{skill}</Badge>
                                            ))}
                                        </div>
                                    </CardContent>
                                    <CardFooter>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="w-full border-accent/30 hover:bg-accent/10 hover:text-accent transition-all font-semibold"
                                            onClick={() => {
                                                setFormData({
                                                    name: suggested.name,
                                                    title: suggested.title,
                                                    expertise: suggested.expertise,
                                                    tone: suggested.tone,
                                                    bio: suggested.bio,
                                                    linkedIn: ""
                                                })
                                                setCreateDialogOpen(true)
                                            }}
                                        >
                                            <Plus className="mr-2 h-3 w-3" />
                                            Import to Forge
                                        </Button>
                                    </CardFooter>
                                </Card>
                            ))}
                        </div>
                    </div>
                )}

                {/* Info Card */}
                <Card className="border-accent/50 bg-accent/5">
                    <CardHeader>
                        <CardTitle className="font-serif flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-accent" />
                            Why Personas Matter
                        </CardTitle>
                        <CardDescription>
                            Before writing a single word, define <strong>who</strong> is writing.
                            Personas inject authentic experience, expertise, and authority into your content,
                            making it more trustworthy and valuable to readers and search engines alike.
                        </CardDescription>
                    </CardHeader>
                </Card>

                {/* Personas Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {personas.map((persona) => (
                        <Card key={persona.id} className="hover:shadow-lg transition-shadow group">
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${persona.color} text-white font-bold text-lg`}>
                                        {persona.avatar}
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => openEditDialog(persona)}
                                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <Edit className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => handleDeletePersona(persona.id)}
                                            className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                                <CardTitle className="font-serif mt-4">{persona.name}</CardTitle>
                                <CardDescription>{persona.title}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <p className="text-sm font-medium mb-2">Expertise</p>
                                    <div className="flex flex-wrap gap-2">
                                        {persona.expertise.map((skill) => (
                                            <Badge key={skill} variant="secondary">
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm font-medium mb-1">Tone of Voice</p>
                                    <p className="text-sm text-muted-foreground">{persona.tone}</p>
                                </div>
                            </CardContent>
                            <CardFooter className="border-t pt-4">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <User className="h-4 w-4" />
                                    <span>{persona.articlesCount} articles written</span>
                                </div>
                            </CardFooter>
                        </Card>
                    ))}

                    {/* Add New Card */}
                    <Card
                        className="border-dashed hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer"
                        onClick={() => setCreateDialogOpen(true)}
                    >
                        <CardContent className="flex flex-col items-center justify-center h-full min-h-[300px] gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-dashed border-primary">
                                <Plus className="h-6 w-6 text-primary" />
                            </div>
                            <div className="text-center">
                                <p className="font-medium">Create New Persona</p>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Add a new author profile
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>

            {/* Create Persona Dialog */}
            <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
                <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="font-serif text-2xl">Create New Persona</DialogTitle>
                        <DialogDescription>
                            Define a new author persona to enhance your content's EEAT signals
                        </DialogDescription>
                    </DialogHeader>
                    <PersonaForm />
                    <DialogFooter>
                        <Button variant="outline" onClick={() => { setCreateDialogOpen(false); resetForm() }}>
                            Cancel
                        </Button>
                        <Button
                            onClick={handleCreatePersona}
                            disabled={!formData.name.trim() || !formData.title.trim()}
                        >
                            <Sparkles className="mr-2 h-4 w-4" />
                            Create Persona
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Edit Persona Dialog */}
            <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
                <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="font-serif text-2xl">Edit Persona</DialogTitle>
                        <DialogDescription>
                            Update {currentPersona?.name}'s profile information
                        </DialogDescription>
                    </DialogHeader>
                    <PersonaForm />
                    <DialogFooter>
                        <Button variant="outline" onClick={() => { setEditDialogOpen(false); setCurrentPersona(null); resetForm() }}>
                            Cancel
                        </Button>
                        <Button
                            onClick={handleEditPersona}
                            disabled={!formData.name.trim() || !formData.title.trim()}
                        >
                            Save Changes
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* AI Generate Dialog */}
            <Dialog open={aiDialogOpen} onOpenChange={setAiDialogOpen}>
                <DialogContent className="sm:max-w-[525px]">
                    <DialogHeader>
                        <DialogTitle className="font-serif text-2xl flex items-center gap-2">
                            <Sparkles className="h-6 w-6 text-accent" />
                            AI Persona Generator
                        </DialogTitle>
                        <DialogDescription>
                            Let AI create a realistic author profile based on your niche
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="niche">Your Content Niche</Label>
                            <Input
                                id="niche"
                                placeholder="e.g., Health & Wellness, Technology, Finance"
                                defaultValue={isActive ? activeWorkspace?.industry : ""}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="focus">Specific Focus (Optional)</Label>
                            <Textarea
                                id="focus"
                                placeholder="e.g., Skincare for sensitive skin, React development, Personal finance for millennials"
                                defaultValue={isActive ? activeWorkspace?.description : ""}
                                rows={3}
                            />
                        </div>
                        <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                            <div className="flex items-start gap-3">
                                <Sparkles className="h-5 w-5 text-accent mt-0.5" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">How it works</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Our AI will analyze your niche and generate a persona with appropriate credentials,
                                        expertise, and tone of voice to maximize EEAT signals.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setAiDialogOpen(false)}>
                            Cancel
                        </Button>
                        <Button>
                            <Sparkles className="mr-2 h-4 w-4" />
                            Generate Persona
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
