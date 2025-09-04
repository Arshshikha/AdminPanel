
import { FaBook, FaList, FaLayerGroup, FaQuestion, FaShoppingCart, FaBoxes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const cards = [
    { title: "Subjects", icon: <FaBook />, gradient: "from-pink-400 to-red-400", path: "/subjects" },
    { title: "Categories", icon: <FaList />, gradient: "from-cyan-400 to-blue-400", path: "/categories" },
    { title: "Chapters", icon: <FaLayerGroup />, gradient: "from-green-400 to-teal-400", path: "/chapters" },
    { title: "Questions", icon: <FaQuestion />, gradient: "from-purple-400 to-pink-400", path: "/questions" },
    { title: "Orders", icon: <FaShoppingCart />, gradient: "from-orange-400 to-red-400" },
    { title: "Items", icon: <FaBoxes />, gradient: "from-blue-400 to-indigo-400" },
  ];

  const handleClick = (path) => {
    if (path) {
      navigate(path);
    }
  };

  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-1 ml-24">
      {cards.map((card, index) => (
        <div
          key={index}
          onClick={() => handleClick(card.path)}
          className={`h-48 w-60 rounded-xl shadow-lg text-white flex flex-col items-center justify-center 
          bg-gradient-to-r ${card.gradient} transform transition duration-300 
          hover:scale-105 hover:shadow-2xl hover:brightness-110 
          ${card.path ? "cursor-pointer" : "cursor-default"}`}
        >
          <div className="text-4xl mb-3">{card.icon}</div>
          <h2 className="text-lg font-bold">{card.title}</h2>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
