import ProductRow from "./productRow";
import "../../../styles/data-table.css";

export default function ProductTable({ products, selected, onSelectionChange }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>PRODUCT</th>
            <th>SKU</th>
            <th>CATEGORY</th>
            <th>PRICE</th>
            <th>STOCK</th>
            <th>STATUS</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <ProductRow
              key={product.id}
              product={product}
              selected={selected.includes(product.id)}
              onSelectionChange={(checked) => onSelectionChange(product.id, checked)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
