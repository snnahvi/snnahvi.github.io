import About from "../components/About";
import Journey from "../components/Journey";
import News from "../components/News";
import Projects from "../components/Projects";
import Publications from "../components/Publications";
import SectionNav from "../components/SectionNav";
import Teaching from "../components/Teaching";

// The homepage: the menu, then each section in order
function Home() {
	return (
		<>
			<SectionNav />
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