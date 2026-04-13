import FilmCard from "./FilmCard";

type FilmListProps = {
  filmler: { isim: string; tur: string; puan: number }[];
  onSil: (index: number) => void;
};

function FilmList({ filmler, onSil }: FilmListProps) {
  return (
    <div className="film-listesi">
      {filmler.map((film, index) => (
        <FilmCard
          key={index}
          isim={film.isim}
          tur={film.tur}
          puan={film.puan}
          onSil={() => onSil(index)}
        />
      ))}
    </div>
  );
}

export default FilmList;