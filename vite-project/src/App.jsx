
 import React, { useState, useEffect } from "react";
import PaymentForm from "./components/PaymentForm";
import PaymentTable from "./components/PaymentTable";
import PaymentModal from "./components/PaymentModal";
import paymentData from "./data/paymentData.json";
import suppliers from "./data/suppliers.json";
import "./App.css";

function App() {
  const [payments, setPayments] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState(null);

  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("payments"));
    if (storedData) {
      setPayments(storedData);
    }
  }, []);

  const handleSave = (payment) => {
    const updatedPayments = [...payments, payment];
    setPayments(updatedPayments);
    localStorage.setItem("payments", JSON.stringify(updatedPayments));
  };

  return (
    <div className="container">
      <h1>{paymentData[0].title}</h1>

      <PaymentForm suppliers={suppliers} onSave={handleSave} />

      <PaymentTable payments={payments} onRowClick={setSelectedPayment} />

      {selectedPayment && (
        <PaymentModal
          payment={selectedPayment}
          onClose={() => setSelectedPayment(null)}
        />
      )}
    </div>
  );
}

export default App;