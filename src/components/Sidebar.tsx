
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-52 text-white bg-gray-700 p-4 shadow-md flex flex-col">
      <nav className="space-y-2">
        <Link to="/" className="block px-4 py-2 hover:bg-gray-200 rounded transition font-semibold">
          Dashboard
        </Link>
        <Link to="/users" className="block px-4 py-2 hover:bg-gray-200 rounded transition font-semibold">
          Users
        </Link>
        <Link to="/subjects" className="block px-4 py-2 hover:bg-gray-200 rounded transition font-semibold">
          Subjects
        </Link>
        <Link to="/categories" className="block px-4 py-2 hover:bg-gray-200 rounded transition font-semibold">
          Categories
        </Link>
        <Link to="/chapters" className="block px-4 py-2 hover:bg-gray-200 rounded transition font-semibold">
          Chapters
        </Link>
        <Link to="/questions" className="block px-4 py-2 hover:bg-gray-200 rounded transition font-semibold">
          Questions
        </Link>
        <Link to="/audit-log" className="block px-4 py-2 hover:bg-gray-200 rounded transition font-semibold">
          Audit Log
        </Link>
        <Link to="/settings" className="block px-4 py-2 hover:bg-gray-200 rounded transition font-semibold">
          Settings
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;

