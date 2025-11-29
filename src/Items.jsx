export default function Items({
  item,
  setItems,
  handleTogglePack,
  handleCloseBth,
}) {
  return (
    <li className="flex items-center text-xl  font-semibold ">
      <input
        type="checkbox"
        value={item.description}
        id={`item${item.id}`}
        className="w-5 h-5 accent-green-500"
        checked={item.packed}
        onChange={() => handleTogglePack(item.id)}
      />
      <label
        htmlFor={`item${item.id}`}
        className={`mx-3 ${
          item.packed ? "line-through decoration-blue-500" : ""
        }`}
      >
        {`${item.quantity} ${item.description}`}
      </label>
      <button onClick={() => handleCloseBth(item.id)}>❌</button>
    </li>
  );
}
