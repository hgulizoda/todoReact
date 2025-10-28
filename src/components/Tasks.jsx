import Buttons from "./Buttons";

const Tasks = ({ text, onClick, className }) => {
  return (
    <>
      <p className={className} onClick={onClick}>
        {text}
      </p>
    </>
  );
};

export default Tasks;
