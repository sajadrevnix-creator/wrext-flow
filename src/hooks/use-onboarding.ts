"use client"

import { useState, useEffect } from "react"

const ONBOARDING_STORAGE_KEY = "wrext_onboarding_completed"

export interface OnboardingState {
    isComplete: boolean
    currentStep: number
    onboardingPath: "choice" | "workspace" | "persona"
    personaData: {
        name: string
        title: string
        expertise: string[]
        tone?: string
        bio?: string
    } | null
    workspaceData: {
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
    } | null
    selectedIntegration: string | null
}

export function useOnboarding() {
    const [isOpen, setIsOpen] = useState(false)
    const [currentStep, setCurrentStep] = useState(0)
    const [onboardingPath, setOnboardingPath] = useState<OnboardingState["onboardingPath"]>("choice")
    const [personaData, setPersonaData] = useState<OnboardingState["personaData"]>(null)
    const [workspaceData, setWorkspaceData] = useState<OnboardingState["workspaceData"]>(null)
    const [selectedIntegration, setSelectedIntegration] = useState<string | null>(null)

    useEffect(() => {
        const hasCompletedOnboarding = localStorage.getItem(ONBOARDING_STORAGE_KEY)
        if (!hasCompletedOnboarding) {
            setTimeout(() => {
                setIsOpen(true)
            }, 500)
        }
    }, [])

    const nextStep = () => {
        setCurrentStep((prev) => Math.min(prev + 1, 3))
    }

    const previousStep = () => {
        setCurrentStep((prev) => Math.max(prev - 1, 0))
    }

    const skipOnboarding = () => {
        localStorage.setItem(ONBOARDING_STORAGE_KEY, "skipped")
        setIsOpen(false)
    }

    const completeOnboarding = () => {
        localStorage.setItem(ONBOARDING_STORAGE_KEY, "completed")
        setIsOpen(false)
    }

    return {
        isOpen,
        currentStep,
        onboardingPath,
        personaData,
        workspaceData,
        selectedIntegration,
        setOnboardingPath,
        setPersonaData,
        setWorkspaceData,
        setSelectedIntegration,
        nextStep,
        previousStep,
        skipOnboarding,
        completeOnboarding,
    }
}
