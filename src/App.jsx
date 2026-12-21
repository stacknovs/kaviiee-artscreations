import { useState, useEffect, useRef } from "react";
import Sidebar from "./components/Sidebar.jsx";
import About from "./pages/About.jsx";
import Artbook from "./pages/Artbook.jsx";
import Contact from "./pages/Contact.jsx";
// import Footer from "./components/Footer.jsx";

const EXIT_MS = 280; // CSS la irukura .is-leaving duration oda match aaganum

export default function App() {
  const [page, setPage] = useState("about"); // eppavum About la start
  const [leaving, setLeaving] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo({ top: 0 });
    return () => clearTimeout(timer.current);
  }, []);

  const go = (id) => {
    if (id === page) return;
    clearTimeout(timer.current);
    setLeaving(true); // 1. current page fade-out

    timer.current = setTimeout(() => {
      setPage(id); // 2. page maaruthu
      window.scrollTo({ top: 0 });
      setLeaving(false); // 3. new page fade-in
    }, EXIT_MS);
  };

return (
  <div className={`app app--${page}`}>
    <Sidebar page={page} onChange={go} />
    <div className="content">
      <main className={`main main--${page}`}>
        <div key={page} className={`page ${leaving ? "is-leaving" : "is-entering"}`}>
{page === "about" && <About onView={() => go("artbook")} />}
            {page === "artbook" && <Artbook />}
          {page === "contact" && <Contact />}
        </div>
      </main>
      {/* <Footer onChange={go} /> */}
    </div>
  </div>
);
}