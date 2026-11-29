import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPrint } from "@fortawesome/free-solid-svg-icons";

import { profile } from "../content/profile";
import "./SiteFooter.css";

// Bottom of every page: when the site was last updated, and a print button.
// The update date lives in content/profile.js ("updated").
function SiteFooter() {
	return (
		<footer className="site-footer">
			<p className="site-footer__updated">Last updated {profile.updated}</p>
			<button type="button" className="site-footer__print" onClick={() => window.print()}>
				<FontAwesomeIcon icon={faPrint} />
				Print or save as PDF
			</button>
			<p className="site-footer__copyright">© 2026 {profile.fullName}</p>
		</footer>
	);
}

export default SiteFooter;
