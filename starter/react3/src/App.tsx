import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ArtistItem from "./components/ArtistItem";
import ArtistPage from "./components/ArtistPage";
import AlbumPage from "./components/AlbumPage";
import ErrorPage from "./components/ErrorPage";

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <Navbar />
        <Routes>
          <Route path="/" element={<ArtistItem />} />
          <Route path="/artist/:id" element={<ArtistPage />} />
          <Route path="/artist/:artistId/:albumId" element={<AlbumPage />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
