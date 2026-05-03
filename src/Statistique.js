import './Statistique.css';
// Exercice 3 : Créez un composant <Statistique /> qui affiche un chiffre et un libellé (par
// exemple 10 lignes ou 150 arrêts ). Placez-en trois dans App.js pour afficher des
// statistiques actives sur le réseau DDD. Pas besoin de props pour l'instant 
// dupliquez le composant en changeant le contenu directement (nous verrons les props au prochain lab). */

function Statistique(){
    return(
        <div className="statistique">
            <p className="statistique-libelle">Lignes</p>
            <p className="statistique-chiffre">10</p>
        </div>
    )
}

export default Statistique;