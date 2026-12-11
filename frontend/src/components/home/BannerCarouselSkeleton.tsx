import { Container, Row, Col, Placeholder } from "react-bootstrap";

function BannerCarouselSkeleton() {
  return (
    <div
      className="py-2"
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)",
      }}
    >
      <Container>
        <Row
          className="align-items-center"
          xs={1}
          md={2}
          style={{ minHeight: 420 }}
        >
          <Col md={6} className="text-center">
            <Placeholder as="h1" animation="glow" className="mb-3">
              <Placeholder xs={8} />
            </Placeholder>

            <Placeholder
              as="p"
              animation="glow"
              className="mb-4 p-md-5 py-md-0"
            >
              <Placeholder xs={12} /> <Placeholder xs={10} />{" "}
              <Placeholder xs={7} />
            </Placeholder>

            <Placeholder animation="glow">
              <Placeholder.Button variant="primary" xs={4} />
            </Placeholder>
          </Col>

          <Col md={6} className="mb-4">
            <Placeholder as="div" animation="glow">
              <Placeholder
                className="rounded w-100 d-block"
                style={{ height: 320, backgroundColor: "#e9ecef" }}
              />
            </Placeholder>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default BannerCarouselSkeleton;
