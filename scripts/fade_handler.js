// Attach fade-out listeners to all internal links.
// Called on DOMContentLoaded and again after sidebar loads.
function attachFadeListeners() {
	const container = document.getElementById("Main_Content")
	if (!container) return

	document.querySelectorAll("a").forEach(link => {
		const rawHref = link.getAttribute("href")

		// Skip empty, hash, JS/mailto/tel, blank-target, and external links
		if (
			!rawHref ||
			rawHref.startsWith("#") ||
			rawHref.startsWith("javascript:") ||
			link.target === "_blank" ||
			link.origin !== window.location.origin
		) {
			return
		}

		// Prevent double-binding
		if (link.dataset.fadeBound === "true") return
		link.dataset.fadeBound = "true"

		link.addEventListener("click", event => {
			// Let Ctrl/Cmd/Shift/Alt-clicks behave like normal browser clicks
			if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

			event.preventDefault()

			container.classList.remove("fade-in")
			container.classList.add("fade-out")

			const destination = link.href

			setTimeout(() => {
				window.location.href = destination
			}, 300) // match CSS transition duration
		})
	})
}


// Fade-in on initial load
document.addEventListener("DOMContentLoaded", () => {
	const container = document.getElementById("Main_Content")
	if (container) {
		// Small delay ensures CSS is parsed before transition
		setTimeout(() => {
			container.classList.add("fade-in")
		}, 10)
	}
	attachFadeListeners()
})


// Fix for browser Back/Forward Cache (bfcache)
// Ensures the page becomes visible again when restored from cache.
window.addEventListener("pageshow", event => {
	const container = document.getElementById("Main_Content")
	if (!container) return

	if (event.persisted) {
		// Page was restored from cache — reset fade state
		container.classList.remove("fade-out")
		container.classList.add("fade-in")
	}
})
