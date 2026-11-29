import { useEffect, useId, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUniversalAccess } from "@fortawesome/free-solid-svg-icons";

import { applySettings, darkQuery, defaultSettings, loadSettings, reducedMotionQuery, saveSettings } from "../settings";
import "./AccessibilityMenu.css";

const THEMES = [
	{ value: "auto", label: "Auto" },
	{ value: "light", label: "Light" },
	{ value: "dark", label: "Dark" },
	{ value: "reading", label: "Reading" },
];

const TEXT_SIZES = [
	{ value: "normal", label: "Default size" },
	{ value: "large", label: "Large" },
	{ value: "larger", label: "Larger" },
];

// Button in the top menu that opens display settings:
// theme, text size, high contrast, and reduced motion.
// Esc or a click outside closes it.
function AccessibilityMenu() {
	const [open, setOpen] = useState(false);
	const [settings, setSettings] = useState(loadSettings);
	const panelId = useId();
	const wrapperRef = useRef(null);
	const buttonRef = useRef(null);

	// Apply and save every change
	useEffect(() => {
		applySettings(settings);
		saveSettings(settings);
	}, [settings]);

	// On "Auto", follow the device if it switches between light and dark
	useEffect(() => {
		if (settings.theme !== "auto") return;
		const onChange = () => applySettings(settings);
		darkQuery.addEventListener("change", onChange);
		return () => darkQuery.removeEventListener("change", onChange);
	}, [settings]);

	// Close on Esc or on a click outside the menu
	useEffect(() => {
		if (!open) return;
		const onPointerDown = (event) => {
			if (!wrapperRef.current.contains(event.target)) setOpen(false);
		};
		const onKeyDown = (event) => {
			if (event.key === "Escape") {
				setOpen(false);
				buttonRef.current.focus();
			}
		};
		document.addEventListener("pointerdown", onPointerDown);
		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("pointerdown", onPointerDown);
			document.removeEventListener("keydown", onKeyDown);
		};
	}, [open]);

	const update = (key, value) => setSettings((current) => ({ ...current, [key]: value }));

	const motionReduced = settings.motion === "reduce" || (settings.motion === "auto" && reducedMotionQuery.matches);

	return (
		<div className="a11y" ref={wrapperRef}>
			<button
				ref={buttonRef}
				type="button"
				className="a11y__toggle"
				aria-expanded={open}
				aria-controls={panelId}
				title="Display settings"
				onClick={() => setOpen((value) => !value)}
			>
				<FontAwesomeIcon icon={faUniversalAccess} />
				<span className="sr-only">Display and accessibility settings</span>
			</button>

			<div id={panelId} className="a11y__panel" role="group" aria-label="Display settings" hidden={!open}>
				<fieldset className="a11y__group">
					<legend>Theme</legend>
					<div className="a11y__options">
						{THEMES.map(({ value, label }) => (
							<label key={value} className="a11y__option">
								<input
									type="radio"
									name={`${panelId}-theme`}
									value={value}
									checked={settings.theme === value}
									onChange={() => update("theme", value)}
								/>
								<span>{label}</span>
							</label>
						))}
					</div>
				</fieldset>

				<fieldset className="a11y__group">
					<legend>Text size</legend>
					<div className="a11y__options">
						{TEXT_SIZES.map(({ value, label }) => (
							<label key={value} className={`a11y__option a11y__option--${value}`}>
								<input
									type="radio"
									name={`${panelId}-text`}
									value={value}
									checked={settings.text === value}
									onChange={() => update("text", value)}
								/>
								<span>
									<span aria-hidden="true">A</span>
									<span className="sr-only">{label}</span>
								</span>
							</label>
						))}
					</div>
				</fieldset>

				<label className="a11y__switch">
					<span>High contrast</span>
					<input type="checkbox" role="switch" checked={settings.contrast} onChange={(event) => update("contrast", event.target.checked)} />
				</label>

				<label className="a11y__switch">
					<span>Reduce motion</span>
					<input
						type="checkbox"
						role="switch"
						checked={motionReduced}
						onChange={(event) => update("motion", event.target.checked ? "reduce" : "standard")}
					/>
				</label>

				<button type="button" className="a11y__reset" onClick={() => setSettings(defaultSettings)}>
					Reset to defaults
				</button>
			</div>
		</div>
	);
}

export default AccessibilityMenu;
