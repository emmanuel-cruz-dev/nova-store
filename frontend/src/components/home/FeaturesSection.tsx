import { Container, Row, Col } from "react-bootstrap";
import { motion } from "motion/react";

import { useVisibleFeatures } from "../../hooks";
import HomeSectionHeader from "./HomeSectionHeader";
import { features } from "../../constants";

function FeaturesSection() {
  const visibleFeatures = useVisibleFeatures(features);

  return (
    <section className="py-5 bg-white" id="features">
      <HomeSectionHeader
        eyebrow="Beneficios que marcan la diferencia"
        heading="Comprá fácil, rápido y seguro"
      />
      <Container className="py-4 py-lg-5">
        <Row className="g-4 justify-content-center">
          {visibleFeatures.map((feature, index) => (
            <Col key={feature.id} xs={12} sm={6} md={4} lg className="d-flex">
              <motion.div
                className="feature-card w-100 d-flex flex-column align-items-center text-center p-4 rounded"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                style={{
                  backgroundColor: "#f8f9fa",
                  border: "1px solid #e9ecef",
                  transition: "box-shadow 0.25s ease, border-color 0.25s ease",
                }}
              >
                <div
                  className="d-flex align-items-center justify-content-center rounded-circle mb-3 bg-white shadow-sm"
                  style={{
                    width: "60px",
                    height: "60px",
                  }}
                >
                  <feature.icon />
                </div>

                <h3
                  className="fw-bold mb-2 custom__text-primary"
                  style={{ fontSize: "1.125rem", letterSpacing: "-0.01em" }}
                >
                  {feature.title}
                </h3>

                <p
                  className="custom__text-muted mb-0"
                  style={{ fontSize: "0.95rem", lineHeight: "1.5" }}
                >
                  {feature.subtitle}
                </p>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default FeaturesSection;
