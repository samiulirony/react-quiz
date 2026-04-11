import quizthumb from "../../assets/images/quiz-thumbnail/01.jpg";
import classes from "../../styles/Video.module.css";

function Video() {
  return (
    <>
      <a href="quiz.html">
        <div className={classes.video}>
          <img src={quizthumb} alt="Video Title" />
          <p>React for Beginners: Build Your First App</p>
          <div className={classes.qmeta}>
            <p>10 Questions</p>
            <p>Score : Not taken yet</p>
          </div>
        </div>
      </a>
    </>
  );
}

export default Video;
