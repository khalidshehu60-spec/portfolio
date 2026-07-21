import './Hero.css'
import hero from '../assets/hero.png';
import Button2 from './Button2.jsx';
import Button1 from './Button1.jsx';
import { FaStarOfLife } from "react-icons/fa";

function Hero (){
    return (
        <>
        <div className='hero'>
            <div className='info' >
                <h2 className='start'>Hello there!</h2>
                <h1>I'm <span className='name'>Khalid Shehu</span> a website developer based in Nigeria</h1>
                <p>I am a passionate developer with experience in building modern web applications and collaborating with diverse teams.</p>
                <div className='button-container'>
                    <Button2 
                    text="Get started"
                    />
                    <Button1 
                text="Hire me"
                />
                </div>
            </div>
            <div className='hero-img-container'>
              <img src={hero} alt="hero" className='hero-img'/>
            </div>
        </div>
        <div className='skills'>
            <FaStarOfLife  className='star'/>
            <p>frontend development</p>
            <FaStarOfLife  className='star'/>
            <p>web development</p>
            <FaStarOfLife  className='star'/>
            <p>web deployment</p>
            <FaStarOfLife  className='star'/>
        </div>
       
        </>
    )
}
export default Hero