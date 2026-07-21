import { FaPlay } from 'react-icons/fa6'
import './Portfoliocard.css'
import medi from '../assets/medimonk.png';

function Portfoliocard({text1, text2, text3, text4, img}){
    return(
        <>
        <div className='port-container'>
            <img src={img} alt="hero" 
            className='port-img'
            />
            <div className='port-icons'>
                <p 
                className='port-details'
                >{text1}</p>
                <p
                className='port-details'
                >{text2}</p>
                <p
                className='port-details'
                >{text3}</p>
            </div>
            
            <div className='port-link-btn'>
                <h1>{text4}</h1>
                <FaPlay className='bot1' />
            </div>
        </div>
        </>
    )
}
export default Portfoliocard;