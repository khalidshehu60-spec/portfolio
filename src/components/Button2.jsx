import './Button2.css'
import { FaPlay } from "react-icons/fa6";
import { Link } from 'react-router-dom';

function Button2 ({text, link}){
    return (
        <div className='btn2'>
              <Link 
              className='btn' 
              to={link}>
              {text}
              </Link>  
            <FaPlay className='btn-icon' />
        </div>
    )
}
export default Button2