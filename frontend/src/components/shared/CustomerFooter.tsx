import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { Phone, Clock, Building, Mail } from "lucide-react";

import { Facebook, Instagram, Linkedin, Youtube } from "../../icons";

function CustomerFooter() {
  return (
    <Container className="py-4">
      <Row className="g-4 pt-3">
        <Col xs={12} md={6} lg={4} xl={3}>
          <header className="mb-3">
            <div className="d-flex align-items-center gap-2 mb-2">
              <img
                className="mb-1"
                src="/nova-store.ico"
                style={{ width: "36px", height: "36px" }}
                width={256}
                height={256}
                alt="Logo de NovaStore"
                loading="lazy"
              />
              <h2 className="fw-bold">
                Nova<span className="text-white fw-normal">Store</span>
              </h2>
            </div>
            <p className="mb-0">
              Tu tienda online con las últimas tendencias y los mejores precios.
              Calidad y estilo en cada artículo.
            </p>
          </header>

          <ul className="d-flex gap-3 mt-3 list-unstyled">
            <li>
              <a
                href="#"
                className="text-white hover-primary"
                aria-label="Facebook"
              >
                <Facebook />
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white hover-primary"
                aria-label="Instagram"
              >
                <Instagram />
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white hover-primary"
                aria-label="LinkedIn"
              >
                <Linkedin />
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white hover-primary"
                aria-label="YouTube"
              >
                <Youtube />
              </a>
            </li>
          </ul>
        </Col>

        <Col xs={12} md={6} lg={2} xl={2}>
          <p className="fw-bold mb-3">Navegación</p>
          <ul className="list-unstyled mb-0">
            <li className="mb-2">
              <Link
                to="/"
                className="fw-medium d-flex align-items-center gap-2"
              >
                <span className="text-primary">•</span>
                <small className="text-white">Inicio</small>
              </Link>
            </li>
            <li className="mb-2">
              <Link
                to="/products"
                className="fw-medium d-flex align-items-center gap-2"
              >
                <span className="text-primary">•</span>
                <small className="text-white">Productos</small>
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="fw-medium d-flex align-items-center gap-2"
              >
                <span className="text-primary">•</span>
                <small className="text-white">Contacto</small>
              </Link>
            </li>
          </ul>
        </Col>

        <Col md={6} lg={3} xl={2} className="d-none d-md-block">
          <p className="fw-bold mb-3">Atención al cliente</p>
          <div className="d-flex align-items-center mb-3">
            <Phone
              size={18}
              className="me-2 text-primary flex-shrink-0"
              aria-hidden="true"
            />
            <div className="small mb-0">
              <div className="fw-medium">0800 122 0338</div>
              <div className="custom__text-bg-dark">Línea gratuita</div>
            </div>
          </div>

          <div className="d-flex align-items-center mb-3">
            <Clock
              size={18}
              className="me-2 text-primary flex-shrink-0"
              aria-hidden="true"
            />
            <div className="small mb-0">
              <div>Lun a Vier 9 a 18 hs</div>
              <div>Sábados 9 a 13 hs</div>
            </div>
          </div>
        </Col>

        <Col md={6} lg={3} xl={2} className="d-none d-md-block">
          <p className="fw-bold mb-3">Venta telefónica</p>
          <div className="d-flex align-items-center mb-3">
            <Phone
              size={18}
              className="me-2 text-primary flex-shrink-0"
              aria-hidden="true"
            />
            <div className="small mb-0">
              <div className="fw-medium">0810 333 8700</div>
              <div className="custom__text-bg-dark">Línea nacional</div>
            </div>
          </div>
          <div className="d-flex align-items-center mb-3">
            <Clock
              size={18}
              className="me-2 text-primary flex-shrink-0"
              aria-hidden="true"
            />
            <div className="small mb-0">
              <div>Lun a Miér 8 a 23 hs</div>
              <div>Jue a Vier 8 a 20 hs</div>
            </div>
          </div>
        </Col>

        <Col xl={3} className="d-none d-xl-block">
          <p className="fw-bold mb-3">Servicios a empresas</p>
          <div className="d-flex align-items-center mb-3">
            <Building
              size={18}
              className="me-2 text-primary flex-shrink-0"
              aria-hidden="true"
            />
            <div className="small mb-0">
              <div className="fw-medium">Ventas corporativas</div>
              <div className="custom__text-bg-dark">Soluciones de ventas</div>
            </div>
          </div>
          <div className="d-flex align-items-center mb-3">
            <Mail
              size={18}
              className="me-2 text-primary flex-shrink-0"
              aria-hidden="true"
            />
            <div className="small mb-0">
              <div className="fw-medium">empresas@tienda.com</div>
              <div className="custom__text-bg-dark">Contacto directo</div>
            </div>
          </div>
        </Col>
      </Row>

      <hr
        className="my-4"
        style={{ border: "1px solid #fff", opacity: 0.5, width: "100%" }}
      />

      <Row>
        <p className="mb-1 small fw-semibold">
          Copyright © 2025 NovaStore. Desarrollado por{" "}
          <a
            href="https://emmanuel-cruz-dev.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white footer__developer-link"
            aria-label="Emmanuel Cruz"
            title="Emmanuel Cruz Portfolio"
          >
            Emmanuel Cruz
          </a>
          .
        </p>
        <p className="mb-0 small custom__text-bg-dark">
          Proyecto desarrollado con fines educativos. Las funcionalidades y
          datos de la tienda tienen fines ilustrativos.
        </p>
      </Row>
    </Container>
  );
}

export default CustomerFooter;
