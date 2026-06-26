import { useState } from 'react'
import { ProjectBtns } from './ProjectButtons/ProjectBtns'
import classes from './Projects.module.css'
import { SitesExample } from './SitesExample/SitesExample'

export const Projects = () => {

    return (
        <div className={classes.Project}>
            <div className={classes.Project_container}>
                <h1 className={classes.title}>
                    Разработали и воплотили в <br /> жизнь более 200 сайтов
                </h1>

                <div className={classes.holder}>
                     <ProjectBtns />

                     <SitesExample />
                </div>
            </div>
        </div>
    )
}