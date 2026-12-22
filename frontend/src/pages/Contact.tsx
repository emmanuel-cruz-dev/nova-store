import { Col, Container, Row } from "react-bootstrap";
import { motion } from "motion/react";

import { ContactInfo, ContactForm } from "../components";

function Contact() {
  return (
    <Container as="section" className="py-5">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mb-5"
        style={{ maxWidth: 640 }}
      >
        <h1 className="display-6 fw-bold mb-3 custom__text-primary">
          Contacto
        </h1>
        <p className="lead text-body-secondary mb-0">
          ¿Querés ponerte en contacto con nosotros? Dejanos un mensaje y te
          responderemos a la brevedad.
        </p>
      </motion.header>

      <Row className="g-5 align-items-start">
        <Col md={6}>
          <ContactInfo />
        </Col>
        <Col md={6}>
          <ContactForm />
        </Col>
      </Row>
    </Container>
  );
}

export default Contact;
