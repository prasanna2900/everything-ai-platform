// Parse query parameters
const urlParams = new URLSearchParams(window.location.search);
const aiId = urlParams.get('id');

const container = document.getElementById("content");

if (!aiId) {
    showError("No AI tool specified.");
} else {
    // Find matching AI tool case-insensitively
    const selectedAi = ais.find(ai => ai.name.toLowerCase() === aiId.toLowerCase());
    
    if (selectedAi) {
        renderAiDetails(selectedAi);
    } else {
        showError(`AI tool "${aiId}" could not be found.`);
    }
}

function showError(message) {
    container.innerHTML = `
        <div class="not-found-container">
            <h2 class="not-found-title">Oops! Tool Not Found</h2>
            <p>${message}</p>
            <div style="margin-top: 30px;">
                <a href="first.html" class="website-btn" style="box-shadow: none;">Return to Home</a>
            </div>
        </div>
    `;
}

function renderAiDetails(ai) {
    // Dynamically build platforms list
    let platformsHtml = '';
    if (ai.platforms && ai.platforms.length > 0) {
        platformsHtml = `
            <div class="detail-section-card animate-in" style="animation-delay: 0.2s;">
                <h3 class="detail-section-title">💻 Supported Platforms</h3>
                <div class="platforms-grid">
                    ${ai.platforms.map(platform => `
                        <div class="platform-card">
                            <div class="platform-name">${platform.name}</div>
                            <div class="platform-desc">${platform.desc}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    // Build developer section
    let developerHtml = '';
    if (ai.developer && ai.developerDesc) {
        developerHtml = `
            <div class="detail-section-card animate-in" style="animation-delay: 0.15s;">
                <h3 class="detail-section-title">🏢 About the Developer</h3>
                <div class="info-body">
                    <p class="developer-subtitle">${ai.developer}</p>
                    <p>${ai.developerDesc}</p>
                </div>
            </div>
        `;
    }

    // Build key features section
    let keyFeaturesHtml = '';
    if (ai.keyFeatures && ai.keyFeatures.length > 0) {
        keyFeaturesHtml = `
            <div class="detail-section-card animate-in" style="animation-delay: 0.1s;">
                <h3 class="detail-section-title">✨ Key Features</h3>
                <ul class="feature-list">
                    ${ai.keyFeatures.map(feat => `
                        <li class="feature-item">
                            <svg class="check-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                            <span>${feat}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
    }

    // Build use cases badges for sidebar
    let useCasesHtml = '';
    if (ai.useCases && ai.useCases.length > 0) {
        useCasesHtml = `
            <div class="use-cases-container">
                ${ai.useCases.map(useCase => `<span class="use-case-pill">${useCase}</span>`).join('')}
            </div>
        `;
    }

    container.innerHTML = `
        <div class="detail-layout">
            <!-- Left Sidebar -->
            <aside class="detail-sidebar animate-in">
                <div class="detail-logo-wrapper">
                    <img src="${ai.image}" alt="${ai.displayName} Logo" class="detail-logo">
                </div>
                <h2 class="detail-title">${ai.displayName}</h2>
                <span class="detail-developer-pill">${ai.developer}</span>
                
                ${useCasesHtml}

                <div class="sidebar-meta-list">
                    <div class="sidebar-meta-item">
                        <span class="meta-label">Creator</span>
                        <span class="meta-value">${ai.developer}</span>
                    </div>
                    <div class="sidebar-meta-item">
                        <span class="meta-label">Released</span>
                        <span class="meta-value">${ai.releaseYear || 'N/A'}</span>
                    </div>
                    <div class="sidebar-meta-item">
                        <span class="meta-label">Pricing</span>
                        <span class="meta-value">${ai.pricing || 'N/A'}</span>
                    </div>
                    <div class="sidebar-meta-item">
                        <span class="meta-label">Platforms</span>
                        <span class="meta-value">${ai.platforms ? ai.platforms.length : 0} Available</span>
                    </div>
                </div>

                <a href="${ai.websiteUrl}" target="_blank" rel="noopener noreferrer" class="sidebar-cta-btn">
                    <span>Visit Website</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                </a>
            </aside>

            <!-- Right Main Content -->
            <div class="detail-main animate-in" style="animation-delay: 0.05s;">
                <div class="detail-section-card">
                    <h3 class="detail-section-title">🔍 Overview</h3>
                    <div class="info-body">
                        <p class="overview-description">${ai.description}</p>
                    </div>
                </div>

                ${keyFeaturesHtml}

                ${developerHtml}
                
                ${platformsHtml}
            </div>
        </div>
    `;
}


