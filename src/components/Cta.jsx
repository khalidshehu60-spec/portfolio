import Button2 from './Button2'
import './Cta.css'

function Cta(){
    return(
        <>
            <div className='cta'>
                <h1>Let's Create an <span className='yellow'>Amazing Project </span>Together!</h1>
            <Button2 
            text={'Contact Me'}
            />
            </div>
        </>
    )
}

export default Cta;