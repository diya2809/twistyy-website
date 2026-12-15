"use client";
import { useState, useRef, createContext, useContext } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { products, whatsapp, type Product } from "../../shop";

function item(product: Product, id: number) {
  return { id, product, quantity: "1", colour: "As pictured", details: "" };
}
type Row = ReturnType<typeof item>;
const Cart = createContext<{
  rows: Row[];
  setRows: React.Dispatch<React.SetStateAction<Row[]>>;
  add: (lines: Row[]) => void;
} | null>(null);
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [rows, setRows] = useState<Row[]>([]);
  const counter = useRef(1);
  const dialog = useRef<HTMLDialogElement>(null);
  function add(lines: Row[]) {
    const entries = lines.map((line) => ({ ...line, id: counter.current++ }));
    setRows((old) => [...old, ...entries]);
    dialog.current?.showModal();
  }
  return (
    <Cart.Provider value={{ rows, setRows, add }}>
      {children}
      <button
        className="bag"
        aria-label="Shopping cart"
        onClick={() => dialog.current?.showModal()}
      >
        <ShoppingBag size={19} />
        {rows.length || ""}
      </button>
      <dialog className="basket" ref={dialog} aria-label="Shopping cart">
        <button className="float-right" onClick={() => dialog.current?.close()}>
          Close ×
        </button>
        <h3>Shopping cart</h3>
        {rows.length ? <Checkout /> : <p>Your cart is empty.</p>}
        <Link
          href="/#shop"
          className="more block mt-4"
          onClick={() => dialog.current?.close()}
        >
          Continue shopping
        </Link>
      </dialog>
    </Cart.Provider>
  );
}
export default function Checkout({ product }: { product?: Product }) {
  const cart = useContext(Cart)!;
  const [draft, setDraft] = useState(product ? [item(product, 0)] : []);
  const items = product ? draft : cart.rows;
  const setItems = product ? setDraft : cart.setRows;
  const palette = product ? "product-colours" : "cart-colours";
  const next = useRef(1);
  function update(id: number, changes: Partial<ReturnType<typeof item>>) {
    setItems(
      items.map((row) => (row.id === id ? { ...row, ...changes } : row)),
    );
  }
  const valid = items.every(
    (row) => /^[1-9]\d{0,2}$/.test(row.quantity) && row.colour.trim(),
  );
  const quoted = items.some((row) => row.product.price === null);
  const subtotal = items.reduce(
    (sum, row) => sum + Number(row.quantity) * (row.product.price ?? 0),
    0,
  );
  const total = quoted
    ? (subtotal ? "Priced items from ₹" + subtotal + " · " : "") +
      "Total on quotation"
    : "Estimated total from ₹" + subtotal;
  const message = [
    "Hi Twistyy.craft! I’d like to order:",
    ...items.map(({ product: p, quantity, colour, details }, index) =>
      [
        index +
          1 +
          ". " +
          p.name +
          " × " +
          quantity +
          " — " +
          (p.price ? "from ₹" + p.price * Number(quantity) : "quote requested"),
        "Colours: " + colour.trim(),
        "Customisation: " + (details.trim() || "None"),
      ].join("\n"),
    ),
    total,
    "Please confirm availability, delivery charges and final price.",
  ].join("\n\n");
  return (
    <div className="order">
      {items.map(({ id, product: p, quantity, colour, details }) => (
        <fieldset key={id}>
          {id !== 0 && (
            <>
              <button
                className="remove"
                onClick={() => setItems(items.filter((row) => row.id !== id))}
              >
                Remove
              </button>
              <label>
                Product
                <select
                  value={p.slug}
                  onChange={(e) =>
                    update(
                      id,
                      item(
                        products.find(
                          (option) => option.slug === e.target.value,
                        )!,
                        id,
                      ),
                    )
                  }
                >
                  {products.map((option) => (
                    <option key={option.slug} value={option.slug}>
                      {option.name}
                    </option>
                  ))}
                </select>
              </label>
            </>
          )}
          <div className="options">
            <label>
              Quantity
              <input
                type="number"
                min="1"
                max="999"
                value={quantity}
                onChange={(e) => update(id, { quantity: e.target.value })}
              />
            </label>
            <label>
              Colours
              <input
                list={palette}
                maxLength={60}
                value={colour}
                onChange={(e) => update(id, { colour: e.target.value })}
              />
            </label>
          </div>
          <label>
            Customisation (optional)
            <textarea
              placeholder="Wrapping, gift note or special requests"
              maxLength={180}
              value={details}
              onChange={(e) => update(id, { details: e.target.value })}
            />
          </label>
        </fieldset>
      ))}
      <datalist id={palette}>
        {["As pictured", "Blush pink", "Ivory", "Sage green", "Lilac"].map(
          (c) => (
            <option key={c} value={c} />
          ),
        )}
      </datalist>
      {product && (
        <button
          className="more"
          onClick={() => setItems([...items, item(product, next.current++)])}
        >
          + Add another item
        </button>
      )}
      <h3 aria-live="polite">
        {valid ? total : "Choose colours and a quantity of 1–999 per item."}
      </h3>
      <p>We’ll confirm colours, customisation and delivery costs in chat.</p>
      {product && (
        <button
          className="pill outlineBtn mb-3"
          disabled={!valid}
          onClick={() => cart.add(items)}
        >
          Add to cart
        </button>
      )}
      <a
        className="pill"
        aria-disabled={!valid}
        href={valid ? whatsapp(message) : undefined}
        target="_blank"
        rel="noopener noreferrer"
      >
        Order via WhatsApp ↗
      </a>
    </div>
  );
}
