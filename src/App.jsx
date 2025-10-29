import "./App.css";
import { Header } from "./component/header";
import { Hero } from "./component/hero";
import { ProductIteam } from "./component/productIteam";
import { WhyUs } from "./component/whyUs";

function App() {
  return (
    <div>
      <div>
        <Header />
      </div>
      <div className="app-wrapper w-full border-red-600 border-2 flex items-stretch grow">
        <div className="left p-10">
          <p className="w-[350px] text-right shrink-0">
            Kajave Furniture is well known to provide customized design
            solutions in traditional, ethnic antique, contemporary and modern
            styles in solid wood. With a successful beginning from initially a
            furniture distributor, to setting up our own factory and
            infrastructure to support, to manufacturing our branded furniture
            Kajave Furniture has taken a stride towards forwarding integrated
            progress.
          </p>
        </div>
        <div className="right grow p-10">
          <Hero />

          <div className="p-16">
            <div className=" bg-[#EFEFEF]">
              <ProductIteam />
              <div className="flex flex-row justify-end p-2">
                <div className="bg-[#9E866A] text-white flex gap-2 p-2 w-[35%] ">
                  <button>Show All Product</button>
                  <img src="Group 2.png" alt="" />
                </div>
              </div>
            </div>
            <div>
              <WhyUs />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
