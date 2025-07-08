import { Link } from "react-router-dom";
import ArtistsList from "./ArtistsList";
import artists from "../db";
import type { Artist } from "../db";

const ArtistItem = () => {
  return (
    <div className="artistCont">
      <h1>Browse the artists</h1>
      <div className="artistCovers">
        {artists.map((artist: Artist) => (
          <Link to={`/artist/${artist.id}`} key={artist.id}>
            <ArtistsList artist={artist} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ArtistItem;
