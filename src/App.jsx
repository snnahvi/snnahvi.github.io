import { BrowserRouter, Route, Routes } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProjectPage from "./pages/ProjectPage";
import "./styles/layout.css";

// The sidebar stays on every page; the right side changes with the address
function App() {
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
				</main>
			</div>
		</BrowserRouter>
	);
}

export default App;
