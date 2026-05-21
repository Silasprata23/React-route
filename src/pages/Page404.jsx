import { Link } from "react-router-dom"
import face from "../assets/Face.svg"
import arrow from "../assets/Arrow.svg"
import "./style/style.css"


export const Page404 = () => {
    return(
        <div className="notFoud">
        <span>404</span>
        <img src={face} alt="" />
        <Link> <img src={arrow} alt="" /> Go Home</Link>
        </div>
    )
}