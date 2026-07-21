import './Button2.css'
import { FaPlay } from "react-icons/fa6";

function Button2 ({text}){
    return (
        <div className='btn2'>
            <button className='btn'>
                {text} 
            </button>
            <FaPlay className='btn-icon' />
        </div>
    )
}
export default Button2