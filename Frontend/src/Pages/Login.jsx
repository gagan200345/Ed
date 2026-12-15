import AccountForm from "../Components/AccountForm";
import { postJSON } from "../api";

function login(user) {
  return fetch(
    "https://ed-backend-r5j2.onrender.com/api/auth/login",
    postJSON(user),
  );
}

export default function Login() {
  return <AccountForm request={login} />;
}
