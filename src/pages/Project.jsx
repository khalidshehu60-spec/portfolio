import Header from "../components/Header";
import { Link } from "react-router-dom";
import './Project.css';

function Project(){
    return(
        <>
        <Header />
        <div className='details-begin'>
            <h1>Projects</h1>
        <p>Home / projects</p>
        </div>
        </>
    )
}

export default Project;