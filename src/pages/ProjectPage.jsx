import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

import { projects } from "../content/projects";
import ZoomableImage from "../components/ZoomableImage";
import NotFound from "./NotFound";
import "./ProjectPage.css";

// Every Markdown file in content/projects, keyed by file name (the slug)
const pages = import.meta.glob("../content/projects/*.md", { query: "?raw", import: "default", eager: true });
const bodyOf = (slug) => pages[`../content/projects/${slug}.md`];

// Images in the Markdown open full size when clicked
const markdownComponents = { img: ZoomableImage };

// A project's own page: title and details from content/projects.js,
// the write-up from content/projects/<slug>.md
function ProjectPage() {
    const { slug } = useParams();
    const project = projects.find((p) => p.slug === slug);
    const body = bodyOf(slug);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (project) document.title = `${project.title} | Sana Nahvi`;
    }, [project]);

    if (!project || !body) return <NotFound />;

    return (
        <article className="project-page">
            <nav aria-label="Breadcrumb">
                <ol className="project-page__breadcrumb">
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/#projects">Projects</Link>
                    </li>
                    <li aria-current="page">{project.title}</li>
                </ol>
            </nav>

            <span className="project-page__tag">{project.tag}</span>
            <h1 className="project-page__title">{project.title}</h1>
            <p className="project-page__meta">
                {project.where}, {project.when}
                {project.updated && <span className="project-page__updated">Last updated {project.updated}</span>}
            </p>

            <div className="prose">
                <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]} components={markdownComponents}>
                    {body}
                </Markdown>
            </div>

            <p className="project-page__back">
                <Link to="/#projects">Back to all projects</Link>
            </p>
        </article>
    );
}

export default ProjectPage;