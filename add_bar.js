// Add a top bar to the DOM that has:
// - logo linking to blog post
// - [ claude ] [ cursor ] [ gemini ] with current bold
// - github logo -> repository

// inline styled

function addBar() {
    if (document.getElementById('top-bar')) {
        return;
    }
    
    const currentPath = document.location.pathname;
    const options = ['claude', 'cursor', 'gemini'];
    const navLinks = options.map(option => {
        const isActive = currentPath.includes(option);
        const name = option.charAt(0).toUpperCase() + option.slice(1);
        return `<a href="/speechdown/${option}" style="text-decoration: none; color: ${isActive ? '#fff' : '#333'}; padding: 6px 12px; border-radius: 4px; ${isActive ? 'background-color: rgba(255,255,255,0.2); font-weight: bold;' : ''}">${name}</a>`;
    }).join('');
    
    const bar = document.createElement('div');
    bar.id = 'top-bar';
    bar.innerHTML = `
        <a href="https://www.apptornado.com/blog/building-speech-recognition-app-three-coding-agents" style="display: flex; align-items: center; gap: 10px; text-decoration: none; color: #fff;">
            &larr; Blog post
        </a>
        <nav style="display: flex; gap: 10px;">${navLinks}</nav>
        <a href="https://github.com/apptornado/speechdown" target="_blank" rel="noopener noreferrer">
            <img src="https://img.shields.io/github/stars/apptornado/speechdown" alt="GitHub stars">
        </a>
    `;
    bar.style.cssText = 'display: flex; justify-content: space-between; align-items: center; padding: 10px; height: 48px; background-color: #3b82f6; border-bottom: 2px solid #2563eb;';
    
    document.body.insertBefore(bar, document.body.firstChild);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addBar);
} else {
    addBar();
}
