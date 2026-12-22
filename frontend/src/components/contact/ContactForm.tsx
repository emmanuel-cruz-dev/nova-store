import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import { Alert, Button, Card, Form, Spinner } from "react-bootstrap";
import { motion } from "motion/react";
import { Send, TriangleAlert } from "lucide-react";

import { ContactFormValues, contactSchema } from "../../schemas";
import { canSendMessage, registerSentMessage } from "../../utils";
import {
  MAX_PER_DAY,
  PUBLIC_KEY,
  SERVICE_ID,
  TEMPLATE_ID,
} from "../../constants";

export function ContactForm() {
  const [rateLimited, setRateLimited] = useState(() => !canSendMessage());

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  const messageLength = watch("message")?.length ?? 0;

  async function onSubmit(values: ContactFormValues) {
    if (values.website) {
      reset();
      return;
    }

    if (!canSendMessage()) {
      setRateLimited(true);
      return;
    }

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: values.name,
          user_name: values.name,
          user_email: values.email,
          subject: values.subject,
          message: values.message,
        },
        { publicKey: PUBLIC_KEY }
      );
      registerSentMessage();
      setRateLimited(!canSendMessage());
      toast.success("Mensaje enviado. ¡Gracias por escribirnos!");
      reset();
    } catch {
      toast.error(
        "No se pudo enviar el mensaje. Intentá de nuevo en unos minutos."
      );
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <Card className="shadow-sm">
        <Card.Body className="p-4">
          <Form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="row g-3">
              <Form.Group className="col-12 col-sm-6" controlId="contact-name">
                <Form.Label>Nombre</Form.Label>
                <Form.Control
                  type="text"
                  maxLength={60}
                  placeholder="Tu nombre"
                  autoComplete="name"
                  isInvalid={!!errors.name}
                  {...register("name")}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.name?.message}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="col-12 col-sm-6" controlId="contact-email">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="tu@email.com"
                  autoComplete="email"
                  isInvalid={!!errors.email}
                  {...register("email")}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.email?.message}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="col-12" controlId="contact-subject">
                <Form.Label>Asunto</Form.Label>
                <Form.Control
                  type="text"
                  maxLength={100}
                  placeholder="¿En qué podemos ayudarte?"
                  isInvalid={!!errors.subject}
                  {...register("subject")}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.subject?.message}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="col-12" controlId="contact-message">
                <Form.Label>Mensaje</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  minLength={10}
                  maxLength={300}
                  placeholder="Contanos sobre tu consulta, propuesta o comentario"
                  style={{ resize: "none" }}
                  isInvalid={!!errors.message}
                  {...register("message")}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.message?.message}
                </Form.Control.Feedback>
                <Form.Text className="d-block text-end">
                  {messageLength}/300
                </Form.Text>
              </Form.Group>

              <div
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px" }}
              >
                <label htmlFor="contact-website">No completar</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("website")}
                />
              </div>

              {rateLimited && (
                <div className="col-12">
                  <Alert
                    variant="warning"
                    className="d-flex align-items-center gap-2 mb-0"
                  >
                    <TriangleAlert size={18} className="flex-shrink-0" />
                    <span>
                      Llegaste al límite de {MAX_PER_DAY} mensajes por día.
                      Podés volver a escribir mañana.
                    </span>
                  </Alert>
                </div>
              )}

              <div className="col-12">
                <Button
                  type="submit"
                  variant="primary"
                  className="py-2 w-100 d-flex align-items-center justify-content-center gap-2"
                  disabled={isSubmitting || rateLimited}
                >
                  {isSubmitting ? (
                    <>
                      Enviando
                      <Spinner animation="border" size="sm" />
                    </>
                  ) : (
                    <>
                      Enviar mensaje
                      <Send size={18} />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </motion.div>
  );
}
