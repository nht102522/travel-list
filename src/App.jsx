import { useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";

const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: false, createdAt: 1 },
  { id: 2, description: "Socks", quantity: 12, packed: true, createdAt: 2 },
];
export default function App() {
  const [item, setItem] = useState("");
  const [amount, setAmount] = useState(1);
  const [items, setItems] = useState(initialItems);
  const [sortBy, setSortBy] = useState("inputOrder");

  function sortItems(list, kind) {
    if (kind === "inputOrder") {
      return [...list].sort((a, b) => a.createdAt - b.createdAt);
    }
    if (kind === "quantity") {
      return [...list].sort((a, b) => a.quantity - b.quantity);
    }
    if (kind === "items") {
      return [...list].sort((a, b) =>
        a.description.localeCompare(b.description)
      );
    }
    if (kind === "unpacked") {
      return [...list].sort((a, b) => Number(a.packed) - Number(b.packed));
    }
    return list;
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(e);
    if (!item) return;
    //Update Items Array
    const newItem = {
      quantity: amount,
      description: item,
      id: Date.now(),
      packed: false,
      createdAt: Date.now(),
    };

    setItems((prevItems) => sortItems([...prevItems, newItem], sortBy));
    console.log(items);
    setAmount(1);
    setItem("");
  }
  function handleTogglePack(id) {
    setItems((prevItems) => {
      const updated = prevItems.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      );
      return sortItems(updated, sortBy);
    });
  }
  function handleCloseBth(id) {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  }

  return (
    <div>
      <Logo />
      <Form
        handleSubmit={handleSubmit}
        item={item}
        setItem={setItem}
        amount={amount}
        setAmount={setAmount}
      />
      <PackingList
        items={items}
        setItems={setItems}
        handleTogglePack={handleTogglePack}
        handleCloseBth={handleCloseBth}
        sortBy={sortBy}
        setSortBy={setSortBy}
        sortItems={sortItems}
      />
      <Stats items={items} />
    </div>
  );
}
