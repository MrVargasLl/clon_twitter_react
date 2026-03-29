import { Link } from "react-router-dom"
import "../index.css" 



export const NavBar = () => {
    return (
        <>
        <div >
            <nav className="navbar" >
                <Link to="/">Home</Link>
                <Link to="/profile">Ver perfil</Link>
                <Link to="/login">Login</Link>
                
            </nav>
        </div>

        </>
    )
}
