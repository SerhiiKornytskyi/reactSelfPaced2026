import React from "react";

export const SearchBar: React.FC = () => {
    return (
    <>
        <label htmlFor="search">Search: </label>
        <input type="text" name="search" placeholder="Search..." />
    </>);
}