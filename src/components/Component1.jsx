import { useState } from 'react'
import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import heroImg from '../assets/hero.png'
import portrait from '../assets/Portrait.JPG'
import '../App.css'

function Component1() {

    return (
        <>
            <div>
                <div className="hero">
                    <img src={portrait} className="base" width="170" height="179" alt="" />
                </div>
                <div>
                    <p>Matthew Basil</p>
                    <p>\insert job title here/</p>
                </div>
            </div>
        </>
    )
}

export default Component1