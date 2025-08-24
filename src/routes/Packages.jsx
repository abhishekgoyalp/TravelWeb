import { Navbar } from "../components/Navbar"
import { Hero } from "../components/Hero"
import ServiceImg from "../assets/AboutHeroImg.jpg"
import { TourCard } from "../components/TourCard"
import { Container, Row, Col } from "react-bootstrap"

export const Packages = () => {
    return (
        <>
            <Navbar />
            <Hero
            cName="hero-mid"
            heroImg={ServiceImg}
            title="Packages"
            btnClass="hide" />
            <Container className="my-4">
      <Row xs={1} md={3} className="g-4">
        <Col>
          <TourCard
            image="https://example.com/switzerland.jpg"
            days={9}
            nights={8}
            rating={4.9}
            reviews={523}
            title="Best Of Switzerland & Italy | Roman Streets To Snowy Alps"
            places="2D Rome • 1D Florence • 2D Venice • 4D Zurich"
            oldPrice="₹2,65,185"
            discount="₹1,21,985"
            price="₹1,43,200"
          />
        </Col>
        <Col>
          <TourCard
            image="https://example.com/norway.jpg"
            days={9}
            nights={8}
            rating={4.8}
            reviews={240}
            title="Scandinavian Snow Escape | Northern Nights & Winter Lights"
            places="2D Copenhagen • 1D Geilo • 1D Oslo • 3D Stockholm"
            oldPrice="₹3,87,030"
            discount="₹96,030"
            price="₹2,91,000"
          />
        </Col>
        <Col>
          <TourCard
            image="https://example.com/paris.jpg"
            days={8}
            nights={7}
            rating={4.5}
            reviews={32}
            title="Europe Golden Trio | Switzerland, Amsterdam & Paris Tour"
            places="2D Amsterdam • 2D Paris • 3D Lucerne • 1D Zurich"
            oldPrice="₹2,24,900"
            discount="₹51,900"
            price="₹1,73,000"
          />
        </Col>
      </Row>
    </Container>
        </>
    )
}