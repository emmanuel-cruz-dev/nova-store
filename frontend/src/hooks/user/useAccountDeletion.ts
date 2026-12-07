import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { getApiErrorDetail, userService } from "../../api";
import {
  accountDeletionSchema,
  AccountDeletionFormData,
} from "../../schemas/accountDeletionSchema";

export const useAccountDeletion = ({
  onLogout,
}: {
  userId: number;
  onLogout: () => void;
}) => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<AccountDeletionFormData>({
    resolver: zodResolver(accountDeletionSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      confirmText: "",
      password: "",
    },
  });

  const deleteAccount = async (password: string) => {
    await userService.deleteMyAccount(password);
    onLogout();
    navigate("/", { replace: true });
  };

  const onSubmit = async (data: AccountDeletionFormData) => {
    if (isDeleting) return;

    try {
      setIsDeleting(true);
      await deleteAccount(data.password);
    } catch (err) {
      const detail = getApiErrorDetail(err, "Error al eliminar la cuenta");

      if (detail.toLowerCase().includes("password is incorrect")) {
        setError("password", {
          type: "manual",
          message: "La contraseña es incorrecta",
        });
      } else {
        setError("password", {
          type: "server",
          message: detail,
        });
      }

      setIsDeleting(false);
    }
  };

  const resetForm = () => {
    reset();
    setShowPassword(false);
  };

  return {
    showPassword,
    setShowPassword,
    register,
    handleSubmit,
    onSubmit,
    errors,
    isDeleting,
    resetForm,
  };
};
