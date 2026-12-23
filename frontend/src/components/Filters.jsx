export default function Filters({ status, onStatus, search, onSearch }) {
  return (
    <div className="filters">
      <input aria-label="Search by title" placeholder="Search by title" value={search} onChange={(e) => onSearch(e.target.value)} />
      {["All", "Pending", "Done"].map((s) => (
        <button key={s} className={status === s ? "chip on" : "chip"} onClick={() => onStatus(s)}>
          {s}
        </button>
      ))}
    </div>
  );
}
