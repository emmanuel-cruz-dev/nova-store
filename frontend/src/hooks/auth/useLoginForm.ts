import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useAuthStore } from "../../stores";
import { hasAdminAccess } from "../../utils";
import { loginSchema, LoginFormData } from "../../schemas/authSchemas";

export function useLoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const { login } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    if (authLoading) return;

    setAuthLoading(true);

    try {
      const loggedUser = await login(data.email, data.password);

      if (hasAdminAccess(loggedUser.role)) {
        navigate("/admin/dashboard", { replace: true });
      } else if (from && from !== "/login") {
        navigate(from, { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (error: unknown) {
      setAuthLoading(false);
      const message =
        error instanceof Error
          ? error.message
          : "Correo electrónico o contraseña incorrectos";

      if (message.toLowerCase().includes("correo electrónico no está")) {
        setError("email", {
          type: "manual",
          message,
        });
      } else {
        setError("password", {
          type: "manual",
          message,
        });
      }
    }
  };

  return {
    showPassword,
    setShowPassword,
    register,
    handleSubmit,
    onSubmit,
    errors,
    authLoading,
  };
}
