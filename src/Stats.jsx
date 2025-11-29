export default function Stats({ items }) {
  const itemsLength = items.length;
  const packedItems = items.filter((item) => item.packed).length;
  const donePercentage = Math.round((packedItems / itemsLength) * 100);

  return (
    <footer className="bg-green-200 py-7 text-center font-medium">
      <em>
        You have {itemsLength} items on you list, and you already packed{" "}
        {packedItems} ({donePercentage}%)
      </em>
    </footer>
  );
}
