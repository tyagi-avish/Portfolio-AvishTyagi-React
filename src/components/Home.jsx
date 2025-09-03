import React from 'react'
import pdf from "../components/pdf/resume.pdf"
import hero from '../assets/hero/avish.jpg'
const Home = () => {
  return (
    <>
    <div className='container home'>
        <div className='left'>
            <h1 className='fade-text'>Avish Tyagi</h1>
            <a href={pdf} download="Avish resume.pdf" className='btn btn-outline-warning'>Download Resume</a>
        </div>
        <div className='right'>
            <div className='img'>
                <img src={hero}alt='avisimage'className='img2'/>
            </div>
        </div>
    </div>

    </>
  )
}

export default Home