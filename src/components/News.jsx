import { news } from "../content/experience";
import Section from "./Section";
import "./News.css";

// Recent news, newest first, from content/experience.js
function News() {
    return (
        <Section id="news" title="News">
            <ul className="news section__quote">
                {news.map((item) => (
                    <li key={item.text}>
                        <strong className="news__when">{item.when}</strong> {item.text}
                    </li>
                ))}
            </ul>
        </Section>
    );
}

export default News;