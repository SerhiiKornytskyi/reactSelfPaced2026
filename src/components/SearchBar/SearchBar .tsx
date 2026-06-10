
import React, {useState, memo} from "react";
import { Button } from "../../../src/common/Button/Button";
import styles from "./styles.module.css";

export const SearchBar: React.FC<{ onSearch: (searchTerm: string) => void }> = memo(({ onSearch }) => {

    const [searchTerm, setSearchTerm] = useState(""); 

    return (
    <div className={styles.container}>
        <div>
            <label htmlFor="search">Search: </label>
            <input type="text" name="search" placeholder="Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
        <Button buttonText="Search" handleClick={() => onSearch(searchTerm)} data-testid="searchButton" />
    </div>);
})