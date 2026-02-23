"use client"

import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CursorBackground() {
    const [mounted, setMounted] = useState(false)
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    // Smooth spring animation for the cursor follower
    // We use a broader type for spring config since framer-motion's types can be tricky in strict mode
    const springConfig = { damping: 25, stiffness: 150 }
    const cursorX = useSpring(mouseX, springConfig)
    const cursorY = useSpring(mouseY, springConfig)

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true)
        const moveCursor = (e: MouseEvent) => {
            // Use set method directly
            mouseX.set(e.clientX - 150) // Center the 300px orb
            mouseY.set(e.clientY - 150)
        }
        window.addEventListener('mousemove', moveCursor)
        return () => window.removeEventListener('mousemove', moveCursor)
    }, [mouseX, mouseY])

    if (!mounted) return null

    return (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
            <motion.div
                className="absolute w-[300px] h-[300px] rounded-full blur-[100px] opacity-20 dark:opacity-10"
                style={{
                    x: cursorX,
                    y: cursorY,
                    background: 'radial-gradient(circle, rgba(59,130,246,1) 0%, rgba(147,51,234,1) 50%, rgba(0,0,0,0) 70%)',
                }}
            />
        </div>
    )
}
