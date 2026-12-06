import { MoreHorizontal } from "lucide-react";
import { money } from "../../../shared/utils";
import { format } from "date-fns";
import "../../../styles/customer-row.css";

export default function CustomerRow({ customer, selected, onSelectionChange, onAction }) {
  const { id, name, email, orders, spent, joined } = customer;

  return (
    <tr key={id}>
      <td>
        <div className="customer-cell">
          <div className="mini-avatar">
            {name
              .split(" ")
              .map((x) => x[0])
              .join("")}
          </div>
          <div>
            <b>{name}</b>
            <small>{email}</small>
          </div>
        </div>
      </td>
      <td>{orders}</td>
      <td>
        <b>{money(spent)}</b>
      </td>
      <td>{format(new Date(joined), "MMM dd, yyyy")}</td>
      <td>
        <button className="dots">
          <MoreHorizontal size={17} />
        </button>
      </td>
    </tr>
  );
}
