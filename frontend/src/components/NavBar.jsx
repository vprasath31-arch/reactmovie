import { Link } from "react-router-dom"
import "../css/Navbar.css"

function NavBar(){
 return (
    <div>
        <nav>
        <Link to='/'>Movie Page</Link>
        <div>
            <Link to='/'>Home</Link>
            <Link to='/favourite'>Favourite</Link>
        </div>
        </nav>
    </div>
    
 )
}

export default NavBar