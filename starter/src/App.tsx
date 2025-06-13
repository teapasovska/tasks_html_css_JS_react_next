import React from "react";
import "./App.css";

import "./css/main.scss";
import Places from "./components/Places";
import Banner from "./components/Banner";
import DeatilsBlock from "./components/DetailsBlock";
import Footer from "./components/Footer";
const App: React.FC = () => {
  return (
    <div className="App">
      <Banner />
      <DeatilsBlock
        about="ABOUT"
        title="Stories Of Adventure"
        desc="Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nemo repellendus nobis aspernatur est quis quod similique temporibus aliquam obcaecati deleniti?"
        img="https://picsum.photos/id/30/300/300"
      />
      <Places />
      <DeatilsBlock
        about="ABOUT"
        title="Popular Adventures"
        desc="Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nemo repellendus nobis aspernatur est quis quod similique temporibus aliquam obcaecati deleniti?"
        img="https://picsum.photos/id/29/300/300"
      />
      <Footer />
    </div>
  );
};

export default App;
