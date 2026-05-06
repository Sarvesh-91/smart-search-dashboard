function RecentSearches({ recentSearches = [] }) {

  return (
    <div className="recent-searches">

      <h3>Recent Searches</h3>

      {recentSearches.length === 0 ? (

        <p>No recent searches</p>

      ) : (

        recentSearches.map((item, index) => (

          <span
            key={index}
            className="search-tag"
          >
            {item}
          </span>

        ))
      )}

    </div>
  );
}

export default RecentSearches;