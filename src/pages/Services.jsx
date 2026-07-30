import './Services.css';
import Header from '../components/Header';
import Featurecard from '../components/Featurecard1';
import { MdOutlineWeb } from "react-icons/md";
import { RiPagesFill } from "react-icons/ri";
import { BsShopWindow } from "react-icons/bs";
import Button2 from '../components/Button2';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import Servicedetails from './Servicedetails';

function Services(){
    return(
        <>
        <Header />
        <div className='details-begin'>
            <h1>Services</h1>
        <p>Home / services</p>
        </div>
        <section >
            <div className='details22'>
                <h2><span className="yello">-</span>services</h2>
                            <div className='bot2'>
                            </div>
                             <div className='all-services'>
                                <h1 ><span className='yellow'>Services</span> I provide</h1>
                            </div>
            </div>
            <div className='service1'>
                <div className='home-services33'>
                <Featurecard
                    icon={<MdOutlineWeb className='feature-icon'/>}
                    text="Landing pages"
                    text1="High-converting landing pages designed for marketing campaigns and lead generation."
                    link="/servicedetails"
                />
                <Featurecard
                    icon={<RiPagesFill className='feature-icon'/>}
                    text="Web Development"
                    text1="Modern, responsive websites built to help businesses establish a strong online presence."
                    link="/servicedetails"
                />
                <Featurecard
                    icon={<BsShopWindow className='feature-icon'/>}
                    text="E-commerce stores"
                    text1="Secure online stores with payment integration and an easy-to-manage product catalog."
                    link="/servicedetails"
                />
                <Featurecard
                    icon={<MdOutlineWeb className='feature-icon'/>}
                    text="Website Maintenance"
                    text1="Ongoing support and updates to keep your website running smoothly."
                    link="/servicedetails"
                />
                <Featurecard
                    icon={<RiPagesFill className='feature-icon'/>}
                    text="Custom Web applications"
                    text1="Modern, responsive web applications built to help businesses establish a strong online presence."
                    link="/servicedetails"
                />
                <Featurecard
                    icon={<BsShopWindow className='feature-icon'/>}
                    text="portfolio websites"
                    text1="Showcase your work effectively with professionally designed portfolio websites."
                
                />
            </div>
            </div>
        </section>
        <section>
            <div className='cta'>
                <h1>Let's Create an <span className='yellow'>Amazing Project </span>Together!</h1>
           <a href=""
           className='cta-btn'
           >Contact Me</a>
            </div>
        </section>
        <Footer />
        </>
    )
}

export default Services;