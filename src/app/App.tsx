import { useState } from "react";
import { useUnistyles } from "react-native-unistyles";
import { Experiences } from "../components/Experiences";
import { Summary } from "../components/Summary";
import { ThemeChooser } from "../components/ThemeChooser";
import data from "../../data/brad.json";
import "./profile.css";

export function App() {
  const { rt } = useUnistyles();
  const [experience, setExperience] = useState(false);

  return (
    <div className="cv" data-theme={rt.themeName}>
      <header className="masthead">
        <button className="name" onClick={() => setExperience(false)}>{data.name}</button>
        <nav aria-label="CV">
          <button aria-pressed={!experience} onClick={() => setExperience(false)}>Summary</button>
          <button aria-pressed={experience} onClick={() => setExperience(true)}>Experience</button>
        </nav>
        <ThemeChooser />
      </header>
      {experience ? (
        <Experiences />
      ) : (
        <Summary showExperience={() => setExperience(true)} />
      )}
    </div>
  );
}
