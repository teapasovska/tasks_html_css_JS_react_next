import { useParams } from "react-router-dom";
import artists from "../db";
import type { Artist } from "../db";
import AlbumsList from "./AlbumsList";
import ErrorPage from "./ErrorPage";

const ArtistPage = () => {
  const { id } = useParams<{ id: string | undefined }>();

  if (!id) {
    return <ErrorPage />;
  }

  const artist: Artist | undefined = artists.find(
    (artist) => artist.id === +id
  );

  if (!artist) {
    return <ErrorPage />;
  }

  return (
    <div className="artistCont artistPage">
      <img
        className="artPageImg"
        src={`../../public/images/covers/${artist.cover}.jpg`}
        alt={artist.name}
      />
      <h1>{artist.name}</h1>
      <p>{artist.bio}</p>
      <AlbumsList artistId={id} albums={artist.albums} />
    </div>
  );
};

export default ArtistPage;
