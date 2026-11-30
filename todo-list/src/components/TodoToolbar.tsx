import { Moon, Sun } from "reicon-react";

type TodoToolbarProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  filter: string;
  onFilterChange: (value: string) => void;
  darkMode: boolean;
  onToggleTheme: () => void;
};

function TodoToolbar({
  searchTerm,
  onSearchChange,
  filter,
  onFilterChange,
  darkMode,
  onToggleTheme,
}: TodoToolbarProps) {
  return (
    <div className="container">
      <h1>To do list</h1>
      <br />
      <div className="header">
        <div className="search">
          <input
            type="search"
            placeholder="Search Note..."
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>
        <div className="filter-section">
          <select
            value={filter}
            onChange={(event) => onFilterChange(event.target.value)}
          >
            <option value="all">ALL</option>
            <option value="complete">COMPLETE</option>
            <option value="incomplete">INCOMPLETE</option>
          </select>
          <button
            className="theme"
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={24} /> : <Moon size={24} />}
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoToolbar;
