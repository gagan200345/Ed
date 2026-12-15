import AccountForm from "../Components/AccountForm";
import { postJSON } from "../api";

function register(user) {
  return fetch(
    "https://ed-backend-r5j2.onrender.com/api/auth/register",
    postJSON(user),
  );
}

export default function Register() {
  return <AccountForm signup request={register} />;
}
