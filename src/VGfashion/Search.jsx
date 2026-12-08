
import React from "react";
import { useSearchParams } from "react-router-dom";

function Search() {

    const [searchParams] = useSearchParams();

    const search = searchParams.get("q");

    return (
        <div className="search-results">

            <h2>Search Results for: {search}</h2>

            <p>
                Products matching your search will appear here.
            </p>

        </div>
    );
}

export default Search;
