import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";

import {
  ProfileSidebar,
  ProfileMainContent,
  ProductsTable,
  UsersTable,
  AdminOrdersTable,
  Dashboard,
  CategoriesTable,
  SEO,
} from "../components";
import { adminMenuItems, ADMIN_SECTION_TITLES } from "../data/menuItems";

function Admin() {
  const { section = "dashboard" } = useParams();
  const navigate = useNavigate();

  const menuItems = useMemo(() => adminMenuItems, []);

  const setActiveSection = (newSection: string) => {
    navigate(`/admin/${newSection}`);
  };

  const renderSection = () => {
    switch (section) {
      case "dashboard":
        return <Dashboard />;
      case "profile":
        return <ProfileMainContent />;
      case "products":
        return <ProductsTable />;
      case "categories":
        return <CategoriesTable />;
      case "orders":
        return <AdminOrdersTable />;
      case "users":
        return <UsersTable />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      <SEO
        title={ADMIN_SECTION_TITLES[section] ?? "Panel de control"}
        noIndex
      />

      <Container
        fluid
        className="bg-light py-4"
        id="admin"
        style={{ maxWidth: "1280px" }}
      >
        <Row>
          <Col lg={3} className="mb-4">
            <ProfileSidebar
              menuItems={menuItems}
              setActiveSection={setActiveSection}
              activeSection={section}
            />
          </Col>

          <Col lg={9}>{renderSection()}</Col>
        </Row>
      </Container>
    </>
  );
}

export default Admin;
