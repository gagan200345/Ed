import { useOutletContext } from "react-router-dom";
import { useAuth } from "../store/auth";
import AdminList from "../Components/AdminList";
export default function AdminUsers() {
  const { users, setUsers, errors } = useOutletContext();
  const { authorizationToken } = useAuth();
  function remove(id) {
    return fetch(
      `https://ed-backend-r5j2.onrender.com/api/admin/users/delete/${id}`,
      {
        method: "DELETE",
        headers: { Authorization: authorizationToken },
      },
    );
  }
  return (
    <AdminList
      items={users}
      update={setUsers}
      error={errors.users}
      remove={remove}
    />
  );
}
