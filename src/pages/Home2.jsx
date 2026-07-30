import Header from "../components/Header";
import Hero from "../components/Hero";
import Button2 from "../components/Button2";
import{ MdOutlineWeb } from "react-icons/md";
import { RiPagesFill } from "react-icons/ri";
import { BsShopWindow } from "react-icons/bs"
import Featurecard from "../components/Featurecard1.jsx";
import khalid2 from '../assets/khalid2.png'
import Portfoliocard from "../components/Portfoliocard";
import medi from '../assets/medimonk.png';
import laptop from '../assets/laptop.png';
import ecom from '../assets/ecom.png';
import { FaPhoneAlt } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import Footer from '../components/Footer.jsx';
import Aboutme from "../components/Aboutme.jsx";
import './Home.css';
function Home2(){
    return(
        <>
        <Header />
        <Hero />

        <section className="first-service-section">
            <h2><span className="yello">-</span>services</h2>
            <div className='bot2'>
                <Button2
                text="View all" 
                link='/Services'
                />
            </div>
             <div className='all-services'>
                <h1 ><span className='yellow'>Services</span> I provide</h1>
            </div>

            <div className='home-services'>
                <Featurecard
                    icon={<MdOutlineWeb className='feature-icon'/>}
                    text="Landing pages"
                    text1="High-converting landing pages designed for marketing campaigns and lead generation."
                />
                <Featurecard
                    icon={<RiPagesFill className='feature-icon'/>}
                    text="Web Development"
                    text1="Modern, responsive websites built to help businesses establish a strong online presence."
                />
                <Featurecard
                    icon={<BsShopWindow className='feature-icon'/>}
                    text="E-commerce stores"
                    text1="Secure online stores with payment integration and an easy-to-manage product catalog."
                />
                
            </div>
        </section>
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
        
        
            <section className='port-section'>
                <h2 className='section-main'><span className='yellow'>-</span> Portfolio</h2>
                 <div className='bot2'>
                <Button2
                text="View all" 
                link='/Project'
                />
            </div>
                <div className='port-project' >

                    <h1 className='port-btn'>My Latest <span className='name'>projects</span></h1>
                    
                </div>
                <div className='port-cards'>
                    <Portfoliocard 
                    img={medi}
                    text1={'Website'}
                    text2={'Web App'}
                    text3={'Landing page'}
                    text4={'Medimonk: A medical consultancy agency'}
                    />
                    <Portfoliocard 
                    img={laptop}
                    text1={'Website'}
                    text2={'Web App'}
                    text3={'Landing page'}
                    text4={'MD homes: A real estate agency'}
                    />
                    <Portfoliocard 
                    img={ecom}
                    text1={'Website'}
                    text2={'Web App'}
                    text3={'Landing page'}
                    text4={'Medimonk: A medical consultancy agency'}
                    />
                    <Portfoliocard 
                    img={laptop}
                    text1={'Website'}
                    text2={'Web App'}
                    text3={'Landing page'}
                    text4={'Medimonk: A medical consultancy agency'}
                    />
                </div>
            </section>
            <section className='home-last'>
                <h2 className='section-main'><span className='yellow'>-</span> Portfolio</h2>
                <div className='edu-project' >

                    <h1>My <span className='name'>Academic and <br/>
                        professional</span> journey</h1>
                    
                </div>
                <div className='edu-box '>
                    <div className='education-container'>
                        <h1>Education</h1>
                        <div className='school'>
                            <p>2024 - till present</p>
                            <h2>Umaru Musa Yar'adua University</h2>
                            <p>Bachelor of Laws</p>
                        </div>
                        <div className='school'>
                            <p>2016-2022</p>
                            <h2>FGC Ijanikin, Lagos State</h2>
                            <p>Secondary school</p>
                        </div>
                        <div className='school'>
                            <p>2009-2016</p>
                            <h2>Javy Modern Children's School, Lagos State</h2>
                            <p>Primary school</p>
                        </div>
                    </div>
                    <div className='education-container'>
                        <h1>Work experience</h1>
                        <div className='school'>
                            <p>2024 - till present</p>
                            <h2>Freelance web developer</h2>
                            <p>Javascript, React, Wordpress</p>
                        </div>
                        <div className='school'>
                            <p>2025-till present</p>
                            <h2>founder Umarket</h2>
                            <p>university marketplace</p>
                        </div>
                        <div className='school'>
                            <p>2026</p>
                            <h2>Web Developer: MD Homes</h2>
                            <p>Real-Estate Agency</p>
                        </div>
                    </div>
                </div>

            </section>
            <section className='pricing-section'>
                 <h2 className='section-main'><span className='yellow'>-</span> Pricing Table</h2>
                 <div className='bot2'>
                    <Button2
                    text="View all" 
                    />
                </div>
                <div className='price-project' >
                    <h1 className='port-btn'>My <span className='name'>pricing<br/> Model</span></h1>
                </div>
                <div className='pricing-box'>
                    <div className='mainbox2'>
                        <div className='second-box'>
                            <h2>monthly</h2>
                            <h1>$30<span className='naira-price'>/₦40,000</span></h1>
                        </div>
                     <div>
                            <p>Website maintenance</p>
                            <p>Responsive mobile design</p>
                            <p>Modern UI/UX</p>
                            <p>Google Maps integration</p>
                            <p>Domain & hosting assistance</p>
                            <p>30 days free support</p>
                        </div>
                    </div>
                      <div className='mainbox'>
                        <div className='second-box'>
                            <h2>One Time</h2>
                            <h1 className='price'>$60-$100<span className='naira-price'>/₦40-₦150,000</span></h1>
                        </div>
                        <div>
                            <p>Landing Page</p>
                            <p>Website Redesign</p>
                            <p>Portfolio Website</p>
                            <p>Responsive Mobile Design</p>
                            <p>Modern UI/UX</p>
                            <p>30 Days Free Support</p>
                        </div>
                    </div>
                      <div className='mainbox2'>
                        <div className='second-box'>
                            <h2>One Time</h2>
                            <h1 className='price'>$170-$470<span className='naira-price'>/₦250-₦700,000</span></h1>
                        </div>
                        <div>
                            <p>Business website</p>
                            <p>E-commerce website</p>
                            <p>Custom</p>
                            <p>Responsive mobile design</p>
                            <p>Modern UI/UX</p>
                            <p>30 days free support</p>
                        </div>
                    </div>
                </div>
                <h2>
                    --price may vary depending on project scope, features, and third-party integrations.
                </h2>
            </section>
            <section className='con-section'>
                <div>
                    <div className="cons">
                        <p><span className='con-btn'>—</span> Contact Me</p>
                        <h1>Let's Talk About <span className='con-btn'>Your Next Project</span></h1>
                        <p>
                        Have a website idea or need to improve your online presence? I'm here to help.
                        Whether you're launching a new business, redesigning an existing website, or
                        need a custom web solution, let's work together to create something fast,
                        modern, and tailored to your goals.
                        </p>
                        <p> <span><FaPhoneAlt className='con-icon' /></span>08163790279</p>
                        <p><span><BiLogoGmail className='con-icon'/></span>khalidshehu60@gmail.com</p>
                    </div>

                </div>
                <div className='conme-btn'>
                    <Button2
                text={'contact me'}
                />
                </div>
                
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

export default Home2;