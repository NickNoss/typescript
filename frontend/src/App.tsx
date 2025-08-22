import { useEffect, useState } from "react";
import type { DiaryEntry } from "./types";
import { getAllDiaries } from "./diaryService";

function App() {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);

  useEffect(() => {
    getAllDiaries().then(data => {
      setDiaries(data);
    }).catch(err => {
      console.error("Error fetching diaries:", err);
    });
  }, []);

  return (
    <div style={{ padding: "1rem", fontFamily: "sans-serif" }}>
      <h1>Diaries</h1>
      {diaries.map(diary => (
        <div key={diary.id} style={{ marginBottom: "1rem" }}>
          <strong>{diary.date}</strong> <br />
          Weather: <b>{diary.weather}</b> <br />
          Visibility: <b>{diary.visibility}</b>
        </div>
      ))}
    </div>
  );
}

export default App;
