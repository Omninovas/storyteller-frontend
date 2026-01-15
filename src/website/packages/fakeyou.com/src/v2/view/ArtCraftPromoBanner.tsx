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
                    <iframe
                        className="artcraft-video"
                        src="https://player.vimeo.com/video/1154588813?autoplay=1&loop=1&background=1&muted=1"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                        title="ArtCraft Preview"
                        style={{ border: 0 }}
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
