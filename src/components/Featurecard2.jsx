import './Featurecard2.css'

function Featurecard2({text, text1, icon, link}){
    return(
        <>
        <div className='featurecard-container'>
            <div className='feature-details'>
                <span className='feature-icons'>{icon}</span>
                <h2>{text}</h2>
                <p>{text1}</p>
            </div>
        </div>
        </>
    )
}
export default Featurecard2;