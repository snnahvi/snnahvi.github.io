import { useEffect, useRef, useState } from "react";

import { sections } from "../content/sections";
import "./SectionNav.css";

// Menu that stays at the top of the page and highlights the section in view
function SectionNav({ children }) {
	const [active, setActive] = useState(sections[0].id);
	const listRef = useRef(null);

	useEffect(() => {
		// Sections currently inside the reading zone near the top of the screen
		const visible = new Set();

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) visible.add(entry.target.id);
					else visible.delete(entry.target.id);
				});
				// The first visible section, in page order, is the active one
				const first = sections.find(({ id }) => visible.has(id));
				if (first) setActive(first.id);
			},
			{ rootMargin: "-80px 0px -60% 0px" },
		);

		sections.forEach(({ id }) => {
			const element = document.getElementById(id);
			if (element) observer.observe(element);
		});

		// At the very bottom of the page, the last section is active even if it is short
		const onScroll = () => {
			const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
			if (atBottom) setActive(sections[sections.length - 1].id);
		};
		window.addEventListener("scroll", onScroll, { passive: true });

		return () => {
			observer.disconnect();
			window.removeEventListener("scroll", onScroll);
		};
	}, []);

	// On phones the menu scrolls sideways: keep the active link in the middle
	useEffect(() => {
		const list = listRef.current;
		const link = list.querySelector('[aria-current="true"]');
		if (!link || list.scrollWidth <= list.clientWidth) return;
		const left = link.offsetLeft - list.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
		list.scrollTo({ left, behavior: "smooth" });
	}, [active]);

	return (
		<nav className="section-nav" aria-label="Sections">
			<ul className="section-nav__list" ref={listRef}>
				{sections.map(({ id, label }) => (
					<li key={id}>
						<a
							href={`#${id}`}
							className="section-nav__link"
							aria-current={active === id ? "true" : undefined}
						>
							{label}
						</a>
					</li>
				))}
			</ul>
			{children}
		</nav>
	);
}

export default SectionNav;