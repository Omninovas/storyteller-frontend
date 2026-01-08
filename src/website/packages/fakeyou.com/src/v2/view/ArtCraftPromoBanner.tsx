import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faSparkles } from "@fortawesome/pro-solid-svg-icons";

import "./ArtCraftPromoBanner.scss";

export default function ArtCraftPromoBanner() {
    return (
        <div className="artcraft-banner-container mb-4">
            <div className="artcraft-blob" />
            
            <div className="artcraft-inner">
                {/* 16:9 Video Box on the left (or top on mobile) */}
                <div className="artcraft-video-wrapper">
                    <video 
                        className="artcraft-video"
                        src="https://getartcraft.com/videos/hero-video.mp4"
                        autoPlay
                        loop
                        muted
                        playsInline
                    />
                </div>

                <div className="artcraft-content">
                    <div className="artcraft-label">
                        <span className="artcraft-label-badge">NEW</span>
                        <FontAwesomeIcon icon={faSparkles} />
                        <span>From the FakeYou Team</span>
                    </div>

                    <h2 className="artcraft-title">
                        Unleash your Creativity with ArtCraft
                    </h2>

                    <p className="artcraft-desc">
                        The ultimate AI desktop app for images and video. 
                        Generate, animate consistent characters, and edit like a pro.
                    </p>

                    <a 
                        href="https://getartcraft.com/?utm_source=fakeyou.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="artcraft-btn"
                    >
                        Try ArtCraft Free
                        <FontAwesomeIcon icon={faArrowRight} />
                    </a>
                </div>
            </div>
        </div>
    );
}
