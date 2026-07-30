import ai from '../assets/ai.png';
import Header from '../components/Header';
import './Servicedetails.css';
import web1 from '../assets/web1.png'
import web2 from '../assets/web2.png'
import Featurecard2 from '../components/Featurecard2.jsx';
import Footer from '../components/Footer.jsx';
import Cta from '../components/Cta.jsx'
import Button2 from '../components/Button2.jsx';


function Servicedetails() {
    return (
        <>
        <Header />
        <div className='details-begin'>
            <h1>services</h1>
            <p>Home / Service Details</p>
        </div>
        <section className='service-details'>
            <div>
            <img src={ai} alt="ai" className='ai'/>
            </div>
            <h2>About Landing page service</h2>
            <p>I create modern, responsive landing pages tailored to your business goals. Whether you're launching a product, promoting a service, or running a marketing campaign, I build pages optimized for speed, user experience, and conversions.</p>
            <h1>services I provide include:</h1>
            <ul className='list'>
              <li>Custom design and layout</li>
                <li>Responsive design for all devices</li>
                <li>Modern UI/UX</li>
                <li>Social Media Integration</li>
                <li>SEO optimization</li>
                <li>Fast loading times</li>
                <li>Cross-Browser Compatibility</li>
                <li>Call-to-Action Sections</li>
            </ul>
            <div className='web-img'>
                <img src={web1} alt=""  className='web1'/>
                <img src={web2} alt="" className='web2' />
            </div>
            <h2>Top 8 Industries I cover in Website Development</h2>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatibus totam iure, earum perspiciatis autem similique suscipit explicabo iusto quaerat, natus ea unde inventore odit accusantium tempore debitis mollitia doloribus aperiam?</p>
            <div className='featuress'>
                <Featurecard2
                icon={'01'}
                text={'E-Commerce'}
                text1={'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatibus totam iure, earum perspiciatis'}
                />
                <Featurecard2
                icon={'02'}
                text={'Healthcare'}
                text1={'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatibus totam iure, earum perspiciatis'}
                />
                <Featurecard2
                icon={'03'}
                text={'Real Estate'}
                text1={'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatibus totam iure, earum perspiciatis'}
                />
                <Featurecard2
                icon={'04'}
                text={'Education'}
                text1={'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatibus totam iure, earum perspiciatis'}
                />
            </div>
            <div className='featuress'>
                <Featurecard2
                icon={'05'}
                text={'Finance'}
                text1={'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatibus totam iure, earum perspiciatis'}
                />
                <Featurecard2
                icon={'06'}
                text={'Hospitality'}
                text1={'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatibus totam iure, earum perspiciatis'}
                />
                <Featurecard2
                icon={'07'}
                text={'Fitness'}
                text1={'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatibus totam iure, earum perspiciatis'}
                />
                <Featurecard2
                icon={'08'}
                text={'Sports'}
                text1={'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatibus totam iure, earum perspiciatis'}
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
    );
}

export default Servicedetails;