export default function Form({
  handleSubmit,
  item,
  setItem,
  amount,
  setAmount,
}) {
  return (
    <div className="flex justify-center bg-green-200  ">
      <form
        className="flex py-5 items-center w-full max-w-3xl"
        onSubmit={handleSubmit}
      >
        <label className="text-xl font-semibold">
          What do you need for your trip?
        </label>
        <select
          id="amount"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="ml-5 mr-2 px-5 py-2 rounded-full bg-yellow-200 border-none shadow-md outline-none "
        >
          {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
            <option value={num} key={num}>
              {num}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={item}
          onChange={(e) => setItem(e.target.value)}
          placeholder="Item..."
          className=" px-6 py-2 text-md rounded-full bg-yellow-200 border-none shadow-md outline-none"
        />
        <input
          type="submit"
          value="ADD"
          className="ml-2 px-8 py-2 text-lg font-semibold rounded-full bg-teal-400 hover:bg-teal-300 shadow-md cursor-pointer"
        ></input>
      </form>
    </div>
  );
}
