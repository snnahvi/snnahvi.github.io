import { BrowserRouter, Route, Routes } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProjectPage from "./pages/ProjectPage";
import "./styles/layout.css";

// The sidebar stays on every page; the right side changes with the address
function App() {
	// Temporary: removed when the accessibility menu is added
	const setTheme = (theme) => {
		document.documentElement.dataset.theme = theme;
	};

	return (
		<BrowserRouter>
			<div className="site">
				<Sidebar />
				<main className="site__main" id="main">
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/projects/:slug" element={<ProjectPage />} />
						<Route path="*" element={<NotFound />} />
					</Routes>
					<p>
						Temporary theme test:{" "}
						<button onClick={() => setTheme("light")}>Light</button>
						<button onClick={() => setTheme("dark")}>Dark</button>
						<button onClick={() => setTheme("reading")}>Reading</button>
					</p>
				</main>
			</div>
		</BrowserRouter>
	);
}

export default App;