import "./item-manager-app.css";
import { useState, useRef } from "react";

import deleteLogo from '../assets/delete.svg';
import stationaryLogo from '../assets/ink_pen.svg';
import kitchenwareLogo from "../assets/flatware.svg";
import applianceLogo from "../assets/electrical_services.svg";

function ItemManager () {
  const [items, setItems] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [nextId, setNextId] = useState(1); // State to handle incremental ID [cite: 105, 140]

  // Refs for the input form [cite: 85]
  const itemName = useRef(null);
  const itemCategory = useRef(null);
  const itemPrice = useRef(null);

  // Helper to get the correct icon for each category [cite: 108-111]
  const getCategoryIcon = (category) => {
    switch (category) {
      case "Stationary": return stationaryLogo;
      case "Kitchenware": return kitchenwareLogo;
      case "Appliance": return applianceLogo;
      default: return null;
    }
  };

  const handleAddItem = () => {
    const name = itemName.current.value.trim();
    const category = itemCategory.current.value;
    const price = parseFloat(itemPrice.current.value);

    // Validation Logic [cite: 95-99, 137]
    if (!name) {
      setErrorMsg("Item name must not be empty"); // [cite: 101]
      return;
    }
    
    // Case-insensitive duplication check [cite: 97]
    const isDuplicate = items.some(item => item.name.toLowerCase() === name.toLowerCase());
    if (isDuplicate) {
      setErrorMsg("Item must not be duplicated"); // [cite: 102]
      return;
    }

    if (!category) {
      setErrorMsg("Please select a category"); // [cite: 103]
      return;
    }

    if (isNaN(price) || price <= 0) {
      setErrorMsg("Price must not be less than 0"); // [cite: 104]
      return;
    }

    // Add new item and clear form/errors [cite: 89, 140]
    const newItem = {
      id: nextId,
      name: name,
      category: category,
      price: price.toFixed(2)
    };

    setItems([...items, newItem]);
    setNextId(nextId + 1);
    setErrorMsg(""); // Clear error on success

    // Reset inputs
    itemName.current.value = "";
    itemCategory.current.value = "";
    itemPrice.current.value = "";
  };

  const handleDeleteItem = (id) => {
    setItems(items.filter(item => item.id !== id)); // [cite: 107]
  };

  return (
    <>
      <div id="h1">
        Item Management
      </div>
      <div id="data-area">
        <table id="item-table" className="item-table">
          <thead>
            <tr>
              <th id="col-item-id">ID</th>
              <th id="col-item-name">Name</th>
              <th id="col-item-category">Category</th>
              <th id="col-item-price">Price</th>
              <th id="col-item-action">Action</th>
            </tr>
          </thead>
          <tbody>
            {/* List of current items [cite: 69] */}
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td style={{ textAlign: 'center' }}>
                   <img src={getCategoryIcon(item.category)} alt={item.category} width="20" />
                </td>
                <td>{item.price}</td>
                <td>
                  <button onClick={() => handleDeleteItem(item.id)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}>
                    <img src={deleteLogo} alt="delete" width="15" />
                  </button>
                </td>
              </tr>
            ))}

            {/* Form row at the last row of the table [cite: 85, 139] */}
            <tr>
              <td></td>
              <td>
                <input type="text" ref={itemName} placeholder="Item Name" />
              </td>
              <td>
                <select ref={itemCategory}>
                  <option value="">Select Category</option>
                  <option value="Stationary">Stationary</option>
                  <option value="Kitchenware">Kitchenware</option>
                  <option value="Appliance">Appliance</option>
                </select>
              </td>
              <td>
                <input type="number" ref={itemPrice} step="0.01" />
              </td>
              <td>
                <button onClick={handleAddItem} id="add-item-btn">Add Item</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div id="error-message" style={{ color: 'red', marginTop: '10px' }}>
         {errorMsg} {/* [cite: 100, 138] */}
      </div>
    </>
  );
}

export default ItemManager;