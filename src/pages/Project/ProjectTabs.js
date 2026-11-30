import { useState } from "react";

// import seoProjects from "../../ProjectData/seoProjects.js";
import webappProjects from "../../ProjectData/webappProjects.js";
import websiteProjects from "../../ProjectData/websiteProjects.js";

import {
  WebsiteCard,
  // SeoCard,
  WebAppCard
} from "./ProjectCards.js";

function ProjectTabs() {

  const [activeTab, setActiveTab] = useState("website");

  const tabs = [
    { label: "Website", value: "website" },
    { label: "Web app", value: "webapp" },
    { label: "SEO", value: "seo" }
  ];

  return (
    <section className="projects-section">

      <div className="container">

        {/* Section Heading */}
        <div className="text-center mb-4">
          <h1 className="section-title">Our Projects</h1>
        </div>

        {/* Category Tabs */}
        <div
          className="filter-bar"
          role="tablist"
          aria-label="Project categories"
        >

          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              className={`filter-btn ${activeTab === tab.value ? "active" : ""
                }`}
              onClick={() => setActiveTab(tab.value)}
              role="tab"
              aria-selected={activeTab === tab.value}
            >
              {tab.label}
            </button>
          ))}

        </div>

        {/* Website Projects */}
        {activeTab === "website" && (
          <div className="row g-4" role="tabpanel">
            {websiteProjects.map((project) => (
              <WebsiteCard
                key={project.id}
                project={project}
              />
            ))}
          </div>
        )}

        {/* Web App Projects */}
        {activeTab === "webapp" && (
          <div className="projects__grid" role="tabpanel">
            {webappProjects.map((project) => (
              <WebAppCard
                key={project.id}
                project={project}
              />
            ))}
          </div>
        )}

        {/* SEO Projects */}
        {activeTab === "seo" && (
          <div className="row g-4" role="tabpanel">
            {/* {seoProjects.map((project) => (
              <SeoCard
                key={project.id}
                project={project}
              />
            ))} */}
            <h3>We Will Update Soon ....</h3>
          </div>
        )}
      </div>
    </section>
  );
}

export default ProjectTabs;