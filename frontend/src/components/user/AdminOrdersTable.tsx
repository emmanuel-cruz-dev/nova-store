import { Spinner, Badge, Card, Form, Accordion } from "react-bootstrap";
import { Calendar, User, Mail, Clipboard } from "lucide-react";

import { useAdminOrders } from "../../hooks/orders/useAdminOrders";
import {
  EmptySection,
  ErrorMessage,
  OrderItemsList,
  OrderTableSummary,
  OrdersSkeleton,
  SectionHeader,
} from "..";
import { getStatusBadge } from "../../utils/helpers/GetStatusBadge";
import { formatDateDetailed, formatPrice } from "../../utils";
import { Order } from "../../types";

function AdminOrdersTable() {
  const { orders, isLoading, error, handleUpdateStatus, updatingOrderId } =
    useAdminOrders();

  const handleStatusChange = (
    userId: number,
    orderId: string,
    newStatus: Order["status"]
  ) => {
    handleUpdateStatus(userId, orderId, newStatus);
  };

  return (
    <section>
      <div
        className="d-flex justify-content-between"
        style={{ marginBottom: "-16px" }}
      >
        <SectionHeader
          title="Gestión de órdenes"
          subtitle="Administra las órdenes del sistema"
        />

        <span className="mt-3">
          {!isLoading && orders.length > 0 && (
            <Badge bg="secondary">{orders.length} órdenes</Badge>
          )}
        </span>
      </div>

      {isLoading ? (
        <OrdersSkeleton />
      ) : error ? (
        <ErrorMessage message="Error al cargar las órdenes" />
      ) : orders.length === 0 ? (
        <EmptySection
          title="No hay órdenes registradas"
          message="Cuando los usuarios completen pedidos, aparecerán aquí para su gestión."
          icon={
            <Clipboard size={56} className="text-white" aria-hidden="true" />
          }
          showButton={false}
        />
      ) : (
        <Accordion
          alwaysOpen={false}
          className="d-flex flex-column gap-3 border-0"
          style={{ boxShadow: "none", overflow: "visible" }}
        >
          {orders.map((order, index) => (
            <Accordion.Item
              eventKey={String(index)}
              key={order.id}
              className="shadow-sm border-0"
              style={{ borderRadius: "0.5rem", overflow: "hidden" }}
            >
              <Card className="border-0">
                <Accordion.Header>
                  <div className="w-100 d-md-flex justify-content-between align-items-start">
                    <div className="mb-3 mb-md-0">
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <strong>Orden #{order.id.slice(0, 6)}</strong>
                        {getStatusBadge(order.status)}
                      </div>

                      <ul className="d-flex flex-wrap gap-3 custom__text-muted small p-0">
                        <li className="d-flex align-items-center gap-1">
                          <Calendar size={14} aria-hidden="true" />
                          {formatDateDetailed(order.createdAt)}
                        </li>
                        <li className="d-flex align-items-center gap-1">
                          <User size={14} aria-hidden="true" />
                          {order.userName || "Cliente"}
                        </li>
                        <li className="d-flex align-items-center gap-1">
                          <Mail size={14} aria-hidden="true" />
                          {order.userEmail || "Sin email"}
                        </li>
                      </ul>
                    </div>

                    <div className="d-flex flex-md-column justify-content-between gap-2 text-end me-md-3">
                      <div className="fw-bold fs-5 custom__text-primary">
                        ${formatPrice(order.total)}
                      </div>

                      {updatingOrderId === order.id ? (
                        <div className="d-flex align-items-center gap-2 mt-1 custom__text-muted small">
                          <Spinner
                            animation="border"
                            size="sm"
                            aria-hidden="true"
                          />
                          Actualizando estado...
                        </div>
                      ) : (
                        <>
                          <Form.Label
                            htmlFor={`status-${order.id}`}
                            className="visually-hidden"
                          >
                            Cambiar estado de la orden {order.id.slice(0, 6)}
                          </Form.Label>
                          <Form.Select
                            id={`status-${order.id}`}
                            name={`status-${order.id}`}
                            size="sm"
                            value={order.status}
                            disabled={updatingOrderId === order.id}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) =>
                              handleStatusChange(
                                order.userId,
                                order.id,
                                e.target.value as Order["status"]
                              )
                            }
                            style={{ width: "150px" }}
                          >
                            <option value="pending">Pendiente</option>
                            <option value="processing">Procesando</option>
                            <option value="shipped">Enviada</option>
                            <option value="completed">Completada</option>
                            <option value="cancelled">Cancelada</option>
                          </Form.Select>
                        </>
                      )}
                    </div>
                  </div>
                </Accordion.Header>

                <Accordion.Body>
                  {order.notes?.trim() && (
                    <div className="mb-4">
                      <h6 className="custom__text-muted mb-2">
                        Nota del cliente:
                      </h6>

                      <div
                        className="p-3 rounded border"
                        style={{
                          backgroundColor: "#f0f0f0",
                        }}
                      >
                        <p className="mb-0 text-break">{order.notes}</p>
                      </div>
                    </div>
                  )}

                  <h6 className="custom__text-muted mb-3">
                    Productos ({order.items.length})
                  </h6>

                  <OrderItemsList items={order.items} />

                  <OrderTableSummary
                    subtotal={order.subtotal}
                    shipping={order.shipping}
                    tax={order.tax}
                    total={order.total}
                  />
                </Accordion.Body>
              </Card>
            </Accordion.Item>
          ))}
        </Accordion>
      )}
    </section>
  );
}

export default AdminOrdersTable;
