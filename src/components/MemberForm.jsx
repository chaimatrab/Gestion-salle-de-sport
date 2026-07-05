import { useState } from "react";

function MemberForm ({addMember}) {
    const [member, setMember] = useState({
        id: Date.now(), //pour gener id unique
        firstName:"",
        lastName:"",
        age:"",
        subscription:"",
        date:"",
        image:"",
    });

    //fct appelé pour mettre à jour les champs du formulaire
    const handleChange = (e) => {
        setMember({
            ...member, //conserver les anciennes valeurs
            [e.target.name]: e.target.value, // mettre à jour uniquement champs modifier
        });
    }
    

    //fct appelé lors de validation du formulaire 
    const handleSubmit = (e) => {
        e.preventDefault(); //pour empecher le rechargement de la page

        //verifier que tous les champs sont remplis
        if(
            member.firstName === "" ||
            member.lastName === "" ||
            member.age === "" ||
            member.subscription === "" ||
            member.date === "" ||
            member.image === "" 
        ) {
            alert("Veuillez remplir tous les champs");
            return;
        }
        
        //ajout d'un nouvel abonnée
        addMember(member);
        //reinstaller du formulaire
        setMember({
            id: Date.now(), 
            firstName:"",
            lastName:"",
            age:"",
            subscription:"",
            date:"",
            image:"",
        })
    }

    return (
        <div className="Card shadow p-4">
            <h2 className="text-center mb-4">Ajouter un abonnée</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Nom</label>
                    <input type="text" name="lastName" className="form-control" value={member.lastName} onChange={handleChange}/>
                </div>
                <div className="mb-3">
                    <label className="form-label">Prénom</label>
                    <input type="text" name="firstName" className="form-control" value={member.firstName} onChange={handleChange}/>
                </div>
                <div className="mb-3">
                    <label className="form-label">Age</label>
                    <input type="number" name="age" className="form-control" value={member.age} onChange={handleChange}/>
                </div>
                <div className="mb-3">
                    <label className="form-label">Subscription</label>
                    <select name="subscription" className="form-select" value={member.subscription} onChange={handleChange}>
                    <option>Mensuel</option>
                    <option>Trimestriel</option>
                    <option>Annuel</option>
                    </select>
                </div>

                <div className="mb-3">
                    <label className="form-label">Date d'inscription</label>
                    <input type="date" name="date" className="form-control" value={member.date} onChange={handleChange}/>
                </div>

                <div className="mb-3">
                    <label className="form-label">URL de photo</label>
                    <input type="text" name="image" className="form-control" value={member.image} onChange={handleChange}/>
                </div>
                <button type="submit" className="btn btn-primary w-100">Ajouter</button>
            </form>
        </div>
    );
} 

export default MemberForm;