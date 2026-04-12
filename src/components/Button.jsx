import classes from "../styles/Button.module.css";

function Button({ children, className, ...rest }) {
  return (
    <>
      <button className={`${classes.Button} ${className}`} {...rest}>
        {children}
      </button>
    </>
  );
}

export default Button;
