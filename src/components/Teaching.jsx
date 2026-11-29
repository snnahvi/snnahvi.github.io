import { awards, experience, teaching } from "../content/experience";
import EntryList from "./EntryList";
import Section from "./Section";

// Teaching, then awards and experience under the same menu item
function Teaching() {
    return (
        <>
            <Section id="teaching" title="Teaching">
                <EntryList entries={teaching.map((t) => ({ title: t.role, details: t.place, when: t.when }))} />
            </Section>

            <Section id="awards" title="Awards">
                <EntryList entries={awards.map((a) => ({ title: a.title, details: a.note, when: a.when }))} />
            </Section>

            <Section id="experience" title="Experience">
                <EntryList entries={experience.map((e) => ({ title: e.role, details: e.place, when: e.when }))} />
            </Section>
        </>
    );
}

export default Teaching;