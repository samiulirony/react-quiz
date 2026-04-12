import SignupForm from "../forms/SignupForm";
import Illustration from "../Illustration";

function Signup() {
  return (
    <>
      <h2>Create an account</h2>

      <div className="column">
        <Illustration />
        <SignupForm />
      </div>
    </>
  );
}

export default Signup;
