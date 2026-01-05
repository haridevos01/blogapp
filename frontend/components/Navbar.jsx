import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const {user,logout}=useAuth();
    return(
        <nav className="border-b border-slate-800 px-6 py-4 flex justify-between">
            <Link to="/" className="text-accent text-xl font-bold">Home</Link>
            <div className="space-x-4">

                {user ? (
                    <>

                    <Link to="/create-post">Write</Link>
                    <button onClick={logout} className="text-red-400">Logout</button>
                    </>
                ):(<>
                <Link to="/login" className="text-soft hover:text-accent">Login</Link>
                <Link to="/register" className="text-soft hover:text-accent">Register</Link>
                </>
    )}
            </div>
        </nav>
    )
}