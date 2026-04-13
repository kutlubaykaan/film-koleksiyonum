type FilmCardProps = {
  isim: string;
  tur: string;
  puan: number;
  onSil: () => void;
};

function FilmCard({ isim, tur, puan, onSil }: FilmCardProps) {
  return (
    <div className="film-kart">
      <h3>{isim}</h3>
      <p>Tür: {tur}</p>
      <p>Puan: {"*".repeat(puan)}</p>
      <button onClick={onSil}>Sil</button>
    </div>
  );
}

export default FilmCard;