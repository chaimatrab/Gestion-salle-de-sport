import {Link} from "react-router-dom";

function Home() {
    return (
        <div className="text-center">
            <h1 className="mb-4">Gestion d'une salle de sport</h1>
            <p className="lead">Bienvenue! Cette application est dédiée pour la gestion de salle de sport</p>
            <Link to="/members">Voir les abonnés</Link>
        </div>
    );
}

export default Home;