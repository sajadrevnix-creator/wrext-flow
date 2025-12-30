"use client"

import { useState, useEffect } from "react"

const ONBOARDING_STORAGE_KEY = "wrext_onboarding_completed"

export interface OnboardingState {
    isComplete: boolean
    currentStep: number
    personaData: {
        name: string
        title: string
        expertise: string[]
    } | null
    selectedIntegration: string | null
}

export function useOnboarding() {
    const [isOpen, setIsOpen] = useState(false)
    const [currentStep, setCurrentStep] = useState(0)
    const [personaData, setPersonaData] = useState<OnboardingState["personaData"]>(null)
    const [selectedIntegration, setSelectedIntegration] = useState<string | null>(null)

    useEffect(() => {
        // Check if onboarding has been completed
        const hasCompletedOnboarding = localStorage.getItem(ONBOARDING_STORAGE_KEY)

        if (!hasCompletedOnboarding) {
            // Small delay to ensure smooth page load
            setTimeout(() => {
                setIsOpen(true)
            }, 500)
        }
    }, [])

    const nextStep = () => {
        setCurrentStep((prev) => Math.min(prev + 1, 1))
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

    const resetOnboarding = () => {
        localStorage.removeItem(ONBOARDING_STORAGE_KEY)
        setCurrentStep(0)
        setPersonaData(null)
        setSelectedIntegration(null)
        setIsOpen(true)
    }

    return {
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
        resetOnboarding,
    }
}
