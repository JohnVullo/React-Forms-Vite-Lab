import React from "react";

//Filter function that is passed search variable, and onCategoryChange and onSearchChange functions
function Filter({ search, onCategoryChange, onSearchChange }) {

  return (
    <div className="Filter">
      {/* Input form where value is set to search and when changed, onSearchChange function is called */}
      <input type="text" name="search" placeholder="Search..." value={search}
      onChange={onSearchChange} />

      {/* Form where when changed, onCategoryChange function is called*/}
      <select name="filter" onChange={onCategoryChange}>
        <option value="All">Filter by category</option>
        <option value="Produce">Produce</option>
        <option value="Dairy">Dairy</option>
        <option value="Dessert">Dessert</option>
      </select>
    </div>
  );
}

export default Filter;