import './Featurecard.css'
import { Link } from 'react-router-dom';
import { FaPlay } from "react-icons/fa6";

function Featurecard({text, text1, icon, link}){
    return(
        <>
        <div className='featurecard-container'>
            <div className='feature-details'>
                <span className='feature-icons'>{icon}</span>
                <h2>{text}</h2>
                <p>{text1}</p>
                <div className='feature-link'>
                    <Link to={link} className='learn-more'>learn more</Link>
                    <FaPlay  className='learn-more-icon'/>
                </div>
                
            </div>
        </div>
        </>
    )
}
export default Featurecard;