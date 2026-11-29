import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";

import BackToTop from "./components/BackToTop";
import Sidebar from "./components/Sidebar";
import SiteFooter from "./components/SiteFooter";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProjectPage from "./pages/ProjectPage";
import "./styles/layout.css";
import "./styles/print.css";

// The right side of the site. A new page fades in briefly
// (the "key" makes the fade run again on every page change).
function Content() {
	const { pathname } = useLocation();

	return (
		<main className="site__main" id="main" tabIndex={-1}>
			<div key={pathname} className="page-fade">
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/projects/:slug" element={<ProjectPage />} />
					<Route path="*" element={<NotFound />} />
				</Routes>
			</div>
			<SiteFooter />
		</main>
	);
}

// The sidebar stays on every page; the right side changes with the address
function App() {
	return (
		<BrowserRouter>
			<div className="site">
				<Sidebar />
				<Content />
			</div>
			<BackToTop />
		</BrowserRouter>
	);
}

export default App;
