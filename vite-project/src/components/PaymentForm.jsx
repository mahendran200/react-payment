 import React, { useState } from "react";

function PaymentForm({ suppliers, onSave }) {
  const [supplier, setSupplier] = useState("");
  const [billType, setBillType] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newPayment = {
      id: Date.now(),
      supplier,
      billType,
      amount
    };

    onSave(newPayment);

    setSupplier("");
    setBillType("");
    setAmount("");
  };

  const selectedSupplier = suppliers.find(
    (sup) => sup.name === supplier
  );

  return (
    <form onSubmit={handleSubmit} className="form">
      <select
        value={supplier}
        onChange={(e) => {
          setSupplier(e.target.value);
          setBillType("");
        }}
        required
      >
        <option value="">Select Supplier</option>
        {suppliers.map((sup) => (
          <option key={sup.id} value={sup.name}>
            {sup.name}
          </option>
        ))}
      </select>

      {selectedSupplier && (
        <select
          value={billType}
          onChange={(e) => setBillType(e.target.value)}
          required
        >
          <option value="">Select Bill Type</option>
          {selectedSupplier.bills.map((bill, index) => (
            <option key={index} value={bill}>
              {bill}
            </option>
          ))}
        </select>
      )}

      <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />

      <button type="submit">Save</button>
    </form>
  );
}

export default PaymentForm;