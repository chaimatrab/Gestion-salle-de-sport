//import de link 
import {Link} from "react-router-dom";

//creation de composant
function Navbar()
{
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary ">
            <div className="container">
                {/*Nom de l'application*/}
                <Link className="navbar-brand" to="/">GYMBox</Link>
                {/*btn pour version mobile*/}
                {/*data-bs-toggle="collapse" : pour indiquer que le menu est à replier*/}
                {/*data-bs-target="#menu" : pour indiquer l'id de menu à replier*/}
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu">
                <span className="navbar-toggler-icon"></span>
                </button>
                {/*menu */}
                <div className="collapse navbar-collapse" id="menu">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                        <Link className="nav-link" to="/">Home</Link>
                        </li>
                        {/*Liste des abonnes*/}
                        <li className="nav-item">
                            <Link className="nav-link" to="/members"> Members</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/AddMember"> AddMember</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/about"> About</Link>
                        </li> 
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;