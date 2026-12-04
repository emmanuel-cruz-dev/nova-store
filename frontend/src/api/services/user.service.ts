import { axiosInstance } from "../index";
import { User, SafeUser, UserRole } from "../../types";

export interface BackendUser {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar?: string | null;
  role: UserRole;
  created_at: string;
  is_active?: boolean;
  order_count?: number;
}

interface PaginatedUsersResponse {
  items: BackendUser[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

const DEFAULT_AVATAR = "https://i.imgur.com/p4HoTq6.jpeg";

export const mapBackendUser = (user: BackendUser): SafeUser => ({
  id: user.id,
  email: user.email,
  firstName: user.first_name,
  lastName: user.last_name,
  avatar: user.avatar || DEFAULT_AVATAR,
  role: user.role,
  createdAt: user.created_at,
  isActive: user.is_active ?? true,
  orderCount: user.order_count ?? 0,
});

const getUsers = async (): Promise<User[]> => {
  try {
    const response = await axiosInstance.get<PaginatedUsersResponse>(
      "/users?page=1&limit=100&is_active=true"
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return (response.data.items || []).map(mapBackendUser);
  } catch (error) {
    console.error("Error fetching users", error);
    throw error;
  }
};

const getMyProfile = async (): Promise<SafeUser> => {
  try {
    const response = await axiosInstance.get<BackendUser>("/users/me");

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return mapBackendUser(response.data);
  } catch (error) {
    console.error("Error fetching profile", error);
    throw error;
  }
};

const getUserById = async (id: number): Promise<User> => {
  try {
    const response = await axiosInstance.get<BackendUser>(`/users/${id}`);

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return mapBackendUser(response.data);
  } catch (error) {
    console.error("Error fetching user", error);
    throw error;
  }
};

const getCustomerUsers = async (): Promise<User[]> => {
  try {
    const response = await axiosInstance.get<PaginatedUsersResponse>(
      "/users?role=customer&page=1&limit=100&is_active=true"
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return (response.data.items || []).map(mapBackendUser);
  } catch (error) {
    console.error("Error fetching customer users", error);
    throw error;
  }
};

const getUserByRole = async (role: string, page = 1, limit = 10) => {
  try {
    const response = await axiosInstance.get<PaginatedUsersResponse>(
      `/users?role=${role}&page=${page}&limit=${limit}&is_active=true`
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return {
      data: (response.data.items || []).map(mapBackendUser),
      total: response.data.total ?? 0,
    };
  } catch (error) {
    console.error("Error fetching user by role", error);
    throw error;
  }
};

const updateMyProfile = async (
  userData: Pick<Partial<SafeUser>, "firstName" | "lastName" | "avatar">
): Promise<SafeUser> => {
  try {
    const payload: Record<string, string> = {};
    if (userData.firstName !== undefined) payload.first_name = userData.firstName;
    if (userData.lastName !== undefined) payload.last_name = userData.lastName;
    if (userData.avatar !== undefined) payload.avatar = userData.avatar;

    const response = await axiosInstance.put<BackendUser>("/users/me", payload);

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return mapBackendUser(response.data);
  } catch (error) {
    console.error("Error updating profile", error);
    throw error;
  }
};

const updateUser = async (userData: SafeUser): Promise<SafeUser> => {
  try {
    const payload: Record<string, string | undefined> = {
      first_name: userData.firstName,
      last_name: userData.lastName,
      avatar: userData.avatar,
    };

    const response = await axiosInstance.put<BackendUser>(
      `/users/${userData.id}`,
      payload
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return mapBackendUser(response.data);
  } catch (error) {
    console.error("Error updating user", error);
    throw error;
  }
};

const updateUserRole = async (
  userId: number,
  role: UserRole
): Promise<SafeUser> => {
  try {
    const response = await axiosInstance.patch<BackendUser>(
      `/users/${userId}/role`,
      { role }
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return mapBackendUser(response.data);
  } catch (error) {
    console.error("Error updating user role", error);
    throw error;
  }
};

const changePassword = async (
  currentPassword: string,
  newPassword: string
): Promise<{ message: string }> => {
  try {
    const response = await axiosInstance.post<{ message: string }>(
      "/users/me/change-password",
      {
        current_password: currentPassword,
        new_password: newPassword,
      }
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return response.data;
  } catch (error) {
    console.error("Error changing password", error);
    throw error;
  }
};

const deleteMyAccount = async (password: string): Promise<{ message: string }> => {
  try {
    const response = await axiosInstance.delete<{ message: string }>(
      "/users/me",
      {
        data: {
          confirmation_word: "DELETE",
          password,
        },
      }
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return response.data;
  } catch (error) {
    console.error("Error deleting account", error);
    throw error;
  }
};

const deleteUser = async (id: number): Promise<{ message: string }> => {
  try {
    const response = await axiosInstance.delete<{ message: string }>(
      `/users/${id}`
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return response.data;
  } catch (error) {
    console.error("Error deleting user", error);
    throw error;
  }
};

export const userService = {
  getUsers,
  getMyProfile,
  getUserById,
  getCustomerUsers,
  getUserByRole,
  updateMyProfile,
  updateUser,
  updateUserRole,
  changePassword,
  deleteMyAccount,
  deleteUser,
};
