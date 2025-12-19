// Navigation logic for step-by-step learning flow

const pages = [
    'index.html',
    'pages/ai-intro.html',
    'pages/types-of-ai.html',
    'pages/machine-learning.html',
    'pages/deep-learning.html',
    'pages/generative-ai.html',
    'pages/ai-vs-ml-vs-dl.html',
    'pages/applications.html',
    'pages/careers.html',
    'pages/about.html',
    'pages/summary.html'
];

function getCurrentPageIndex() {
    const currentPath = window.location.pathname;
    const currentFile = currentPath.split('/').pop() || 'index.html';

    // Handle index.html at root
    if (currentFile === 'index.html' && !currentPath.includes('pages')) {
        return 0;
    }

    // Find index in pages array
    const index = pages.findIndex(page => page.includes(currentFile));
    return index !== -1 ? index : 0;
}

function navigateToPage(index) {
    if (index >= 0 && index < pages.length) {
        const currentPath = window.location.pathname;
        const isInPagesFolder = currentPath.includes('pages');

        // Adjust path based on current location
        let targetPath = pages[index];
        if (isInPagesFolder) {
            // Currently in pages folder
            if (index === 0) {
                // Going to index.html at root
                targetPath = '../index.html';
            } else {
                // Staying in pages folder, use relative path
                targetPath = pages[index].replace('pages/', '');
            }
        } else {
            // Currently at root
            if (index === 0) {
                targetPath = 'index.html';
            } else {
                // Going to pages folder
                targetPath = pages[index];
            }
        }

        window.location.href = targetPath;
    }
}

function initNavigation() {
    const currentIndex = getCurrentPageIndex();
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // Disable Previous button on first page
    if (prevBtn) {
        if (currentIndex === 0) {
            prevBtn.disabled = true;
            prevBtn.style.opacity = '0.5';
            prevBtn.style.cursor = 'not-allowed';
        } else {
            prevBtn.onclick = () => navigateToPage(currentIndex - 1);
        }
    }

    // Disable Next button on last page
    if (nextBtn) {
        if (currentIndex === pages.length - 1) {
            nextBtn.disabled = true;
            nextBtn.style.opacity = '0.5';
            nextBtn.style.cursor = 'not-allowed';
        } else {
            nextBtn.onclick = () => navigateToPage(currentIndex + 1);
        }
    }
}

// Initialize navigation when page loads
document.addEventListener('DOMContentLoaded', initNavigation);

