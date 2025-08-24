import React from "react";
import { Card, Button, Row, Col, Badge } from "react-bootstrap";

const TourCard = ({ image, days, nights, rating, reviews, title, places, oldPrice, discount, price }) => {
  return (
    <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
      {/* Image */}
      <Card.Img variant="top" src={image} style={{ height: "250px", objectFit: "cover" }} />

      {/* Card Body */}
      <Card.Body>
        {/* Duration + Rating */}
        <Row className="mb-2">
          <Col>
            <span className="text-muted small">
              {days} days & {nights} nights
            </span>
          </Col>
          <Col className="text-end">
            <span className="text-success fw-bold">
              ⭐ {rating}{" "}
              <span className="text-muted small">({reviews})</span>
            </span>
          </Col>
        </Row>

        {/* Title */}
        <Card.Title className="fw-bold">{title}</Card.Title>

        {/* Places */}
        <Card.Text className="text-muted small">{places}</Card.Text>

        {/* Pricing */}
        <div className="mb-2">
          <span className="text-decoration-line-through text-muted me-2">
            {oldPrice}
          </span>
          <Badge bg="success" className="me-2">
            SAVE {discount}
          </Badge>
        </div>
        <h5 className="fw-bold text-dark">{price} /Adult</h5>
      </Card.Body>

      {/* Footer Buttons */}
      <Card.Footer className="bg-white border-0">
        <Button variant="warning" className="w-100 fw-bold text-white rounded-3">
          Request Callback
        </Button>
      </Card.Footer>
    </Card>
  );
};

export default TourCard;
