import { Placeholder } from "react-bootstrap";

function CategoryTableRowSkeleton() {
  return (
    <tr>
      <td className="align-middle text-center">
        <Placeholder animation="wave">
          <Placeholder style={{ width: 16, height: 16 }} className="rounded" />
        </Placeholder>
      </td>
      <td>
        <Placeholder animation="wave">
          <Placeholder xs={8} className="rounded" />
        </Placeholder>
      </td>
      <td>
        <Placeholder animation="wave">
          <Placeholder xs={6} className="rounded" />
        </Placeholder>
      </td>
      <td>
        <Placeholder animation="wave">
          <Placeholder xs={3} className="rounded" />
        </Placeholder>
      </td>
      <td>
        <Placeholder animation="wave">
          <Placeholder
            style={{ width: 52, height: 18 }}
            className="rounded-pill"
          />
        </Placeholder>
      </td>
      <td>
        <div className="d-flex gap-2">
          <Placeholder animation="wave">
            <Placeholder
              style={{ width: 32, height: 32 }}
              className="rounded-circle"
            />
          </Placeholder>
          <Placeholder animation="wave">
            <Placeholder
              style={{ width: 32, height: 32 }}
              className="rounded-circle"
            />
          </Placeholder>
        </div>
      </td>
    </tr>
  );
}

export default CategoryTableRowSkeleton;
