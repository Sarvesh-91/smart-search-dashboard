import { useState, useEffect } from "react";
import "./App.css";

import data from "./data";

function App() {

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] =
    useState("");

  const [category, setCategory] =
    useState("all");

  const [recentSearches, setRecentSearches] =
    useState([]);

  // Debouncing
  useEffect(() => {

    const timer = setTimeout(() => {

      setDebouncedSearch(search);

      if (
        search &&
        !recentSearches.includes(search)
      ) {

        const updated = [
          search,
          ...recentSearches,
        ];

        setRecentSearches(updated);

        localStorage.setItem(
          "recentSearches",
          JSON.stringify(updated)
        );
      }

    }, 500);

    return () => clearTimeout(timer);

  }, [search]);

  // Load LocalStorage
  useEffect(() => {

    const stored =
      JSON.parse(
        localStorage.getItem(
          "recentSearches"
        )
      ) || [];

    setRecentSearches(stored);

  }, []);

  // Filter Logic
  const filteredData = data.filter((item) => {

    const matchesSearch =
      item.title
        .toLowerCase()
        .includes(
          debouncedSearch.toLowerCase()
        );

    const matchesCategory =
      category === "all" ||
      item.category === category;

    return (
      matchesSearch &&
      matchesCategory
    );

  });

  return (
    <div className="container">

      <h1>
        Smart Search Dashboard
      </h1>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
      >
        <option value="all">
          All
        </option>

        <option value="frontend">
          Frontend
        </option>

        <option value="backend">
          Backend
        </option>

        <option value="ai">
          AI
        </option>
        <option value="Devops">
          Devops
        </option>
      </select>

      <button
        onClick={() => setSearch("")}
      >
        Clear Search
      </button>
      <button
  onClick={() => {
    localStorage.removeItem(
      "recentSearches"
    );
    setRecentSearches([]);
  }}
>
  Clear Recent Searches
</button>
      

      <div className="recent-searches">

        <h3>Recent Searches</h3>

        {recentSearches.map(
          (item, index) => (

            <span
              key={index}
              className="search-tag"
            >
              {item}
            </span>

          ) 
        )}

      </div>

      <div className="results">

        {filteredData.length > 0 ? (

          filteredData.map((item) => (

            <div
              className="card"
              key={item.id}
            >

              <h3>
                {item.title}
              </h3>

              <p>
                {item.category}
              </p>

            </div>

          ))

        ) : (

          <p className="no-result">
            No results found
          </p>

        )}

      </div>

    </div>
  );
}

export default App;