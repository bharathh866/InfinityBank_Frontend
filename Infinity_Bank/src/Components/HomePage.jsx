import React from 'react';
import { Container, Row, Col, Button} from 'react-bootstrap';
import Cards from '../assets/Cards.png'
function HomePage() {
  return (
   <Container className="mt-5" >
  <Row className="align-items-center">
    {/* Left Text Section */}
    <Col lg={6} md={12}>
      <h1 className="fw-bold display-5">
        Meet the next<br />gen banking
      </h1>
      <p className="lead text-muted">
        Empowering Your Financial Journey to Infinity — Because Your Dreams Deserve Banking Without Limits
      </p>
      <div className="d-flex gap-3 mt-3">
        <Button variant="primary">Get started</Button>
        <Button variant="outline-dark">Contact us</Button>
      </div>
    </Col>

    {/* Right Image Section */}
    <Col lg={6} md={12} className="d-flex justify-content-center">
      <img
        src={Cards}
        alt="dashboard"
        className="img-fluid rounded shadow w-100"
        style={{ maxWidth: '500px' }}
      />
    </Col>
  </Row>
</Container>

  );
}

export default HomePage;
