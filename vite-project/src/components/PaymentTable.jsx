 import React from "react";

function PaymentTable({ payments, onRowClick }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Supplier</th>
          <th>Bill Type</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        {payments.map((payment) => (
          <tr key={payment.id} onClick={() => onRowClick(payment)}>
            <td>{payment.supplier}</td>
            <td>{payment.billType}</td>
            <td>{payment.amount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default PaymentTable;