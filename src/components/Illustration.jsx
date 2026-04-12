import imageSignup from "../assets/images/signup.svg";
import classes from "../styles/Illustration.module.css";

function Illustration() {
  return (
    <>
      <div className={classes.illustration}>
        <img src={imageSignup} alt="Signup" />
      </div>
    </>
  );
}

export default Illustration;
