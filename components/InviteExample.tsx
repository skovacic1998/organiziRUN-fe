import type { CSSProperties } from "react";

const runners = [
  { name: "Luka", pace: "5:10" },
  { name: "Ana", pace: "5:45" },
  { name: "Marko", pace: "6:00" },
];

// All reveals share a 10-second loop. One percent is 100 ms.
function revealAt(percent: number) {
  return { "--reveal": `${percent}%` } as CSSProperties;
}

function TypedText({ children, start }: { children: string; start: number }) {
  return (
    <span className="example-type" style={revealAt(start)}>
      <span>{children}</span>
      <span className="example-letters" aria-hidden="true">
        {Array.from(children, (letter, index) => (
          <span key={index} style={revealAt(start + index * 0.5)}>
            {letter}
          </span>
        ))}
      </span>
    </span>
  );
}

export function InviteExample() {
  return (
    <section className="invite-example" aria-labelledby="example-title">
      <svg className="example-track" viewBox="0 0 160 110" fill="none" aria-hidden="true">
        <g transform="translate(95 22) rotate(34)">
          <path d="M-50 -100V0a50 50 0 0 0 100 0V-100" stroke="var(--accent)" strokeWidth="54" />
          {[41, 59].map((r) => (
            <path
              key={r}
              d={`M-${r} -100V0a${r} ${r} 0 0 0 ${2 * r} 0V-100`}
              stroke="var(--bg)"
              strokeWidth="1.5"
            />
          ))}
          <g
            className="example-dots"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray="0 100"
          >
            <path
              pathLength="100"
              stroke="#261e2b"
              strokeDashoffset="-24"
              d="M-32 -16V0a32 32 0 0 0 64 0V-58"
            />
            <path
              pathLength="100"
              stroke="#fff8ee"
              strokeDashoffset="-34"
              d="M-50 -6V0a50 50 0 0 0 100 0V-54"
            />
            <path
              pathLength="100"
              stroke="#261e2b"
              strokeDashoffset="-49"
              d="M-68 0a68 68 0 0 0 136 0V-28"
            />
          </g>
        </g>
      </svg>
      <div className="example-heading">
        <p className="eyebrow">Primjer pozivnice</p>
        <label className="example-toggle">
          <input type="checkbox" role="switch" aria-label="Animacija pozivnice" defaultChecked />
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M4 3h3v10H4zm5 0h3v10H9z" />
            <path d="M4 2.5 13 8l-9 5.5Z" />
          </svg>
        </label>
      </div>
      <h2 id="example-title">
        <TypedText start={0}>Subotnji run</TypedText>
      </h2>
      <p className="example-details">
        <span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.7" />
          </svg>
          <TypedText start={6.5}>Jarun</TypedText>
        </span>
        <span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 6v6l4 2" />
          </svg>
          <TypedText start={9.5}>8:00</TypedText>
        </span>
        <span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="5" cy="18" r="2.5" />
            <circle cx="19" cy="6" r="2.5" />
            <path d="M7.5 18H17a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h9.5" />
          </svg>
          <TypedText start={12}>5,5 km</TypedText>
        </span>
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Ekipa</th>
            <th scope="col">Lagani tempo</th>
          </tr>
        </thead>
        <tbody>
          {runners.map(({ name, pace }, index) => {
            const start = 16 + index * 8.5;
            return (
              <tr key={name}>
                <th scope="row">
                  <span className="example-avatar" aria-hidden="true" style={revealAt(start)}>
                    {name[0]}
                  </span>
                  <TypedText start={start + 1}>{name}</TypedText>
                </th>
                <td>
                  <TypedText start={start + 4}>{`${pace} /km`}</TypedText>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="example-result">
        <p>Predloženi zajednički tempo</p>
        <div className="example-pace">
          <strong>
            6:00–6:15 <span>min/km</span>
          </strong>
          <small>Uz odabrani pomak od +15&nbsp;s/km.</small>
        </div>
      </div>
    </section>
  );
}
