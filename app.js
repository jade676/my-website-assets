// Enhanced app.js for CDN demonstration
class CDNPoweredApp {
    constructor() {
        this.clickCount = 0;
        this.colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
        this.currentColorIndex = 0;
        this.cdnBase = 'https://my-website-assets.surge.sh';
        
        this.init();
    }

    init() {
        console.log('🚀 CDN-Powered App Initialized!');
        console.log('📦 Resources loaded from:', this.cdnBase);
        
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupApp());
        } else {
            this.setupApp();
        }
    }

    setupApp() {
        this.checkCDNResources();
        this.setupEventListeners();
        this.updateTimestamp();
        this.showCDNWelcome();
    }

    checkCDNResources() {
        // Check if CSS is loaded from CDN
        const cssLinks = Array.from(document.querySelectorAll('link[rel="stylesheet"]'));
        const cdnCSS = cssLinks.find(link => link.href.includes('my-website-assets.surge.sh'));
        
        // Check if JS is loaded from CDN
        const jsScripts = Array.from(document.querySelectorAll('script[src]'));
        const cdnJS = jsScripts.find(script => script.src.includes('my-website-assets.surge.sh'));

        // Update status indicators
        this.updateStatus('html-status', '✅ Local File', 'loaded');
        
        if (cdnCSS) {
            this.updateStatus('css-status', '✅ Loaded from CDN', 'cdn');
        } else {
            this.updateStatus('css-status', '❌ CDN Failed', 'loading');
        }
        
        if (cdnJS) {
            this.updateStatus('js-status', '✅ Loaded from CDN', 'cdn');
        } else {
            this.updateStatus('js-status', '❌ CDN Failed', 'loading');
        }
    }

    updateStatus(elementId, text, className) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = text;
            element.className = `status ${className}`;
        }
    }

    setupEventListeners() {
        // CTA Button
        const ctaButton = document.getElementById('click-btn');
        if (ctaButton) {
            ctaButton.addEventListener('click', () => {
                this.handleCtaClick();
            });
        }

        // Color change buttons
        const changeColorBtn = document.getElementById('change-color');
        const resetColorBtn = document.getElementById('reset-color');
        const colorBox = document.getElementById('color-box');

        if (changeColorBtn && resetColorBtn && colorBox) {
            changeColorBtn.addEventListener('click', () => {
                this.changeColor(colorBox);
            });

            resetColorBtn.addEventListener('click', () => {
                this.resetColor(colorBox);
            });
        }

        // Global click counter
        document.addEventListener('click', (e) => {
            if (e.target.tagName !== 'BUTTON') {
                this.incrementClickCount();
            }
        });
    }

    handleCtaClick() {
        this.clickCount += 3;
        this.updateClickCount();
        
        this.showNotification('🎉 CDN JavaScript is working perfectly!');
        
        // Add animation feedback
        const button = document.getElementById('click-btn');
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
    }

    changeColor(colorBox) {
        this.currentColorIndex = (this.currentColorIndex + 1) % this.colors.length;
        const newColor = this.colors[this.currentColorIndex];
        
        colorBox.style.backgroundColor = newColor;
        colorBox.style.transform = 'scale(1.1) rotate(5deg)';
        colorBox.style.borderColor = this.darkenColor(newColor, 20);
        
        setTimeout(() => {
            colorBox.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
        
        this.showNotification(`🎨 Color changed by CDN JS: ${newColor}`);
    }

    resetColor(colorBox) {
        this.currentColorIndex = 0;
        const originalColor = this.colors[0];
        colorBox.style.backgroundColor = originalColor;
        colorBox.style.borderColor = this.darkenColor(originalColor, 20);
        colorBox.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            colorBox.style.transform = 'scale(1)';
        }, 300);
        
        this.showNotification('🔄 Color reset to default');
    }

    darkenColor(color, percent) {
        const num = parseInt(color.replace("#", ""), 16);
        const amt = Math.round(2.55 * percent);
        const R = (num >> 16) - amt;
        const G = (num >> 8 & 0x00FF) - amt;
        const B = (num & 0x0000FF) - amt;
        return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
            (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
            (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
    }

    incrementClickCount() {
        this.clickCount++;
        this.updateClickCount();
    }

    updateClickCount() {
        const clickCountElement = document.getElementById('click-count');
        if (clickCountElement) {
            clickCountElement.textContent = this.clickCount;
            
            // Add animation
            clickCountElement.style.transform = 'scale(1.2)';
            setTimeout(() => {
                clickCountElement.style.transform = 'scale(1)';
            }, 200);
        }
    }

    updateTimestamp() {
        const timestampElement = document.getElementById('timestamp');
        if (timestampElement) {
            const now = new Date();
            timestampElement.textContent = `CDN Resources loaded at: ${now.toLocaleString()}`;
        }
    }

    showCDNWelcome() {
        setTimeout(() => {
            this.showNotification('🚀 Success! CSS & JS loaded from Surge CDN');
        }, 1500);
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #48bb78;
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 1000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            font-weight: bold;
            max-width: 300px;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Utility functions for CDN operations
const CDNUtils = {
    // Check if resource is loaded from CDN
    isFromCDN: (url) => {
        return url.includes('my-website-assets.surge.sh');
    },

    // Get all CDN resources
    getCDNResources: () => {
        const resources = [];
        
        // CSS files
        const cssLinks = document.querySelectorAll('link[rel="stylesheet"]');
        cssLinks.forEach(link => {
            if (CDNUtils.isFromCDN(link.href)) {
                resources.push({
                    type: 'CSS',
                    url: link.href,
                    size: 'CDN'
                });
            }
        });

        // JS files
        const jsScripts = document.querySelectorAll('script[src]');
        jsScripts.forEach(script => {
            if (CDNUtils.isFromCDN(script.src)) {
                resources.push({
                    type: 'JavaScript',
                    url: script.src,
                    size: 'CDN'
                });
            }
        });

        return resources;
    },

    // Log CDN status
    logCDNStatus: () => {
        const resources = CDNUtils.getCDNResources();
        console.group('🌐 CDN Resource Status');
        resources.forEach(resource => {
            console.log(`✅ ${resource.type}: ${resource.url}`);
        });
        console.groupEnd();
    }
};

// Initialize the app
const app = new CDNPoweredApp();

// Make utilities globally available
window.CDNPoweredApp = app;
window.CDNUtils = CDNUtils;

// Log CDN status on load
window.addEventListener('load', () => {
    CDNUtils.logCDNStatus();
});

console.log('✅ app.js successfully loaded from Surge CDN!');