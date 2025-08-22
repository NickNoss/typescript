import { useEffect, useState } from "react";
import type { DiaryEntry, NewDiaryEntry, Weather, Visibility } from "./types";
import { getAllDiaries, createDiary } from "./diaryService";

function App() {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [date, setDate] = useState("");
  const [weather, setWeather] = useState("");
  const [visibility, setVisibility] = useState("");
  const [comment, setComment] = useState("");

  useEffect(() => {
    getAllDiaries().then(data => {
      setDiaries(data);
    }).catch(err => {
      console.error("Error fetching diaries:", err);
    });
  }, []);

  const addDiary = async (e: React.FormEvent) => {
    e.preventDefault();
    const newDiary: NewDiaryEntry = {
      date,
      weather: weather as Weather,
      visibility: visibility as Visibility,
      comment,
    };
    const added = await createDiary(newDiary);
    setDiaries(diaries.concat(added));
    setDate("");
    setWeather("");
    setVisibility("");
    setComment("");
  };

  return (
    <div>
      <h1>Diary Entries</h1>

      <form onSubmit={addDiary}>
        <div>
          Date:{" "}
          <input
            type="date"
            value={date}
            onChange={({ target }) => setDate(target.value)}
          />
        </div>
        <div>
          Weather:{" "}
          <input
            value={weather}
            onChange={({ target }) => setWeather(target.value)}
          />
        </div>
        <div>
          Visibility:{" "}
          <input
            value={visibility}
            onChange={({ target }) => setVisibility(target.value)}
          />
        </div>
        <div>
          Comment:{" "}
          <input
            value={comment}
            onChange={({ target }) => setComment(target.value)}
          />
        </div>
        <button type="submit">Add</button>
      </form>

      <h2>Entries</h2>
      <ul>
        {diaries.map(d => (
          <li key={d.id}>
            {d.date} — {d.weather}, {d.visibility} <br />
            <em>{d.comment}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
