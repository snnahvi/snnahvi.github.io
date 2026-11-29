import "./EntryList.css";

// A list of entries, each with a title, details, and a date.
// Used by Teaching, Awards, and Experience.
function EntryList({ entries }) {
    return (
        <ul className="entry-list section__quote">
            {entries.map((entry) => (
                <li key={entry.title + entry.when}>
                    <h3 className="entry-list__title">{entry.title}</h3>
                    <p className="entry-list__details">
                        {entry.details}, {entry.when}
                    </p>
                </li>
            ))}
        </ul>
    );
}

export default EntryList;