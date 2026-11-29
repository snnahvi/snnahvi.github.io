import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import About from "../components/About";
import AccessibilityMenu from "../components/AccessibilityMenu";
import Journey from "../components/Journey";
import News from "../components/News";
import Projects from "../components/Projects";
import Publications from "../components/Publications";
import SectionNav from "../components/SectionNav";
import Teaching from "../components/Teaching";

// The homepage: the menu, then each section in order
function Home() {
	const { hash } = useLocation();

	// Coming back from a project page to "/#projects": scroll to that section
	useEffect(() => {
		document.title = "Sana Nahvi";
		const target = hash && document.getElementById(hash.slice(1));
		if (target) target.scrollIntoView();
		else window.scrollTo(0, 0);
	}, [hash]);

	return (
		<>
			<SectionNav>
				<AccessibilityMenu />
			</SectionNav>
			<About />
			<Journey />
			<Projects />
			<Publications />
			<Teaching />
			<News />
		</>
	);
}

export default Home;
