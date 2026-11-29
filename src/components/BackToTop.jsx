import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";

import { reducedMotionQuery } from "../settings";
import "./BackToTop.css";

const RADIUS = 21;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function isMotionReduced() {
	const choice = document.documentElement.dataset.motion;
	if (choice) return choice === "reduce";
	return reducedMotionQuery.matches;
}

// Round button in the bottom corner that appears after scrolling down.
// The ring around it fills up as you read further down the page.
function BackToTop() {
	const [progress, setProgress] = useState(0);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const onScroll = () => {
			const scrollable = document.documentElement.scrollHeight - window.innerHeight;
			setProgress(scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0);
			setVisible(window.scrollY > 600);
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, []);

	const goToTop = () => {
		window.scrollTo({ top: 0, behavior: isMotionReduced() ? "auto" : "smooth" });
		// Keyboard and screen reader users continue from the top of the content
		document.getElementById("main")?.focus({ preventScroll: true });
	};

	return (
		<button type="button" className={`back-to-top${visible ? "" : " back-to-top--hidden"}`} onClick={goToTop} aria-label="Back to top">
			<svg className="back-to-top__ring" viewBox="0 0 48 48" aria-hidden="true">
				<circle className="back-to-top__track" cx="24" cy="24" r={RADIUS} />
				<circle
					className="back-to-top__progress"
					cx="24"
					cy="24"
					r={RADIUS}
					strokeDasharray={CIRCUMFERENCE}
					strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
				/>
			</svg>
			<FontAwesomeIcon icon={faArrowUp} />
		</button>
	);
}

export default BackToTop;
