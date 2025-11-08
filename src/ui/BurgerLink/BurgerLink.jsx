import "./_BurgerLink.scss";


export default function BurgerLink ({icon: Icon, text, color}){

    return (
        <div className="link__component">
            <Icon className={`burger-link__icon--${color}`} />
            <span className="burger-lik__text">{text}</span> 
        </div>
    )
}