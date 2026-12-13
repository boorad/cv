import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import data from "../../data/brad.json";

const recent = data.experiences
  .filter(job => job.start_date >= "2017-01-01")
  .sort((a, b) => b.start_date.localeCompare(a.start_date));

function RecentRoles() {
  const start = Date.UTC(2017, 0);
  const now = Date.now();
  const end = Math.max(now, ...recent.map(job => Date.parse(job.start_date)));
  const offset = (date: number) => (date - start) / (end - start) * 100;
  const month = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

  return (
    <figure>
      <figcaption>Roles since 2017</figcaption>
      {recent.map(job => {
        const left = offset(Date.parse(job.start_date));
        const right = offset(job.end_date ? Date.parse(job.end_date) : end);
        const dates = month.format(Date.parse(job.start_date)) + " – " +
          (job.end_date ? month.format(Date.parse(job.end_date)) : "Present");
        return (
          <div className="role" key={job.company} title={job.position + ", " + dates}>
            {job.company}
            <span className="track" role="img" aria-label={dates}>
              <span className={job.end_date ? "past" : "current"}
                style={{ left: left + "%", width: (right - left) + "%" }} />
            </span>
          </div>
        );
      })}
      <div className="role" aria-hidden="true">
        <div className="axis">
          <span>2017</span><span>{new Date((start + end) / 2).getUTCFullYear()}</span><span>Now</span>
        </div>
      </div>
    </figure>
  );
}

export function Summary({ showExperience }: { showExperience: () => void }) {
  return (
    <main className="profile">
      <div className="spread intro">
        <div>
          <h1>Software and data <em>graybeard.</em></h1>
          <p>{data.summary}</p>
          <p>Today I’m co-founder and CEO of <strong>AgentSCM</strong>. We help people and AI agents work on the same code with fewer merge conflicts.</p>
          <div className="social">
            {data.links.map(({ name, link }) => (
              <a key={link} href={link}>{name === "Github" ? "GitHub" : name}<ArrowUpRight size={15} /></a>
            ))}
          </div>
        </div>
        <RecentRoles />
      </div>
      <div className="spread background">
        <div>
          <h2>Career highlights</h2>
          {data.chapters.map(chapter => (
            <details key={chapter.title}>
              <summary>{chapter.title}<Plus size={19} /></summary>
              {chapter.paragraphs.map(text => <p key={text}>{text}</p>)}
            </details>
          ))}
          <button className="full" onClick={showExperience}>View all {data.experiences.length} roles <ArrowRight size={18} /></button>
        </div>
        <aside>
          <h2>Skills</h2>
          <ul>{data.skills.map(skill => <li key={skill.name}>{skill.name}</li>)}</ul>
          <h2>Education</h2>
          {data.education.map(edu => (
            <p key={edu.institution}><strong>{edu.institution}</strong><br />{edu.degree}, {edu.year}</p>
          ))}
          {data.interests.length > 0 && <><h2>Interests</h2><p>{data.interests.join(", ")}</p></>}
        </aside>
      </div>
      <section>
        <h2>Open source</h2>
        {data.open_source.map(project => (
          <div className="project" key={project.name}>
            <h3>{project.name}<small>{project.role}</small></h3>
            <p>{project.description}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
