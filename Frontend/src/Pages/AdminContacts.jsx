import { useOutletContext } from "react-router-dom";
import { useAuth } from "../store/auth";
import AdminList from "../Components/AdminList";
export default function AdminContacts() {
  const { contacts, setContacts, errors } = useOutletContext();
  const { authorizationToken } = useAuth();
  function remove(id) {
    return fetch(
      `https://ed-backend-r5j2.onrender.com/api/admin/contacts/delete/${id}`,
      {
        method: "DELETE",
        headers: { Authorization: authorizationToken },
      },
    );
  }
  return (
    <AdminList
      inbox
      items={contacts}
      update={setContacts}
      error={errors.contacts}
      remove={remove}
    />
  );
}
