import LoginForm from "../forms/LoginForm";
import Illustration from "../Illustration";

function Login() {
  return (
    <>
      <h1>Login to Your Account</h1>

      <div className="column">
        <Illustration />
        <LoginForm />
      </div>
    </>
  );
}

export default Login;
