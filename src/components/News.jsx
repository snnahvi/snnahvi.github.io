import { news } from "../content/experience";
import Section from "./Section";
import ZoomableImage from "./ZoomableImage";
import "./News.css";

// Recent news, newest first, from content/experience.js.
// A news item can have "images"; each opens full size when clicked.
function News() {
	return (
		<Section id="news" title="News">
			<ul className="news section__quote">
				{news.map((item) => (
					<li key={item.text}>
						<strong className="news__when">{item.when}</strong> {item.text}
						{item.images && (
							<div className="news__images">
								{item.images.map((image) => (
									<ZoomableImage key={image.src} src={image.src} alt={image.alt} />
								))}
							</div>
						)}
					</li>
				))}
			</ul>
		</Section>
	);
}

export default News;
