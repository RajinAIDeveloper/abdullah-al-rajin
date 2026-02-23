"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { SiteDataProvider } from "@/components/SiteDataProvider"

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <NextThemesProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
            <SiteDataProvider>{children}</SiteDataProvider>
        </NextThemesProvider>
    )
}
