// Minimal IntersectionObserver fallback: some browsers/embedded contexts lack
// the API, and framer-motion's useInView throws during render when it's
// missing, which blanks the screen. When unavailable, assume elements are
// visible so the page still renders and animations simply run immediately.
if (typeof IntersectionObserver === 'undefined') {
  window.IntersectionObserver = class IntersectionObserverFallback {
    constructor(callback) {
      this.callback = callback
    }

    observe(target) {
      if (this.callback) {
        this.callback([{ isIntersecting: true, target }], this)
      }
    }

    unobserve() {}

    disconnect() {}
  }
}
