import { Link, useLocation } from "react-router";
import { useCart } from "../hooks/useCart.js";
import MenuItemCard from "./MenuItemCard.jsx";
import { CATEGORIES, CATEGORY_ICONS } from "../services/categories.js";

function MenuList({ items, activeCategory = "All", onCategoryChange }) {
  const location = useLocation();
  const { addToCart } = useCart();

  return (
    <>
      <div className="category-filter" aria-label="Filter menu by category">
        {CATEGORIES.map((category) => {
          const nextUrl =
            category === "All"
              ? location.pathname
              : `${location.pathname}?cat=${encodeURIComponent(category)}`;

          return (
            <Link
              key={category}
              to={nextUrl}
              className={`chip ${activeCategory === category ? "active" : ""}`}
              onClick={() => onCategoryChange?.(category)}
            >
              <img
                src={CATEGORY_ICONS[category] ?? "/icons/cat-all.svg"}
                alt=""
                aria-hidden="true"
                className="cat-icon"
              />
              {category}
            </Link>
          );
        })}
      </div>

      {items.length === 0 ? (
        <p className="muted">No items in this category yet.</p>
      ) : (
        <div className="grid">
          {items.map((item) => (
            <MenuItemCard key={item.id} item={item} onAdd={addToCart} />
          ))}
        </div>
      )}
    </>
  );
}

export default MenuList;
