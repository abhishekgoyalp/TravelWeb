import { Hero } from "../components/Hero"
import { Navbar } from "../components/Navbar"
import AboutImg from "../assets/AboutHeroImg.jpg"

export const About = () => {
    return (
        <>
            <Navbar />
            <Hero
            cName="hero-mid"
            heroImg={AboutImg}
            title="About"
            btnClass="hide" />
        </>
    )
}