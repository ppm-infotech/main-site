
// Website Card
export function WebsiteCard({ project }) {
    return (
        <div className="col-12 col-md-6 col-lg-4">
            <div className="project-card">

                <div className="project-thumb">
                    <img
                        src={project.image}
                        alt={project.title}
                        className="project-img"
                    />
                </div>

                <div className="project-body">
                    <h3 className="project-name">
                        {project.title}
                    </h3>

                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-project-ppm"
                    >
                        View website →
                    </a>
                </div>

            </div>
        </div>
    );
}


// Web App Card
export function WebAppCard({ project }) {
    return (
        <div className="card">

            <img
                className="card__img"
                src={project.image}
                alt={project.title}
            />

            <div className="card__body">

                <h3 className="card__title">
                    {project.title}
                </h3>

                <div className="card__meta">
                    <span className="card__label">Client:</span>
                    <span className="card__badge">
                        {project.client}
                    </span>
                </div>

                <div className="card__meta">
                    <span className="card__label">Domain:</span>
                    <span className="card__value">
                        {project.domain}
                    </span>
                </div>

                <p className="card__text">
                    {project.description}
                </p>

                <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card__link"
                >
                    Read More →
                </a>

            </div>

            <ul className="card__tags">
                {project.technology.map((tech) => (
                    <li key={tech}>{tech}</li>
                ))}
            </ul>

        </div>
    );
}


// SEO Card
export function SeoCard({ project }) {
    return (
        <div className="col-12 col-md-6 col-lg-4">
            <div className="case-card">

                <div className="case-img">
                    <img
                        src={project.image}
                        alt={project.title}
                    />
                </div>

                <div className="case-body">

                    <h3 className="case-title">
                        {project.title}
                    </h3>

                    <p className="case-text">
                        {project.description}
                    </p>

                    <p className="case-result-title">
                        Results at a Glance:
                    </p>

                    <ul className="case-list">
                        {project.results.map((result, index) => (
                            <li key={index}>{result}</li>
                        ))}
                    </ul>

                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-case"
                    >
                        View Case Study →
                    </a>

                </div>

            </div>
        </div>
    );
}
