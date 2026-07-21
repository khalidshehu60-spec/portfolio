import './Aboutme.css';
import khalid2 from '../assets/khalid2.png';
import Button2 from './Button2';
function Aboutme(){
    return(
        <>
         <section className='me'>
                    <img src={khalid2} alt="hero" className='khalid2'/>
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
        </>
    )
};

export default Aboutme;