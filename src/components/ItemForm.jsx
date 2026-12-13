import React, { useState } from "react";
import { v4 as uuid } from "uuid";

function ItemForm( {onItemFormSubmit} ) {

  //Creates name useState variable set to empty and creates setName function
  const [name, setName] = useState("")

  //Creates category useState variable set to "Produce" and creates setCategory function
  const [category, setCategory] = useState("Produce")

  //Function that handles when submit button is clicked
  function handleFormSubmit(e) {

    //Prevents DOM from reloading aftersubmit
    e.preventDefault()

    //Sets id, name and category into new object from event
    const newItem = {
      //uuid() is called to set value to id
      id: uuid(),
      name: name,
      category: category,
    }

    //Calls onItemFormSubmit function passed from ShoppingList containing the newItem object
    onItemFormSubmit(newItem)

    //Sets name to empty
    setName("")

    //Sets setCategory to "Produce"
    setCategory("Produce")
  }

  //When form submit button is clicked, handleFormSubmit function is called
  return (
    <form className="NewItem" onSubmit={handleFormSubmit}>
      <label>
        Name:
        {/* Input form where the value is set to name and when changed, the event 
        is sent to setName useState function */}
        <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} />
      </label>

      <label>
        Category:
        {/* Category form where the value of the category menu is stored and when changed, the
        event is sent to the setCategory useState function */}
        <select name="category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Produce">Produce</option>
          <option value="Dairy">Dairy</option>
          <option value="Dessert">Dessert</option>
        </select>
      </label>

      <button type="submit">Add to List</button>
    </form>
  );
}

export default ItemForm;