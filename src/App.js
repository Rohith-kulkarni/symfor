import Categories from "./components/Categories";
import NavBar from "./components/Header";
import HotRecipe from "./components/Intro";

const App = () => {
  return (
    <div className="flex flex-col w-screen min-h-100">
      <NavBar />
      <HotRecipe />
      <Categories />
      <div className="flex flex-col justify-center items-center">
        <h1 className="text-5xl">Simple and tasty recipes</h1>
        <div className="w-[50%]">
          <p className="text-center">
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
            commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et magnis dis parturient montes, nascetur ridiculus mus.
            Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem.
            Nulla consequat massa quis enim. Donec pede justo, fringilla vel,
            aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut,
            imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede
            mollis pretium.
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
