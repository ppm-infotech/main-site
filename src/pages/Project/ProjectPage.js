import React from 'react'
import SEO from "../../components/SEO.js";
import PageHeader from '../../components/PageHeader';

import "../../styles/project.css";
import ProjectTabs from './ProjectTabs.js';

import "../../styles/project.css";

function ProjectPage() {
    return (
        <>
            <SEO
                title='About PPM Infotech | Web Development Company in Bhubaneswar'
                description='Learn about PPM Infotech, a professional web development company in Bhubaneswar delivering responsive websites, digital solutions and innovative IT services.'
                canonical='https://ppminfotech.com/project'
            />
            <PageHeader />
            <ProjectTabs/>
        </>
    )
}

export default ProjectPage