import { useState } from 'react'
import '../App.css'

function Projects() {

    return (
        <>
            <div>
                <p>Github: (insert link here)</p>
                <ul>
                    <li>
                        <strong>Untitled Bus App</strong> — Athens, GA <br></br>
                        <em>Association for Computing Machinery Open-Source Project | September 2023 – February 2024</em>
                        <ul>
                            <li>Developed an intuitive navigation bar from scratch for an android application using Jetpack Compose and the Android Studio IDE.</li>
                        </ul>
                    </li>

                    <li>
                        <strong>Gallery App</strong> — Athens, GA <br></br>
                        <em>CSCI1302 | Fall 2023</em>
                        <ul>
                            <li>Leveraged JavaFX to develop an application that makes use of the iTunes API in order to dynamically render album cover images.</li>
                            <li>Utilized multi-threading to prevent the application from freezing up during runtime.</li>
                        </ul>
                    </li>

                    <li>
                        <strong>Community Resource Forum</strong> — Athens, GA <br></br>
                        <em>Devdogs | Fall 2025</em>
                        <ul>
                            <li>Contributed to event calendar feature by working with SQL databases.</li>
                        </ul>
                    </li>
                </ul>
            </div>
        </>
    )
}

export default Projects