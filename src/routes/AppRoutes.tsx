import { Routes, Route } from 'react-router-dom';
import Home from "../pages/Home";
import Quiz from "../pages/Quiz";
import Result from "../pages/Result";
import Admin from "../pages/Admin";

function AppRoutes() {
    return (
        <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/quiz/:id" element={<Quiz />} />

            <Route path="/result" element={<Result />} />

            <Route path="/admin" element={<Admin />} />

        </Routes>
    );
}

export default AppRoutes;