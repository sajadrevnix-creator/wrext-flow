import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Workspace {
    id: string
    url: string
    brandName: string
    industry: string
    tone: string
    description: string
    assets: {
        logo?: string
        colors: string[]
        fonts: string[]
    }
    personas: any[]
}

interface WorkspaceState {
    activeWorkspace: Workspace | null
    isActive: boolean
    setActiveWorkspace: (workspace: Workspace) => void
    clearActiveWorkspace: () => void
}

export const useWorkspaceStore = create<WorkspaceState>()(
    persist(
        (set) => ({
            activeWorkspace: null,
            isActive: false,
            setActiveWorkspace: (workspace) => set({ activeWorkspace: workspace, isActive: true }),
            clearActiveWorkspace: () => set({ activeWorkspace: null, isActive: false }),
        }),
        {
            name: 'wrext-workspace-storage',
        }
    )
)
