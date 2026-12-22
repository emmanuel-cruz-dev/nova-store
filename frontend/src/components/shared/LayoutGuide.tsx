import { useEffect, useState } from "react";

const COLUMNS = 12;
const EDGE = "calc(var(--bs-gutter-x, 1.5rem) * 0.5)";

export function LayoutGuide() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "g") {
        e.preventDefault();
        setVisible((v) => !v);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="position-fixed top-0 start-0 w-100 h-100 pe-none"
      style={{ zIndex: 9999 }}
    >
      <div className="container position-relative h-100">
        <div
          className="position-absolute top-0 bottom-0"
          style={{ left: EDGE, width: 1, background: "rgb(255 0 0 / 0.6)" }}
        />
        <div
          className="position-absolute top-0 bottom-0"
          style={{ right: EDGE, width: 1, background: "rgb(255 0 0 / 0.6)" }}
        />

        <div className="row h-100">
          {Array.from({ length: COLUMNS }, (_, i) => (
            <div
              key={i}
              className={`col-3 col-md-1 h-100 ${
                i >= 4 ? "d-none d-md-block" : ""
              }`}
            >
              <div
                className="h-100"
                style={{ background: "rgb(255 0 0 / 0.1)" }}
              />
            </div>
          ))}
        </div>
      </div>

      <div
        className="position-absolute top-0 bottom-0 start-50"
        style={{ width: 1, background: "rgb(0 0 255 / 0.4)" }}
      />

      <div
        className="position-absolute bottom-0 start-0 m-2 px-2 py-1 rounded bg-black text-white font-monospace"
        style={{ fontSize: 10 }}
      >
        <span className="d-sm-none">xs</span>
        <span className="d-none d-sm-inline d-md-none">sm</span>
        <span className="d-none d-md-inline d-lg-none">md</span>
        <span className="d-none d-lg-inline d-xl-none">lg</span>
        <span className="d-none d-xl-inline d-xxl-none">xl</span>
        <span className="d-none d-xxl-inline">xxl</span>
      </div>
    </div>
  );
}
