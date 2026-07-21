import Aboutme from "../components/Aboutme";
import Header from "../components/Header";
import Button2 from "../components/Button2";
import khalid2 from '../assets/khalid2.png'
import Footer from "../components/Footer";
import './About.css';
import typing from '../assets/typing.png';

function About(){
    return(
        <>
        <Header />
        <div className="details-begin">
            <h1>About</h1>
        <p>Home / About</p>
        </div>
        <section className='man'>
                    <img src={khalid2} alt="hero" className='khalid3'/>
                <div className='section-main'>
                    <h2 className=''><span className='yellow'>--</span>About me</h2>
                    <h1>Who is <span className='name'>Khalid Shehu?</span></h1>
                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusantium debitis nihil dolorem, dolores perspiciatis totam non accusamus deleniti commodi incidunt, reiciendis iure itaque labore dolore nam est, quas aliquid eveniet!</p>
                
                    <div className='home-about-link'>
                        <Button2
                        text={'Download cv'}
                        />
                        
                    </div>
                </div>
            </section>
            <section className="vision">
                <p><span className="yellow">-</span>My Vision & Mission</p>
                <h1>My vision and Mission:</h1>
                <h1 className="yellow">Client Happiness</h1>
               <div className="mission">
                 <div className="mcont">
                    <h2>Our Vision</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit totam quam, odit incidunt quasi voluptates animi sunt labore excepturi aspernatur, modi vitae, quidem error dolores rem pariatur. Vel, quas distinctio.</p>
                </div>
                <div className="mcont" >
                    <h2>Our Mission</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit necessitatibus, rerum minus deleniti consectetur eum expedita ea accusamus laboriosam laborum ullam voluptatem error, iusto enim quisquam in ipsam modi. Numquam!</p>

                </div>
               </div>
                <img  className='typing' src={typing} alt="" />
            </section>
             <div className='cta'>
                <h1>Let's Create an <span className='yellow'>Amazing Project </span>Together!</h1>
           <a href=""
           className='cta-btn'
           >Contact Me</a>
            </div>
            <Footer />

        </>
    )
}

export default About;