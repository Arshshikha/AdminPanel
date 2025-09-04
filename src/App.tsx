import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import Categories from "./pages/Categories";
import Chapters from "./pages/Chapters";
import Questions from "./pages/Questions";
import Settings from "./pages/Settings";
import EditUser from "./pages/EditUser";
import EditSubject from "./pages/EditSubject"; 
import EditCategory from "./pages/EditCategory"; 
import EditChapter from "./pages/EditChapter";
import EditQuestion from "./pages/EditQuestion";
import AddSubject from "./pages/AddSubject"; 
import AddChapter from "./pages/AddChapter"; 
import AddCategory from "./pages/AddCategory"; 
import AddQuestion from "./pages/AddQuestion"; 
import AuditLogs from "./pages/AuditLogs";
import Users from "./pages/Users";
import AddUser from "./pages/AddUser";

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />
        <div className="flex flex-col flex-1">
          <Header />
          <main className="flex-1 p-6 overflow-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/subjects" element={<Subjects />} />
              <Route path="/subjects/add" element={<AddSubject />} />
              <Route path="/chapters/add/:categoryId" element={<AddChapter />} />
              <Route path="/categories/:subjectId" element={<Categories />} /> 
              <Route path="/categories/add" element={<AddCategory />} />
              <Route path="/chapters/:categoryId" element={<Chapters />} />
              <Route path="/questions/:chapterId?" element={<Questions />} />
              <Route path="/audit-log" element={<AuditLogs/>} />
              <Route path="/subjects/edit/:id" element={<EditSubject />} />
              <Route path="/categories/edit/:id" element={<EditCategory />} />
              <Route path="/chapters/edit/:id" element={<EditChapter />} />
              <Route path="/questions/edit/:id" element={<EditQuestion />} />
              <Route path="/questions/add" element={<AddQuestion />} />
              <Route path="/users" element={<Users />} />
              <Route path="/users/add" element={<AddUser />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/users/edit/:id" element={<EditUser />} /> 
            </Routes>
          </main>
        </div>
      </div>

      
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </Router>
  );
}

export default App;
