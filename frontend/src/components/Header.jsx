export default function Header({ pending }) {
  return (
    <header className="header">
      <h1>Student Task Tracker</h1>
      <span className="badge">{pending} pending</span>
    </header>
  );
}
