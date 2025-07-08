import { Link } from "react-router-dom";
import type { Album } from "../db";

interface Props {
  artistId: string;
  albums: Album[];
}

const AlbumsList = ({ artistId, albums }: Props) => {
  return (
    <div className="albums">
      {albums.map((album) => (
        <Link key={album.albumId} to={`/artist/${artistId}/${album.albumId}`}>
          <img
            src={`../../public/images/albums/${album.cover}.jpg`}
            alt={album.title}
          />
        </Link>
      ))}
    </div>
  );
};

export default AlbumsList;
