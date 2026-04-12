import classes from "../../styles/Signup.module.css";
import Button from "../Button";
import Checkbox from "../Checkbox";
import Form from "../forms/Form";
import TextInput from "../TextInput";

function SignupForm() {
  return (
    <div>
      <Form className={classes.signup}>
        <TextInput type="text" placeholder="Enter Name" icon="person" />

        <TextInput
          type="email"
          placeholder="Enter Email"
          icon="alternate_email"
        />

        <TextInput type="password" placeholder="Enter Password" icon="lock" />

        <TextInput
          type="password"
          placeholder="Confirm Password"
          icon="lock_clock"
        />

        <Checkbox text="I agree to the Terms &amp; Conditions" />

        <Button type="submit">
          <span>Submit Now</span>
        </Button>

        <div className="info">
          Already have an account? <a href="login.html">Login</a> instead.
        </div>
      </Form>
    </div>
  );
}

export default SignupForm;
