import { Form, Badge } from "react-bootstrap";
import { Eye, Trash2 } from "lucide-react";

import { useAuthStore } from "../../stores";
import { CustomTooltip } from "..";
import {
  formatDateShort,
  getRoleBadgeVariant,
  formatRoleName,
  isSuperAdmin,
} from "../../utils";
import { User } from "../../types";

const UserRow = ({
  user,
  onShowDetails,
  onDelete,
  isSelected,
  onToggleSelect,
  isProcessing,
}: {
  user: User;
  onShowDetails: (id: number) => void;
  onDelete: (user: User) => void;
  isSelected: boolean;
  onToggleSelect: (userId: number) => void;
  isProcessing: boolean;
}) => {
  const { user: currentUser } = useAuthStore();
  const isSuperAdminRole = isSuperAdmin(currentUser?.role);

  return (
    <tr
      key={user.id}
      className={isSelected ? "table-active" : ""}
      style={{
        backgroundColor: isSelected ? "rgba(13, 110, 253, 0.1)" : undefined,
      }}
    >
      <td className="align-middle text-center">
        {isProcessing ? (
          <div
            className="spinner-border spinner-border-sm text-primary"
            role="status"
          />
        ) : (
          <Form.Check
            id={`select-user-${user.id}`}
            type="checkbox"
            checked={isSelected}
            onChange={() => onToggleSelect(user.id as number)}
            aria-label={`Seleccionar ${user.firstName} ${user.lastName}`}
          />
        )}
      </td>
      <td className="text-nowrap">
        <img
          className="rounded-circle"
          style={{
            width: "32px",
            height: "32px",
            objectFit: "cover",
          }}
          src={user.avatar}
          alt={`${user.firstName} ${user.lastName}`}
        />{" "}
        <span
          className="d-inline-block text-truncate"
          style={{ maxWidth: "144px", verticalAlign: "middle" }}
        >
          {user.firstName} {user.lastName}
        </span>
      </td>
      <td
        className="text-truncate"
        style={{ maxWidth: "152px", verticalAlign: "middle" }}
      >
        {user.email}
      </td>
      {isSuperAdminRole && (
        <td className="align-middle">
          <Badge bg={getRoleBadgeVariant(user.role || "customer")}>
            {formatRoleName(user.role)}
          </Badge>
        </td>
      )}
      <td>{user.orderCount ?? user.orders?.length ?? 0}</td>
      <td>{formatDateShort(user.createdAt as string)}</td>
      <td className="text-nowrap align-middle">
        <CustomTooltip text="Ver detalles">
          <button
            onClick={() => onShowDetails(user.id as number)}
            className="btn btn-secondary me-2 d-inline-flex align-items-center justify-content-center rounded-circle"
            style={{ width: "40px", height: "40px", padding: 0 }}
          >
            <Eye size={18} />
          </button>
        </CustomTooltip>

        <CustomTooltip text="Eliminar">
          <button
            onClick={() => onDelete(user)}
            className="btn btn-secondary  d-inline-flex align-items-center justify-content-center rounded-circle"
            style={{ width: "40px", height: "40px", padding: 0 }}
          >
            <Trash2 size={18} />
          </button>
        </CustomTooltip>
      </td>
    </tr>
  );
};

export default UserRow;
