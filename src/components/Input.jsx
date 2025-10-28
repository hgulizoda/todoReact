import Buttons from "./Buttons";

const Input = ({ onSubmit, ref, updated }) => {
  return (
    <form className="flex gap-1" onSubmit={onSubmit}>
      <input
        ref={ref}
        type="text"
        placeholder="Enter your task..."
        className=" bg-gray-100 p-2.5 w-[400px] border border-gray-300 rounded-2xl outline-0"
      />
      <Buttons text={updated ? "Edited" : "Add"} type="add" />
    </form>
  );
};

export default Input;
