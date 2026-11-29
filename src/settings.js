// The visitor's display choices from the accessibility menu.
// They are saved in the browser, so they stay the same on the next visit.
// index.html applies them early too, so the page never flashes the wrong theme.

const STORAGE_KEY = "display-settings";

// "auto" means: follow the visitor's device setting
export const defaultSettings = {
	theme: "auto", // auto, light, dark, reading
	text: "normal", // normal, large, larger
	contrast: false,
	motion: "auto", // auto, reduce, standard
};

export const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
export const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

export function loadSettings() {
	try {
		return { ...defaultSettings, ...JSON.parse(localStorage.getItem(STORAGE_KEY)) };
	} catch {
		return { ...defaultSettings };
	}
}

export function saveSettings(settings) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
	} catch {
		// Some browsers block storage; the choice still works until the page closes
	}
}

// Puts the choices on <html> as data attributes; the CSS does the rest
export function applySettings(settings) {
	const root = document.documentElement;
	const theme = settings.theme === "auto" ? (darkQuery.matches ? "dark" : "light") : settings.theme;

	if (theme === "light") delete root.dataset.theme;
	else root.dataset.theme = theme;

	if (settings.text === "normal") delete root.dataset.text;
	else root.dataset.text = settings.text;

	if (settings.contrast) root.dataset.contrast = "high";
	else delete root.dataset.contrast;

	if (settings.motion === "auto") delete root.dataset.motion;
	else root.dataset.motion = settings.motion;
}
