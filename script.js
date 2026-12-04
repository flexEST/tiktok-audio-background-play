// Overrides the property that tells TikTok if the tab is hidden
Object.defineProperty(document, 'hidden', { value: false, writable: false });
Object.defineProperty(document, 'visibilityState', { value: 'visible', writable: false });

// Disables the blur event which detects when you leave the window
window.addEventListener('blur', (e) => {
    e.stopImmediatePropagation();
}, true);

// Prevents TikTok's page visibility listeners from triggering
document.addEventListener('visibilitychange', (e) => {
    e.stopImmediatePropagation();
}, true);

console.log("Background playback script is active! You can now switch tabs.");
