import './Header.css';

// Exercice 2 : Modifez le Header pour qu'il a che aussi la date du jour sous le sous-titre. Indice
// : en JavaScript, new Date().toLocaleDateString('fr-FR') retourne la date en français.

function Header(){
    return(
        <header className ="header">
            <h1 className="header-titre"> SenTransport </h1>
            <p className="header-date">
                {new Date().toLocaleDateString('fr-FR')}
            </p>
            <p className="header-soustitre">
                Votre guide du transport en commun a Dakar
            </p >
        </ header >
    );
}
export default Header ;