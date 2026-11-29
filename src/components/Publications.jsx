import { publications } from "../content/publications";
import Section from "./Section";
import "./Publications.css";

// Turns **bold** and *italic* markers in a citation into real formatting
function formatCitation(text) {
    return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
        if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.startsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
        return part;
    });
}

// Publications grouped by status, from content/publications.js
function Publications() {
    return (
        <Section id="publications" title="Publications">
            <div className="section__quote">
                {publications.map((group) => (
                    <div key={group.group} className="publications__group">
                        <h3 className="publications__heading">{group.group}</h3>
                        <ul className="publications__list">
                            {group.items.map((item) => (
                                <li key={item.text}>
                                    {formatCitation(item.text)}
                                    {item.link && (
                                        <>
                                            {" "}
                                            <a href={item.link} target="_blank" rel="noreferrer">
                                                Paper
                                            </a>
                                        </>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </Section>
    );
}

export default Publications;