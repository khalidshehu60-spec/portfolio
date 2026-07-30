import './Footer.css'
import Button2 from './Button2';
import { Link } from 'react-router-dom';
function Footer(){
    return(
        <>
        <section className='footer'>
            <div className='f-first-box'>
           
            <div className='port-project' >
                <h1 className='port-bt'>Let's <span className='name'>connect</span> there</h1>
            </div>
        </div>
        <div className='footerbox'>
                <div className='f-box'>
                <p className='log'>khalid.<span className='web'>Web</span></p>
                <p>
                    Have a website idea or need to improve your online presence? I'm here to help.
                    Whether you're launching a new business, redesigning an existing website, or
                    need a custom web solution, let's work together to create something fast,
                    modern, and tailored to your goals.
                </p>
                <div>

                </div>
            </div>
            <span >
                <p className='fotnav'>Navigation</p>
                <div className='fot-links'>
                 <Link to='/'>Home</Link>
                 <Link to='/About'>About</Link>
                 <Link to='/Services'>Services</Link>
                 <Link to='/Project'>Projects</Link>
                 <Link to='/'>Blogs</Link>
                </div>
            </span>
            <div>
                <p className='fotnav'>Contact</p>
                <p>08163790279</p>
                <p>khalidshehu60@gmail.com</p>
            </div>
            <div>
                <p className='fotnav1'>Get latest information</p>
                <div className='fbtn' >
                    <input
                    className='fbox2'
                     type="placholder"  value={'example@gmail.com'}/>
                    <button className='fbox1'> <Button2
                    text="submit" 
                    /></button>
                </div>
            </div>
        </div>
        <div className='flast'>
                   <p> copyright © 2026 <span style={{color:'#ffa900'}}>khalid. </span>All Rights Reserved.</p>
                   <p>user terms & conditions| privacy policy</p>
                </div>
        </section>
            </>
    )
}
export default Footer;