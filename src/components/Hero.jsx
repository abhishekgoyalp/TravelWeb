import './Hero.css';

export const Hero = (props) => {
    return (
        <>
            {/* <div className="contact-container"> */}
            <div className={props.cName}>
                <div className="overlay"></div>
                {/* <img src={props.heroImg} alt="HeroImg" /> */}
                <div className="hero-text">
                    <h1>{props.title}</h1>
                    <p>{props.text}</p>
                    <a href={props.url} className={props.btnClass}>{props.buttonText}</a>
                </div>
            </div>
        </>
    )
}