import { useState } from 'react'
import '../App.css'

function About() {

    return (
        <>
            <div>
                Aspiring computer science major looking for experience in this field. Open for whatever might be available to me.
            </div>
            <div>
                Links:
                <dl classname="links">
                    <dt>LinkedIn:</dt>
                    <dd></dd>
                    
                    <dt>Github:</dt>
                    <dd></dd>

                    <dt>Resume:</dt>
                    <dd></dd>

                    <dt></dt>
                    <dd></dd>
                </dl>
            </div>
            <div>
                Education:
                <dl classname="education">
                    <dt>University of Georgia</dt>
                    <dd>Franklin College of Arts & Sciences Athens</dd>
                    
                    <dt>Graduation Date:</dt>
                    <dd>December 2025</dd>

                    <dt>Major</dt>
                    <dd>Computer Science</dd>
                    
                    <dt>Relevant Courses</dt>
                    <dd>Data Structures, Computer Graphics, Software Development, Intro to Theory of Computing, Systems Programming, Programming Fundamentals</dd>
                </dl>
            </div>
            <div>
                Honors and Awards
                <dl classname="honors">
                    <dt>Deans List</dt>
                    <dd>Spring 2024 and Fall 2024</dd>
                </dl>
            </div>
            <div>
                Skills (Update this)
                <dl classname="skills">
                    <dt>Languages</dt>
                    <dd>Java, Kotlin, C++, C#, C</dd>
                    <dt>Applications</dt>
                    <dd>Microsoft Word, Microsoft Excel, Microsoft Powerpoint</dd>
                </dl>
            </div>
        </>
    )
}

export default About