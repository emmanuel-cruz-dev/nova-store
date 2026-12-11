import { useState, SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Form, Button } from "react-bootstrap";
import { Search } from "lucide-react";

function SearchBar() {
  const [term, setTerm] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const cleanTerm = term.trim().replace(/\s+/g, " ");
    if (cleanTerm === "") {
      navigate("/products");
      return;
    }

    const params = new URLSearchParams({ search: cleanTerm });
    navigate(`/products?${params.toString()}`);
  };

  return (
    <section
      style={{
        backgroundColor: "#0B5394",
        padding: "10px 0",
        width: "100%",
      }}
      aria-label="Buscar productos"
    >
      <Container style={{ maxWidth: "840px" }}>
        <Form
          onSubmit={handleSubmit}
          role="search"
          className="d-flex justify-content-center"
        >
          <div
            className="pill-bar"
            style={{
              maxWidth: "720px",
              paddingLeft: "18px",
            }}
          >
            <Search
              size={18}
              aria-hidden="true"
              style={{
                color: "#0B5394",
                flexShrink: 0,
                marginRight: "8px",
              }}
            />
            <Form.Control
              type="search"
              name="search"
              placeholder="¿Qué estás buscando?"
              aria-label="Buscar productos"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              autoComplete="off"
              className="pill-bar__input"
            />
            <Button type="submit" className="pill-bar__btn">
              Buscar
            </Button>
          </div>
        </Form>
      </Container>
    </section>
  );
}

export default SearchBar;
