import CustomerRow from "./customerRow";
import "../../../styles/data-table.css";

export default function CustomerTable({ rows }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>CUSTOMER</th>
            <th>ORDERS</th>
            <th>LIFETIME SPEND</th>
            <th>JOINED</th>
            <th>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => (
            <CustomerRow key={c.id} customer={c} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
