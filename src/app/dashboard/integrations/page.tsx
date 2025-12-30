import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CheckCircle2, Plus, Settings, Zap } from "lucide-react"

const integrations = [
    {
        id: "wordpress",
        name: "WordPress",
        description: "Publish content directly to your WordPress site",
        icon: "📝",
        color: "bg-blue-500",
        connected: true,
        sites: 2,
    },
    {
        id: "shopify",
        name: "Shopify",
        description: "Sync product descriptions and blog posts",
        icon: "🛍️",
        color: "bg-green-500",
        connected: true,
        sites: 1,
    },
    {
        id: "webflow",
        name: "Webflow",
        description: "Push content to your Webflow CMS",
        icon: "🌊",
        color: "bg-purple-500",
        connected: false,
        sites: 0,
    },
    {
        id: "medium",
        name: "Medium",
        description: "Cross-post your articles to Medium",
        icon: "📰",
        color: "bg-gray-500",
        connected: false,
        sites: 0,
    },
]

export default function IntegrationsPage() {
    return (
        <div className="flex flex-1 flex-col">
            {/* Header */}
            <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
                <SidebarTrigger className="-ml-1" />
                <div className="flex-1">
                    <h1 className="text-2xl font-serif font-bold">Integrations</h1>
                    <p className="text-sm text-muted-foreground">
                        Connect your favorite platforms for seamless publishing
                    </p>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 p-6 space-y-6">
                {/* Connected Integrations */}
                <div>
                    <h2 className="text-lg font-serif font-semibold mb-4">Connected Platforms</h2>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {integrations
                            .filter((integration) => integration.connected)
                            .map((integration) => (
                                <Card key={integration.id} className="relative">
                                    <div className="absolute top-4 right-4">
                                        <CheckCircle2 className="h-5 w-5 text-primary" />
                                    </div>
                                    <CardHeader>
                                        <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${integration.color} text-white text-2xl mb-2`}>
                                            {integration.icon}
                                        </div>
                                        <CardTitle className="font-serif">{integration.name}</CardTitle>
                                        <CardDescription>{integration.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex items-center gap-2">
                                            <Badge variant="secondary">
                                                {integration.sites} {integration.sites === 1 ? 'site' : 'sites'} connected
                                            </Badge>
                                        </div>
                                    </CardContent>
                                    <CardFooter className="gap-2">
                                        <Button variant="outline" size="sm" className="flex-1">
                                            <Settings className="mr-2 h-4 w-4" />
                                            Configure
                                        </Button>
                                        <Button variant="outline" size="sm" className="flex-1">
                                            <Plus className="mr-2 h-4 w-4" />
                                            Add Site
                                        </Button>
                                    </CardFooter>
                                </Card>
                            ))}
                    </div>
                </div>

                {/* Available Integrations */}
                <div>
                    <h2 className="text-lg font-serif font-semibold mb-4">Available Integrations</h2>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {integrations
                            .filter((integration) => !integration.connected)
                            .map((integration) => (
                                <Card key={integration.id}>
                                    <CardHeader>
                                        <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${integration.color} text-white text-2xl mb-2`}>
                                            {integration.icon}
                                        </div>
                                        <CardTitle className="font-serif">{integration.name}</CardTitle>
                                        <CardDescription>{integration.description}</CardDescription>
                                    </CardHeader>
                                    <CardFooter>
                                        <Button className="w-full">
                                            <Zap className="mr-2 h-4 w-4" />
                                            Connect {integration.name}
                                        </Button>
                                    </CardFooter>
                                </Card>
                            ))}
                    </div>
                </div>

                {/* WordPress Configuration Example */}
                <Card>
                    <CardHeader>
                        <CardTitle className="font-serif">WordPress Configuration</CardTitle>
                        <CardDescription>
                            Configure how Wrext publishes to your WordPress sites
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="wp-site">WordPress Site URL</Label>
                            <Input
                                id="wp-site"
                                placeholder="https://yourblog.com"
                                defaultValue="https://myblog.com"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="wp-status">Default Post Status</Label>
                            <select
                                id="wp-status"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <option value="draft">Draft</option>
                                <option value="publish">Publish Immediately</option>
                                <option value="pending">Pending Review</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="wp-category">Default Category</Label>
                            <Input
                                id="wp-category"
                                placeholder="SEO Tips"
                                defaultValue="Blog"
                            />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button>Save Configuration</Button>
                    </CardFooter>
                </Card>

                {/* Publishing Stats */}
                <Card>
                    <CardHeader>
                        <CardTitle className="font-serif">Publishing Statistics</CardTitle>
                        <CardDescription>
                            Your auto-publish success rate across all platforms
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-3">
                            <div className="space-y-2">
                                <div className="text-sm font-medium text-muted-foreground">Total Published</div>
                                <div className="text-3xl font-bold">247</div>
                                <p className="text-xs text-muted-foreground">Last 30 days</p>
                            </div>
                            <div className="space-y-2">
                                <div className="text-sm font-medium text-muted-foreground">Success Rate</div>
                                <div className="text-3xl font-bold text-primary">98.4%</div>
                                <p className="text-xs text-muted-foreground">Across all platforms</p>
                            </div>
                            <div className="space-y-2">
                                <div className="text-sm font-medium text-muted-foreground">Failed Publishes</div>
                                <div className="text-3xl font-bold text-destructive">4</div>
                                <p className="text-xs text-muted-foreground">Requires attention</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    )
}
