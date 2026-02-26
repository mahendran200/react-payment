 import React from "react";

function PaymentModal({ payment, onClose }) {
  return (
    <div className="modalOverlay">
      <div className="modal">
        <h2>Payment Details</h2>
        <p><strong>Supplier:</strong> {payment.supplier}</p>
        <p><strong>Bill Type:</strong> {payment.billType}</p>
        <p><strong>Amount:</strong> {payment.amount}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default PaymentModal;