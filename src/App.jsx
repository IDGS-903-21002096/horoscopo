import { useState } from "react";
import "./App.css";

function App() {
  const [birthDate, setBirthDate] = useState("");
  const [zodiac, setZodiac] = useState("");
  const [horoscope, setHoroscope] = useState("");

  const getZodiacSign = (date) => {
    const d = new Date(date);
    const day = d.getDate();
    const month = d.getMonth() + 1;

    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return "Aries";
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return "Tauro";
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return "Géminis";
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return "Cáncer";
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return "Leo";
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return "Virgo";
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return "Libra";
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return "Escorpio";
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return "Sagitario";
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return "Capricornio";
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return "Acuario";
    if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return "Piscis";
  };

  const horoscopes = {
    Aries: "Hoy es un buen día para tomar decisiones importantes.",
    Tauro: "La paciencia te traerá buenas recompensas.",
    Géminis: "La comunicación será clave en tus relaciones hoy.",
    Cáncer: "Escucha a tu intuición, te guiará por el buen camino.",
    Leo: "Tu liderazgo brillará y te abrirá nuevas oportunidades.",
    Virgo: "Presta atención a los pequeños detalles, marcarán la diferencia.",
    Libra: "Busca el equilibrio entre trabajo y descanso.",
    Escorpio: "La pasión te impulsará a lograr lo que deseas.",
    Sagitario: "Es un buen día para explorar nuevas ideas y aprender algo nuevo.",
    Capricornio: "Tu disciplina será recompensada con grandes resultados.",
    Acuario: "Deja fluir tu creatividad, podrías inspirar a otros.",
    Piscis: "Conecta con tus emociones y confía en tu sensibilidad."
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!birthDate) return;

    const sign = getZodiacSign(birthDate);
    setZodiac(sign);
    setHoroscope(horoscopes[sign]);
  };

  return (
    <div className="container">
      <h1>Horóscopo</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="birthDate">Selecciona tu fecha de nacimiento:</label>
        <input
          type="date"
          id="birthDate"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
        />
        <button type="submit">Obtener Horóscopo</button>
      </form>

      {zodiac && (
        <div className="result">
          <h2>Tu signo es: {zodiac}</h2>
          <p>{horoscope}</p>
        </div>
      )}
    </div>
  );
}

export default App;
