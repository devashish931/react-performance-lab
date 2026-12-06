import { MoreHorizontal } from "lucide-react";
import { money } from "../../../shared/utils";
import { format } from "date-fns";
import "../../../styles/order-row.css";

export default function OrderRow({ order, selected, onSelectionChange, onAction }) {
  const { id, customer, email, status, amount, date } = order;

  return (
    <tr>
      <td>
        <b>{id}</b>
      </td>
      <td>
        <div className="customer-cell">
          <div className="mini-avatar">
            {customer
              .split(" ")
              .map((x) => x[0])
              .join("")}
          </div>
          <div>
            {customer}
            <small>{email}</small>
          </div>
        </div>
      </td>
      <td>{format(new Date(date), "MMM dd, yyyy")}</td>
      <td>
        <span className={"status " + status.toLowerCase()}>{status}</span>
      </td>
      <td>
        <b>{money(amount)}</b>
      </td>
      <td>
        <button className="dots">
          <MoreHorizontal size={17} />
        </button>
      </td>
    </tr>
  );
}
