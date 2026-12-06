import { MoreHorizontal } from "lucide-react";
import { money } from "../../../shared/utils";
import "../../../styles/product-row.css";

export default function ProductRow({ product, selected, onSelectionChange, onAction }) {
  const { id, image, name, sales, sku, category, price, stock, status } = product;

  return (
    <tr>
      <td>
        <input
          type="checkbox"
          checked={selected}
          onChange={(e) => onSelectionChange(id, e.target.checked)}
          aria-label={`Select ${name}`}
        />
      </td>

      <td>
        <div className="product-cell">
          <img src={image} alt={name} />
          <div>
            <b>{name}</b>
            <small>{sales} sales</small>
          </div>
        </div>
      </td>

      <td>{sku}</td>
      <td>{category}</td>

      <td>
        <b>{money(price)}</b>
      </td>

      <td>{stock} units</td>

      <td>
        <span className={`status ${status.toLowerCase()}`}>{status}</span>
      </td>

      <td>
        <button
          className="dots"
          onClick={() => onAction?.(product)}
          aria-label={`Actions for ${name}`}
        >
          <MoreHorizontal size={17} />
        </button>
      </td>
    </tr>
  );
}
