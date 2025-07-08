import React from "react";
import { useParams } from "react-router-dom";
import artists from "../db";
import type { Artist, Album } from "../db";
import ErrorPage from "./ErrorPage";

const AlbumPage: React.FC = () => {
  const { artistId, albumId } = useParams<{
    artistId: string;
    albumId: string;
  }>();

  if (!artistId) {
    return <ErrorPage />;
  }
  const artist: Artist | undefined = artists.find(
    (artist) => artist.id === +artistId
  );

  if (!artist) {
    return <ErrorPage />;
  }

  const album: Album | undefined = artist.albums.find(
    (album) => album.albumId === albumId
  );

  if (!album) {
    return <ErrorPage />;
  }

  return (
    <div className="artistCont albumPage">
      <img
        className="albumCoverImg"
        src={`../../public/images/albums/${album.cover}.jpg`}
        alt={album.title}
      />
      <p>
        Title: <span>{album.title}</span>
      </p>
      <p>
        Year: <span>{album.year}</span>
      </p>
      <p>
        Price: <span>{album.price}$</span>
      </p>
    </div>
  );
};

export default AlbumPage;
