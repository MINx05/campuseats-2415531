import { useState } from "react";
import { useSubscription } from "../hooks/useSubscription.js";
import {
  subscribeToMenu,
  addMenuItem,
  setItemAvailable,
  deleteMenuItem,
} from "../services/vendors.js";
import { CATEGORIES, CATEGORY_ICONS } from "../services/categories.js";
import { useOnlineStatus } from "../hooks/useOnlineStatus.js";

const EMPTY = {
  name: "",
  description: "",
  price: "",
  category: "",
  photoUrl: "",
};

function MenuManager({ vendorId }) {
  const [category, setCategory] = useState("All");
  const { data: menu } = useSubscription(
    subscribeToMenu,
    [vendorId, category],
    [],
  );
  const [values, setValues] = useState(EMPTY);
  const [error, setError] = useState("");
  const handleChange = (e) =>
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const [note, setNote] = useState("");
  const online = useOnlineStatus();

  async function handleAdd(e) {
    e.preventDefault();
    const price = Number(values.price);
    if (!values.name.trim() || !(price > 0))
      return setError("Name and a price above 0 are required.");

    setError("");

    if (!online) {
      const item = { ...values, name: values.name.trim(), price };
      addMenuItem(vendorId, item, null).catch((err) =>
        console.error("Not sent:", err),
      );
      setValues(EMPTY);
      e.target.reset();
      setNote("Saved on this device. It will sync when you are back online.");
      return;
    }
  }

  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => (
          <li key={item.id} className="cart-line">
            <p className="cart-name">
              {item.name} · RM
              {Number(item.price).toFixed(2)}
            </p>
            <label>
              <input
                type="checkbox"
                checked={item.available}
                onChange={(e) =>
                  setItemAvailable(vendorId, item.id, e.target.checked)
                }
              />{" "}
              Available
            </label>
            <button
              type="button"
              className="link danger"
              onClick={() => deleteMenuItem(vendorId, item.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>
        {["name", "description", "price", "category", "photoUrl"].map((f) =>
          f === "category" ? (
            <select
              key={f}
              name={f}
              value={values[f]}
              onChange={handleChange}
              required
            >
              <option value="">Choose a category</option>
              {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          ) : (
            <input
              key={f}
              name={f}
              placeholder={f === "photoUrl" ? "Photo link (optional)" : f}
              type={f === "price" ? "number" : "text"}
              value={values[f]}
              onChange={handleChange}
            />
          ),
        )}
        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}
        {note && (
          <p className="pending-note" role="status">
            {note}
          </p>
        )}
        <button type="submit" className="btn">
          Add item
        </button>
      </form>
    </div>
  );
}

export default MenuManager;
