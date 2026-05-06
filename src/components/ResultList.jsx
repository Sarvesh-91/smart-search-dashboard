function ResultList({ filteredData, debouncedSearch }) {

  const highlightText = (text) => {

    if (!debouncedSearch) return text;

    const parts = text.split(
      new RegExp(`(${debouncedSearch})`, "gi")
    );

    return parts.map((part, index) =>
      part.toLowerCase() ===
      debouncedSearch.toLowerCase() ? (
        <span
          key={index}
          className="highlight"
        >
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <div className="results">

      {filteredData.length > 0 ? (
        filteredData.map((item) => (
          <div className="card" key={item.id}>
            <h3>
              {highlightText(item.title)}
            </h3>

            <p>{item.category}</p>
          </div>
        ))
      ) : (
        <p className="no-result">
          No results found
        </p>
      )}

    </div>
  );
}

export default ResultList;