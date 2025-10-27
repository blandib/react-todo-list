import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [newItemName, setNewItemName] = useState("");
  const [newQuantity, setNewQuantity] = useState(1);
  const [newCategory, setNewCategory] = useState("fruit");
  const [todos, setTodos] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!newItemName) return;

    setTodos(currentTodos => [
      ...currentTodos,
      {
        id: crypto.randomUUID(),
        title: newItemName,
        quantity: newQuantity,
        category: newCategory,
        completed: false
      }
    ]);

    setNewItemName("");
    setNewQuantity(1);
    setNewCategory("fruit");
  }

  return (
    <div className="container">
      {/* Todo List appears on top */}
      <h1 className="header">Todo List</h1>

      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className="todo-item">
            <label>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() =>
                  setTodos(currentTodos =>
                    currentTodos.map(t =>
                      t.id === todo.id ? { ...t, completed: !t.completed } : t
                    )
                  )
                }
              />
              {todo.title} ({todo.quantity}) - {todo.category}
            </label>
            <button
              className="delete-button"
              onClick={() =>
                setTodos(currentTodos =>
                  currentTodos.filter(t => t.id !== todo.id)
                )
              }
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* Form appears below the list */}
      <form onSubmit={handleSubmit} className="new-item">
        <div className="form-row">
          <label htmlFor="item-name">Item Name</label>
          <input
            type="text"
            id="item-name"
            value={newItemName}
            onChange={e => setNewItemName(e.target.value)}
          />
        </div>

        <div className="form-row">
          <label htmlFor="item-quantity">Quantity</label>
          <input
            type="number"
            id="item-quantity"
            value={newQuantity}
            min={1}
            onChange={e => setNewQuantity(Number(e.target.value))}
          />
        </div>

        <div className="form-row">
          <label htmlFor="item-category">Category</label>
          <select
            id="item-category"
            value={newCategory}
            onChange={e => setNewCategory(e.target.value)}
          >
            <option value="fruit">Fruit</option>
            <option value="vegetable">Vegetable</option>
            <option value="dairy">Dairy</option>
          </select>
        </div>

        <button type="submit">Add Item</button>
      </form>
    </div>
  );
}
