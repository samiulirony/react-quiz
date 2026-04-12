import SignupForm from "../forms/SignupForm";
import Illustration from "../Illustration";

function Signup() {
  return (
    <>
      <h1>Create an account</h1>

      <div className="column">
        <Illustration />
        <SignupForm />
      </div>
    </>
  );
}

export default Signup;
