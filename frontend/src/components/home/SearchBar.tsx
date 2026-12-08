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
            style={{
              display: "flex",
              alignItems: "center",
              maxWidth: "720px",
              width: "100%",
              backgroundColor: "white",
              borderRadius: "25px",
              paddingLeft: "18px",
            }}
          >
            <Search
              size={18}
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
              style={{
                borderRadius: "25px 0 0 25px",
                padding: "10px 16px 10px 4px",
                border: "none",
                boxShadow: "none",
                fontSize: "1rem",
                backgroundColor: "transparent",
              }}
            />
            <Button
              type="submit"
              style={{
                backgroundColor: "#0B5394",
                border: "2px solid white",
                borderRadius: "25px",
                padding: "10px 38px",
                fontWeight: "600",
                fontSize: "1rem",
                whiteSpace: "nowrap",
              }}
            >
              Buscar
            </Button>
          </div>
        </Form>
      </Container>
    </section>
  );
}

export default SearchBar;
