/** Run the callback whenever the document root's UI density attribute changes. */
export function observeDensityChange(callback: () => void): () => void {
    const observer = new MutationObserver(callback);
    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-nc-density'],
    });
    return () => observer.disconnect();
}
