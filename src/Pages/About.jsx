import React from 'react'
import img4 from "../assets/img4.svg"
import img5 from "../assets/img5.svg"
const About = () => {
  return (
    <>
      <section>
        <div>
          <img className='w-full' src={img4} alt="" />
        </div>
      </section>
      <section>
        <div>
          <img className='w-full' src={img5} alt="" />
        </div>
      </section>
    </>
  )
}

export default About