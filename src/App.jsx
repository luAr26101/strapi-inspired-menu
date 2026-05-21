import Hero from "./components/hero";
import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";
import Submenu from "./components/submenu";

const App = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <Sidebar />
      <Submenu />
    </main>
  );
};
export default App;
