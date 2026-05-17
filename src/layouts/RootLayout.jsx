import { Outlet } from "react-router";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

function RootLayout() {
  return (
    <>
      <NavBar />
      <main className="min-h-screend">
        <Outlet />
        <Footer />
      </main>
    </>
  );
}

export default RootLayout;
