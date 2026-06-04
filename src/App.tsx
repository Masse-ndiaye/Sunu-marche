import { Container } from "./component/Container";
import { Button } from "./component/Button";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import { BlogPage } from "./pages/BlogPage";
import { PostPage } from "./pages/PostPage";



export default function App() {


  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-10">
      {/* 1. Header */ }
    <header className="  border border-slate-200 bg-white">

    <Container className ="flex items-center justify-between gap-3 p-4">

        <Link to="/" className=" font-extrabold tracking-tight">Sunu Marché</Link>
        <nav className="hidden items-center gap-4 sm:flex">
          <Link to="/" className="text-slate-700 hover:text-slate-900 ">
            Accueil
          </Link>
          <Link to="/blog" className="text-slate-700 hover:text-slate-900 ">
            Blog
          </Link>
           <Link to="/" className="text-slate-700 hover:text-slate-900 ">
            Contact
          </Link>
        </nav>
        <Button variant="primary">
          Panier 
        </Button>
      </Container>
    </header>

    {/* 2. Main */ }
    <Routes>
      <Route path='/' element = {<Navigate to="/blog" replace />} />
      <Route path ='/blog' element = {<BlogPage/>}  />
      <Route path ='/blog/:id' element={<PostPage/>} />
    </Routes>
    {/* 2. Main */ }

   

    {/* 3. Footer */ }
    <footer className="border-t border-slate-200 text-slate-600">
        <Container className="py-6">
        <p className="text-center text-sm">
          &copy; 2026 Sunu Marché. Tous droits réservés.
        </p>
        </Container>
      
    </footer>
      
    </div>
  );
}
