import React, { useState } from "react";

function TransactionForm({ addTransaction }) {
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!desc || !amount || amount <= 0) {
      alert("Please enter valid details");
      return;
    }

    addTransaction({
      id: Date.now(),
      description: desc,
      amount: Number(amount),
      type,
    });

    setDesc("");
    setAmount("");
    setType("income");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        min="1"
        onChange={(e) => setAmount(e.target.value)}
      />

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <button>Add Transaction</button>
    </form>
  );
}

export default TransactionForm;
