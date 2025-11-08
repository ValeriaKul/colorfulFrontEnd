import "./_MainInfo.scss";
export default function MainInfo ({color, text}) {

    return (
        <div className="container-main_info">
            <div className="static_ball" id= {color}>
            </div>
            <p className="static_info">{text}</p>
        </div>
    )
}