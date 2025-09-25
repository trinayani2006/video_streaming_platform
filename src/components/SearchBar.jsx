export default function SearchBar({ onSearch, onClear }) {
  return (
    <div className="search-bar">
      <input type="text" placeholder="Search movies..." id="search-input"/>
      <button id="search-btn" onClick={onSearch}>Search</button>
      <button id="clear-btn" onClick={onClear}>Clear</button>
    </div>
  );
}
