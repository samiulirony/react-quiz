import classes from "../../styles/LoginForm.module.css";
import Button from "../Button";
import TextInput from "../TextInput";
import Form from "./Form";

function LoginForm() {
  return (
    <>
      <Form className={classes.login}>
        <TextInput
          type="text"
          placeholder="Enter Email"
          icon="alternate_email"
        />

        <TextInput type="password" placeholder="Enter Password" icon="lock" />

        <Button type="login">
          <span>Submit Now</span>
        </Button>

        <div className="info">
          Don't have an account? <a href="signup.html">Signup</a> instead.
        </div>
      </Form>
    </>
  );
}

export default LoginForm;
