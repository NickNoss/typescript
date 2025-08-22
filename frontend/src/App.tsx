import { useEffect, useState } from "react";
import type { DiaryEntry, NewDiaryEntry } from "./types";
import { Weather, Visibility } from "./types";
import { getAllDiaries, createDiary } from "./diaryService";
import type { AxiosError } from "axios";

function App() {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [date, setDate] = useState("");
  const [weather, setWeather] = useState("");
  const [visibility, setVisibility] = useState("");
  const [comment, setComment] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    getAllDiaries().then(data => {
      setDiaries(data);
    }).catch(err => {
      console.error("Error fetching diaries:", err);
    });
  }, []);

  const addDiary = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    const newDiary: NewDiaryEntry = {
      date,
      weather: weather as Weather,
      visibility: visibility as Visibility,
      comment,
    };
    try {
      const added = await createDiary(newDiary);
      setDiaries(diaries.concat(added));
      setDate("");
      setWeather("");
      setVisibility("");
      setComment("");
    } catch (error: unknown) {
      if (error && typeof error === "object" && "response" in error) {
        const axiosError = error as AxiosError<{ error: string }>;
        if (axiosError.response?.data?.error) {
          setErrorMsg(`Error: ${axiosError.response.data.error}`);
        } else {
          setErrorMsg("Unknown server error");
        }
      } else if (error instanceof Error) {
        setErrorMsg(error.message);
      } else {
        setErrorMsg("Unknown error");
      }
    }
  };

  return (
    <div>
      <h2>Add new entry</h2>

      {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}
      <form onSubmit={addDiary}>
        <div>
          Date:{" "}
          <input type="date" value={date} onChange={({ target }) => setDate(target.value)} />
        </div>

        <div>
          Weather:
          {Object.values(Weather).map(w => (
            <label key={w} style={{ marginLeft: "10px" }}>
              <input
                type="radio"
                name="weather"
                value={w}
                checked={weather === w}
                onChange={({ target }) => setWeather(target.value as Weather)}
              />
              {w}
            </label>
          ))}
        </div>

        <div>
          Visibility:
          {Object.values(Visibility).map(v => (
            <label key={v} style={{ marginLeft: "10px" }}>
              <input
                type="radio"
                name="visibility"
                value={v}
                checked={visibility === v}
                onChange={({ target }) => setVisibility(target.value as Visibility)}
              />
              {v}
            </label>
          ))}
        </div>

        <div>
          Comment:{" "}
          <input value={comment} onChange={({ target }) => setComment(target.value)} />
        </div>

        <button type="submit">Add</button>
      </form>

      <h2>Diary entries</h2>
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
