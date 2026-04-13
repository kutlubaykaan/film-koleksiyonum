type FilmFormProps = {
  isim: string;
  tur: string;
  puan: number;
  setIsim: (value: string) => void;
  setTur: (value: string) => void;
  setPuan: (value: number) => void;
  onEkle: () => void;
};

function FilmForm({
  isim,
  tur,
  puan,
  setIsim,
  setTur,
  setPuan,
  onEkle,
}: FilmFormProps) {
  return (
    <div className="form-alani">
      <input
        type="text"
        placeholder="Film adı"
        value={isim}
        onChange={(e) => setIsim(e.target.value)}
      />

      <input
        type="text"
        placeholder="Film türü"
        value={tur}
        onChange={(e) => setTur(e.target.value)}
      />

      <input
        type="number"
        min="1"
        max="5"
        value={puan}
        onChange={(e) => setPuan(Number(e.target.value))}
      />

      <button onClick={onEkle}>Ekle</button>
    </div>
  );
}

export default FilmForm;