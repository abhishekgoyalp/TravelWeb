import { Hero } from "../components/Hero"
import { Navbar } from "../components/Navbar"
import HomeImg from "../assets/HomeHeroImg.jpg"

export const Home = () => {
    return (
        <>
            <Navbar />
            <Hero
            cName="hero"
            heroImg={HomeImg}
            title="Your Journey Your Story"
            text="Choose Your Favorite Destination."
            url="/travel"
            btnClass="show"
            buttonText="Travel Plan" />
        </>
    )
}