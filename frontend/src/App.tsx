import { useEffect, useState } from "react";
import type { DiaryEntry, NewDiaryEntry, Weather, Visibility } from "./types";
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
      <h1>Diary Entries</h1>

      {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}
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
