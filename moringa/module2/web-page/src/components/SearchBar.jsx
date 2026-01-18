export default function SearchBar({ setSearchQuery }) {
  return (
    <input
      type="text"
      placeholder="Search projects..."
      onChange={(e) => setSearchQuery(e.target.value)}
    />
  );
}
