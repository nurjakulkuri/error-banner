// Copyright (c) 2025 Tuomas Hyötyniemi (GitHub: nurjakulkuri)
// Licensed under the GPL - see LICENSE file for details

import React, { useState, useEffect } from "react";
import styles from './ErrorBanner.module.css';


// Props for ErrorBanner: controls external behavior and content
export interface ErrorBannerProps {
    active: boolean; // If true, triggers the banner to show
    title?: string;  // Optional heading for the error
    message: string; // Main error message text
};

export default function ErrorBanner({ title, message, active }: ErrorBannerProps) {

    // Internal state:
    // isErrorActive: whether the banner is currently visible (handles fade logic)
    // isHovered: whether the mouse is over the banner (prevents auto-hide)
    const [isErrorActive, setErrorActive] = useState(false);
    const [isHovered, setIsHovered] = useState(false);


    // Mouse event handlers:
    // mouseEnter: disables auto-hide while hovering
    const mouseEnter = () => {
        setIsHovered(true);
    };

    // mouseLeave: allows banner to hide when not hovered
    const mouseLeave = () => {
        setIsHovered(false);
        setErrorActive(false);
    };


    // Effect: controls fade-in/fade-out logic based on props and hover state.
    // When 'active' is true and not hovered, show banner and set timer to hide after 3s.
    // Timer is cleared if dependencies change or component unmounts.
    useEffect(() => {
        if (active && !isHovered) {
            setErrorActive(true);
            const timer = setTimeout(() => setErrorActive(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [active, isHovered, title, message]);

    // Render: shows the banner with accessibility role and correct styles.
    // Title is shown if provided, message is always shown.
    return (
        <>
            <div
                role="alert"
                className={`${styles.errorBanner} ${isErrorActive ? styles.active : ''}`}
                onMouseEnter={mouseEnter}
                onMouseLeave={mouseLeave}
            >
                {/* Title (optional) */}
                {title && <h1>{title}</h1>}
                {/* Message */}
                {message}
            </div>
        </>
    );
}