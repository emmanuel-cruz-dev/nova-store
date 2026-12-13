import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { motion } from "motion/react";

import { useNewsletterSubscription } from "../../hooks";

function Newsletter() {
  const { email, setEmail, handleSubmit } = useNewsletterSubscription();

  return (
    <section
      style={{
        backgroundColor: "#0B5394",
        padding: "60px 0",
        width: "100%",
      }}
      id="newsletter"
    >
      <Container className="py-lg-4">
        <Row className="justify-content-center align-items-center">
          <Col xs={12} className="text-center">
            <motion.div
              className="d-flex justify-content-center align-items-center mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2
                className="mb-0"
                style={{
                  color: "white",
                  fontSize: "1.5rem",
                  fontWeight: "600",
                }}
              >
                Newsletter{" "}
                <span style={{ fontWeight: "400" }}>
                  ¡Recibí nuestras novedades en tu email!
                </span>
              </h2>
            </motion.div>

            <Form
              onSubmit={handleSubmit}
              className="d-flex justify-content-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="pill-bar"
                style={{
                  maxWidth: "600px",
                  paddingLeft: "18px",
                }}
              >
                <Form.Label htmlFor="email" className="visually-hidden">
                  Correo electrónico para el newsletter
                </Form.Label>
                <Form.Control
                  id="email"
                  name="email"
                  type="email"
                  className="pill-bar__input"
                  placeholder="Ingresá tu Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="off"
                />
                <Button type="submit" className="pill-bar__btn">
                  Suscribirse
                </Button>
              </motion.div>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Newsletter;
