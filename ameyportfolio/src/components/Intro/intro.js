import React from 'react'
import './intro.css';
import bg from '../../images/bg.png'
import btnImg from '../../images/btnImg.png'
import { Button, Link } from 'react-scroll';

const Intro = () => {
  return (
    <section id='intro'>
        <div className='introContent'>
            <span className='hello'>Hello, </span>
            <span className='introText'>I'm</span> <span className='introName'>Amey Mali</span> <br/>Website Designer
            <p className='introPara'></p>
            <Link><Button className='btn'/><img src={btnImg} alt='Hire' className='btnImg'/>Hire Me </Link>
        </div>
        <img src={bg} alt='Profile' className='bg'/>
    </section>
  )
}

export default Intro;