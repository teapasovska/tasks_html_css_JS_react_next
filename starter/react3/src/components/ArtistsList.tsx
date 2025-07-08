import type { Artist } from "../db";

interface Props {
  artist: Artist;
}

const ArtistsList = (props: Props) => {
  return (
    <div>
      <div className="artistListContPosRel">
        <img
          src={`../../public/images/covers/${props.artist.cover}.jpg`}
          alt={props.artist.name}
        />
        <h2>{props.artist.name}</h2>
      </div>
    </div>
  );
};

export default ArtistsList;
