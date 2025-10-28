const Buttons = ({ text, type, onClick }) => {
  let name = "";
  let tip = "";
  if (type === "add") {
    name = "px-[20px] py-[5px] bg-slate-900 text-white rounded-2xl w-[100px] ";
    tip = "submit";
  } else if (type === "delete") {
    name = "py-[5px] bg-rose-800 text-white rounded-2xl w-[100px] ";
  } else if (type === "edit") {
    name = " py-[5px] bg-yellow-800 text-white rounded-2xl w-[100px] ";
  }

  return (
    <button className={name} type={tip} onClick={onClick}>
      {text}
    </button>
  );
};

export default Buttons;
