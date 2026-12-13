import React, { useState } from "react";

//Imports ItemForm child component
import ItemForm from "./ItemForm";

//Imports Filter child component
import Filter from "./Filter";

//Imports Item child component
import Item from "./Item";

function ShoppingList({ items }) {

  //useState that creates selectedCategory variable set to 'All' and creates function setSelectedCategory
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  //useState that creates search variable set to empty and creates setSearch function
  const [search, setSearch] = useState("")

  //useState that creates itemList variable set to items passed from items useState and creates 
  //function setItemList
  const [itemList, setItemList] = useState(items)

  //Function that sets the setSearch useState function to value of search event
  function handleSearch(event) {
    setSearch(event.target.value)
  }

  //Function that sets the setSelectedCategory useState function to the value of the category
  //chosen in dropdown menu
  function handleCategoryChange(event) {
    setSelectedCategory(event.target.value);
  }

  //Function that sets the setItemList useState function to adding newItem to itemsList via
  //spread array operator
  function handleAddItem(newItem) {
    setItemList([...itemList, newItem])
  }
  

  //itemsToDisplay array varibale that contains searched items or filtered items from dropdown menu
  const itemsToDisplay = itemList.filter((item) => {

    //matchSearch variable that compares current item array to search useState variable content
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase())

    //If the selectedCategory useState variable equals 'All', return matchSearch variable
    if (selectedCategory === "All") {
      return matchSearch
    }

    //return the item category if equal to selectedCategory useState variable and matchSearch variable
    return item.category === selectedCategory && matchSearch
  })

  return (
    <div className="ShoppingList">

      {/* ItemForm component that sends oneItemFormSubmit prop that contains handleAddItem function */}
      <ItemForm onItemFormSubmit={handleAddItem} />

      {/* Filter component that sends prop of search and handleCategoryChange and handleSearch functions */}
      <Filter search={search} onCategoryChange={handleCategoryChange} onSearchChange={handleSearch} />

      {/* Displays itemsToDisplay array by sending each item to Item component */}
      <ul className="Items">
        {itemsToDisplay.map((item) => (
          <Item key={item.id} name={item.name} category={item.category} />
        ))}
      </ul>
    </div>
  );
}

export default ShoppingList;