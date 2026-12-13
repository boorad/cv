import { Plus } from "lucide-react";
import { useState } from "react";
import data from "../../data/brad.json";
import "./experience.css";

const roles = [...data.experiences].sort((a, b) => b.start_date.localeCompare(a.start_date));
type Role = typeof roles[number];
const areas = [
  ["data", "Data"], ["app", "Apps"], ["devops", "DevOps"], ["gotomarket", "Go-to-market"],
] as const;
const filters = ["All roles", "Entrepreneurial", "Enterprise", "Acquired"] as const;
const month = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

function monthIndex(date: Date) {
  return date.getUTCFullYear() * 12 + date.getUTCMonth();
}

function durationLabel(months: number) {
  if (months < 1) return "< 1 mo";
  const years = Math.floor(months / 12);
  const remainder = months % 12;
  return [
    years && `${years} ${years === 1 ? "yr" : "yrs"}`,
    remainder && `${remainder} ${remainder === 1 ? "mo" : "mos"}`,
  ].filter(Boolean).join(" ");
}

interface RowProps {
  job: Role;
  months: number;
  scale: number;
  offset: number;
}

function RoleRow({ job, months, scale, offset }: RowProps) {
  const responsibilities = (level: number) =>
    areas.filter(([key]) => job[key] === level).map(([, name]) => name).join(", ");

  return (
    <details>
      <summary className="job-grid">
        <span className="dates">
          <time dateTime={job.start_date}>{month.format(Date.parse(job.start_date))}</time>
          {" – "}
          {job.end_date
            ? <time dateTime={job.end_date}>{month.format(Date.parse(job.end_date))}</time>
            : <b>Present</b>}
          <span className="tenure">{durationLabel(months)}</span>
        </span>
        <span className="employer">
          <strong>{job.company}</strong>
          <span>{job.position}</span>
        </span>
        <span className="stage">
          {job.category}
          {job.acquired && <span>Acquired by {job.acquired}</span>}
        </span>
        <span className="matrix">
          {areas.map(([key, name]) => {
            const level = job[key];
            const label = name + " · " + (level === 2 ? "Lead" : "Contributor");
            return <span key={key}>{level > 0 &&
              <i className={level === 2 ? "lead" : "contributor"} role="img" aria-label={label} title={label} />}
            </span>;
          })}
        </span>
        <Plus size={20} aria-hidden="true" />
        <span className={job.end_date ? "tenure-track" : "tenure-track ongoing"} aria-hidden="true">
          <span style={{
            marginLeft: `min(${100 * offset / scale}%, 100% - 3px)`,
            width: `${100 * months / scale}%`,
          }} />
        </span>
      </summary>
      <div className="job-copy">
        <h2>{job.summary}</h2>
        <p>{job.description}</p>
        {[2, 1].map(level => {
          const names = responsibilities(level);
          return names && <div key={level}><strong>{level === 2 ? "Lead" : "Contributor"}</strong> {names}</div>;
        })}
      </div>
    </details>
  );
}

export function Experiences() {
  const [filter, setFilter] = useState<typeof filters[number]>("All roles");
  const now = monthIndex(new Date());
  const timeline = roles.map(job => {
    const start = monthIndex(new Date(job.start_date));
    const end = job.end_date ? monthIndex(new Date(job.end_date)) : now;
    return { job, start, months: end - start };
  });
  // Keep the timeline fixed when a filter hides the earliest role.
  const first = Math.min(...timeline.map(entry => entry.start));
  const span = Math.max(1, now - first);
  const decades = [];
  for (let year = Math.ceil(first / 120) * 10; year * 12 < now; year += 10) {
    const position = 100 * (year * 12 - first) / span;
    if (position > 12 && position < 88) decades.push({ year, position });
  }
  const visible = timeline.filter(({ job }) => filter === "All roles" ||
    (filter === "Acquired" ? job.acquired : job.category === filter.toLowerCase()));

  return (
    <main className="profile experience">
      <div className="history">
        <h1>Experience</h1>
        <div className="tools">
          <div className="filters" role="group" aria-label="Filter roles">
            {filters.map(label => (
              <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>
                {label}
              </button>
            ))}
          </div>
          <span role="status">{visible.length} {visible.length === 1 ? "role" : "roles"}</span>
        </div>
        <div className="history-head">
          <div className="job-grid column-head" aria-hidden="true">
            <span>Dates</span><span>Company &amp; role</span><span>Company type</span>
            <div>
              <div className="legend"><i className="lead" />Lead<i className="contributor" />Contributor</div>
              <div className="matrix">
                {areas.map(([key, name]) => <span key={key}>{key === "gotomarket" ? "GTM" : name}</span>)}
              </div>
            </div>
          </div>
          <div className="career-axis">
            <span>{Math.floor(first / 12)}</span>
            {decades.map(({ year, position }) => (
              <span className="decade" key={year} style={{ left: `${position}%` }}>{year}</span>
            ))}
            <span>Now</span>
          </div>
        </div>
        {visible.map(({ job, months, start }) => (
          <RoleRow key={job.company} job={job} months={months} scale={span} offset={start - first} />
        ))}
      </div>
    </main>
  );
}
