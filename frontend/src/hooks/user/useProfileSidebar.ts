import { useState, useEffect } from "react";
import { toast } from "react-toastify";

import { useAuthStore } from "../../stores";
import { useUpdateUser } from "..";
import { SafeUser } from "../../types";

export const useProfileSidebar = () => {
  const { user, logout, updateUserProfile } = useAuthStore();
  const { updateUser, loading } = useUpdateUser();

  const [profileData, setProfileData] = useState({
    id: user?.id || null,
    email: user?.email || "",
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    avatar: user?.avatar || "",
  });

  const [newAvatarUrl, setNewAvatarUrl] = useState(user?.avatar || "");

  useEffect(() => {
    if (user) {
      setProfileData({
        id: user.id || null,
        email: user.email || "",
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        avatar: user.avatar || "",
      });
    }
  }, [user]);
  const [showAvatarModal, setShowAvatarModal] = useState(false);

  const handleAvatarChange = async () => {
    if (!newAvatarUrl) {
      alert("Por favor selecciona una URL de imagen válida");
      return;
    }

    if (newAvatarUrl === profileData.avatar) {
      setShowAvatarModal(false);
      return;
    }

    try {
      setProfileData((prev) => ({ ...prev, avatar: newAvatarUrl }));

      const updatedUser = await updateUser({
        ...profileData,
        avatar: newAvatarUrl,
      });

      updateUserProfile(updatedUser as SafeUser);
      setShowAvatarModal(false);
      toast.success("Avatar actualizado correctamente");
    } catch (error) {
      console.error("Error al actualizar el avatar:", error);
      toast.error("Error al actualizar el avatar");
      setNewAvatarUrl(profileData.avatar);
    }
  };

  const openAvatarModal = () => {
    setNewAvatarUrl(profileData.avatar);
    setShowAvatarModal(true);
  };

  const closeAvatarModal = () => {
    setShowAvatarModal(false);
  };

  const handleMenuClick = (menuId: string) => {
    if (menuId === "logout") {
      logout();
    }
    return menuId;
  };

  return {
    user,
    profileData,
    newAvatarUrl,
    setNewAvatarUrl,
    showAvatarModal,
    loading,
    handleAvatarChange,
    openAvatarModal,
    closeAvatarModal,
    handleMenuClick,
  };
};
