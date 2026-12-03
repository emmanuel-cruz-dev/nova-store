import { Badge } from "react-bootstrap";

import { statusConfig } from "../../constants";

export const getStatusBadge = (status: string) => {
  const config = statusConfig[status as keyof typeof statusConfig] || {
    variant: "secondary",
    text: status,
  };

  return (
    <Badge
      pill
      className={`bg-white border text-${config.variant} border-${config.variant}`}
    >
      {config.text}
    </Badge>
  );
};
