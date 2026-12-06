import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import { zodResolver } from "@hookform/resolvers/zod";
import { getApiErrorDetail, userService } from "../../api";
import { PasswordFormData, passwordSchema } from "../../schemas/authSchemas";

export function usePasswordChange({
  onPasswordChanged,
}: {
  onPasswordChanged: () => void;
}) {
  const [showPasswords, setShowPasswords] = useState({
    old: false,
    new: false,
    confirm: false,
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setError,
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const togglePasswordVisibility = (field: "old" | "new" | "confirm") => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const onSubmit = async (data: PasswordFormData) => {
    if (data.newPassword === data.oldPassword) {
      setError("newPassword", {
        type: "manual",
        message: "La nueva contraseña debe ser diferente a la anterior",
      });
      return;
    }

    try {
      await userService.changePassword(data.oldPassword, data.newPassword);

      onPasswordChanged();
      toast.success("Contraseña actualizada correctamente");
      reset();
    } catch (error) {
      const detail = getApiErrorDetail(
        error,
        "Error al actualizar la contraseña"
      );
      if (detail.toLowerCase().includes("current password is incorrect")) {
        setError("oldPassword", {
          type: "manual",
          message: "La contraseña anterior es incorrecta",
        });
      } else {
        toast.error(detail);
      }
      console.error("Error al actualizar la contraseña:", error);
    }
  };

  return {
    showPasswords,
    togglePasswordVisibility,
    register,
    handleSubmit,
    onSubmit,
    errors,
    isSubmitting,
  };
}
