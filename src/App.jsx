import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import Filter from "./components/Filter"
import Categories from "./components/Categories";
import Carlist from "./components/Carlist";
import Main from "./components/Main"
import MainTwo from "./components/MainTwo"

function App() {
  return (
    <div>
      <Hero/>
      <Navbar/>
      <Filter/>
      <Categories />
      <Carlist/>
      <Main/>
      <MainTwo/>
    </div>
  );
}

export default App