import { useLocation } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";
const Header = () => {
  const location = useLocation();

  // Map route paths to header titles
  const routeTitles: Record<string, string> = {
    "/": "Dashboard",
    "/subjects": "Subjects",
    "/categories": "Categories",
    "/chapters": "Chapters",
    "/questions": "Questions",
    "/settings": "Settings",
  };

  const title = routeTitles[location.pathname] || "Admin Dashboard";

  return (
    <header className=" bg-white-700 text-black shadow px-6 py-3 flex justify-between items-center">
      <h2 className="text-xl font-semibold">{title}</h2>

       
      <button
        onClick={() => alert("Logging out...")}
        className="flex items-center gap-2 px-3 py-1 rounded-lg text-red-600 hover:bg-red-100 transition"
      >
        <FiLogOut size={18} />
        Logout
      </button>
    </header>
  );
};

export default Header;


