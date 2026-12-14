import { useEffect } from "react";
import { Modal, Button, Form, Row, Col, Spinner } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreditCard, MapPin } from "lucide-react";

import { ShippingFormData, shippingSchema } from "../../schemas/shippingSchema";
import { CheckoutPayload, PaymentMethod, SafeUser } from "../../types";

interface ShippingCheckoutModalProps {
  show: boolean;
  onHide: () => void;
  user: SafeUser | null;
  isProcessing: boolean;
  onConfirm: (payload: CheckoutPayload) => Promise<void>;
}

function ShippingCheckoutModal({
  show,
  onHide,
  user,
  isProcessing,
  onConfirm,
}: ShippingCheckoutModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ShippingFormData>({
    resolver: zodResolver(shippingSchema),
    defaultValues: {
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      email: user?.email || "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      country: "Argentina",
      paymentMethod: "credit_card",
      notes: "",
    },
  });

  useEffect(() => {
    if (show && user) {
      reset((prev) => ({
        ...prev,
        firstName: prev.firstName || user.firstName || "",
        lastName: prev.lastName || user.lastName || "",
        email: prev.email || user.email || "",
      }));
    }
  }, [show, user, reset]);

  const onSubmit = async (data: ShippingFormData) => {
    await onConfirm({
      shippingInfo: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        address: data.address,
        city: data.city,
        state: data.state,
        zipCode: data.zipCode,
        country: data.country,
      },
      paymentMethod: data.paymentMethod as PaymentMethod,
      notes: data.notes?.trim() || undefined,
    });
  };

  return (
    <Modal
      show={show}
      onHide={isProcessing ? undefined : onHide}
      centered
      size="lg"
      backdrop={isProcessing ? "static" : true}
      keyboard={!isProcessing}
    >
      <Modal.Header closeButton={!isProcessing}>
        <Modal.Title className="d-flex align-items-center gap-2">
          <MapPin size={22} className="text-primary" aria-hidden="true" />
          Datos de envío y pago
        </Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Modal.Body>
          <Row className="g-3">
            <Col md={6}>
              <Form.Group controlId="checkoutFirstName">
                <Form.Label>
                  Nombre <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  {...register("firstName")}
                  isInvalid={!!errors.firstName}
                  disabled={isProcessing}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.firstName?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="checkoutLastName">
                <Form.Label>
                  Apellido <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  {...register("lastName")}
                  isInvalid={!!errors.lastName}
                  disabled={isProcessing}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.lastName?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="checkoutEmail">
                <Form.Label>
                  Email <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="email"
                  {...register("email")}
                  isInvalid={!!errors.email}
                  disabled={isProcessing}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.email?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="checkoutPhone">
                <Form.Label>
                  Teléfono <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="tel"
                  placeholder="+54 11 1234-5678"
                  {...register("phone")}
                  isInvalid={!!errors.phone}
                  disabled={isProcessing}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.phone?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col xs={12}>
              <Form.Group controlId="checkoutAddress">
                <Form.Label>
                  Dirección <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Av. Corrientes 1234"
                  {...register("address")}
                  isInvalid={!!errors.address}
                  disabled={isProcessing}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.address?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="checkoutCity">
                <Form.Label>
                  Ciudad <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Buenos Aires"
                  {...register("city")}
                  isInvalid={!!errors.city}
                  disabled={isProcessing}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.city?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="checkoutState">
                <Form.Label>
                  Provincia / Estado <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="CABA"
                  {...register("state")}
                  isInvalid={!!errors.state}
                  disabled={isProcessing}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.state?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="checkoutZipCode">
                <Form.Label>
                  Código Postal <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="1043"
                  {...register("zipCode")}
                  isInvalid={!!errors.zipCode}
                  disabled={isProcessing}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.zipCode?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="checkoutCountry">
                <Form.Label>
                  País <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  {...register("country")}
                  isInvalid={!!errors.country}
                  disabled={isProcessing}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.country?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group controlId="checkoutPaymentMethod">
                <Form.Label className="d-flex align-items-center gap-2">
                  <CreditCard size={16} aria-hidden="true" />
                  Método de pago <span className="text-danger">*</span>
                </Form.Label>
                <Form.Select
                  {...register("paymentMethod")}
                  isInvalid={!!errors.paymentMethod}
                  disabled={isProcessing}
                >
                  <option value="credit_card">Tarjeta de crédito</option>
                  <option value="debit_card">Tarjeta de débito</option>
                  <option value="paypal">PayPal</option>
                  <option value="cash_on_delivery">Pago contra entrega</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group controlId="checkoutNotes">
                <Form.Label>Notas adicionales (opcional)</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  placeholder="Indicaciones para la entrega..."
                  {...register("notes")}
                  isInvalid={!!errors.notes}
                  disabled={isProcessing}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.notes?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={isProcessing}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" disabled={isProcessing}>
            {isProcessing ? (
              <>
                <Spinner
                  as="span"
                  animation="border"
                  size="sm"
                  role="status"
                  aria-hidden="true"
                  className="me-2"
                />
                Procesando pedido...
              </>
            ) : (
              "Confirmar pedido"
            )}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default ShippingCheckoutModal;
