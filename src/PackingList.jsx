import Items from "./Items";

export default function PackingList({
  items,
  setItems,
  handleTogglePack,
  handleCloseBth,
  sortBy,
  setSortBy,
  sortItems,
}) {
  function handleClearListBtn() {
    setItems([]);
  }
  function handleSortOptions(kind) {
    setSortBy(kind);
    setItems((currentItmes) => sortItems(currentItmes, kind));
  }
  return (
    <>
      <ul className="bg-orange-300 min-h-[50vh] py-10 px-5 flex items-start justify-start gap-x-10 w-full flex-wrap ">
        {/* <Items />
          <Items /> */}
        {items.map((item) => (
          <Items
            item={item}
            key={item.id}
            setItems={setItems}
            handleTogglePack={handleTogglePack}
            handleCloseBth={handleCloseBth}
          />
        ))}
      </ul>
      <div className="bg-orange-300 flex justify-center items-center py-5">
        <select
          className="py-3 px-10 mr-10 bg-amber-200 rounded-full"
          value={sortBy}
          onChange={(e) => handleSortOptions(e.target.value)}
        >
          <option value="inputOrder">Sort By Input Order</option>
          <option value="quantity">Sort By Quantity</option>
          <option value="items">Sort Items</option>
          <option value="unpacked">Unpacked Items</option>
        </select>
        <button
          className=" px-5 py-3 font-semibold rounded-full bg-teal-400 hover:bg-teal-300 shadow-md cursor-pointer"
          onClick={handleClearListBtn}
        >
          Clear List
        </button>
      </div>
    </>
  );
}
