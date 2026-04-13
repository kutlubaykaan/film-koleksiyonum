import { useState } from "react";
import Header from "./components/Header";
import FilmForm from "./components/FilmForm";
import FilmList from "./components/FilmList";
import Footer from "./components/Footer";

function App() {
  const [filmler, setFilmler] = useState<
    { isim: string; tur: string; puan: number }[]
  >([]);
  const [isim, setIsim] = useState("");
  const [tur, setTur] = useState("");
  const [puan, setPuan] = useState(1);

  const filmEkle = () => {
    if (isim.trim() === "" || tur.trim() === "") {
      alert("Film adı ve tür boş bırakılamaz.");
      return;
    }

    const yeniFilm = {
      isim: isim,
      tur: tur,
      puan: puan,
    };

    setFilmler([...filmler, yeniFilm]);
    setIsim("");
    setTur("");
    setPuan(1);
  };

const filmSil = (index: number) => {
  setFilmler((prev) => prev.filter((_, i) => i !== index));
};

  return (
    <div className="container">
      <Header />

      <FilmForm
        isim={isim}
        tur={tur}
        puan={puan}
        setIsim={setIsim}
        setTur={setTur}
        setPuan={setPuan}
        onEkle={filmEkle}
      />

      <p className="toplam">Toplam: {filmler.length} film</p>

      {filmler.length === 0 ? (
        <p className="bos-mesaj">
          Henüz film eklenmedi. Hadi ilk filmini ekle!
        </p>
      ) : (
        <FilmList filmler={filmler} onSil={filmSil} />
      )}

      <Footer />
    </div>
  );
}

export default App;