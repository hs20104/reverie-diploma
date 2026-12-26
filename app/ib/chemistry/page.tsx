
"use client";

import { useMemo, useState } from "react";

const topics = [
  {
    id: "1",
    name: "Stoichiometric relationships",
    unit: "Reactivity",
    subtopics: [
      "The mole concept",
      "Chemical equations",
      "Reacting masses",
      "Limiting reactants",
      "Concentration of solutions",
      "Empirical and molecular formulae",
    ],
  },
  {
    id: "2",
    name: "Atomic structure",
    unit: "Structure",
    subtopics: [
      "The nuclear atom",
      "Protons, neutrons and electrons",
      "Isotopes",
      "Mass spectrometry",
    ],
  },
  {
    id: "3",
    name: "Electron configuration",
    unit: "Structure",
    subtopics: [
      "Energy levels",
      "Atomic orbitals",
      "Electron configurations",
      "Ionisation energy",
    ],
  },
  {
    id: "4",
    name: "Periodicity",
    unit: "Structure",
    subtopics: [
      "Periodic table organisation",
      "Periodic trends",
      "Properties of elements",
    ],
  },
  {
    id: "5",
    name: "Chemical bonding",
    unit: "Structure",
    subtopics: [
      "Ionic bonding",
      "Covalent bonding",
      "Metallic bonding",
      "Intermolecular forces",
      "Molecular geometry",
    ],
  },
  {
    id: "6",
    name: "Energetics",
    unit: "Reactivity",
    subtopics: [
      "Enthalpy changes",
      "Calorimetry",
      "Hess's law",
      "Bond enthalpies",
      "Energy profiles",
    ],
  },
  {
    id: "7",
    name: "Chemical kinetics",
    unit: "Reactivity",
    subtopics: [
      "Reaction rates",
      "Collision theory",
      "Factors affecting rate",
      "Rate expressions",
    ],
  },
  {
    id: "8",
    name: "Chemical equilibrium",
    unit: "Reactivity",
    subtopics: [
      "Dynamic equilibrium",
      "Equilibrium constants",
      "Le Chatelier's principle",
    ],
  },
  {
    id: "9",
    name: "Acids and bases",
    unit: "Reactivity",
    subtopics: [
      "Acid-base theories",
      "Strong and weak acids",
      "pH calculations",
      "Neutralisation",
      "Buffer solutions",
    ],
  },
  {
    id: "10",
    name: "Redox processes",
    unit: "Reactivity",
    subtopics: [
      "Oxidation states",
      "Redox equations",
      "Electrochemical cells",
      "Electrolysis",
    ],
  },
  {
    id: "11",
    name: "Organic chemistry",
    unit: "Structure",
    subtopics: [
      "Functional groups",
      "Homologous series",
      "Structural isomerism",
      "Organic reactions",
      "Reaction mechanisms",
    ],
  },
  {
    id: "12",
    name: "Advanced chemistry",
    unit: "HL",
    subtopics: [
      "Advanced bonding",
      "Advanced energetics",
      "Advanced kinetics",
      "Advanced equilibrium",
    ],
  },
];

export default function ChemistryPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [questionCount, setQuestionCount] = useState("10");
  const [started, setStarted] = useState(false);

  const filteredTopics = useMemo(() => {
    return topics.filter((topic) => {
      const matchesSearch =
        topic.name.toLowerCase().includes(search.toLowerCase()) ||
        topic.subtopics.some((s) =>
          s.toLowerCase().includes(search.toLowerCase())
        );

      const matchesFilter =
        filter === "All" ||
        (filter === "Structure" && topic.unit === "Structure") ||
        (filter === "Reactivity" && topic.unit === "Reactivity") ||
        (filter === "HL" && topic.unit === "HL");

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  const toggleTopic = (id: string) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const selectAll = () => {
    if (selected.length === filteredTopics.length) {
      setSelected([]);
    } else {
      setSelected(filteredTopics.map((topic) => topic.id));
    }
  };

  const selectedNames = topics.filter((topic) =>
    selected.includes(topic.id)
  );

  return (
    <main className="app">
      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .app {
          min-height: 100vh;
          background: #faf9f6;
          color: #25251f;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 13px;
        }

        .nav {
          height: 62px;
          border-bottom: 1px solid #e9e7e0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 6%;
          background: #faf9f6;
        }

        .logo {
          font-family: Georgia, serif;
          font-size: 25px;
          letter-spacing: -1.4px;
          color: #33352d;
        }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 24px;
          color: #77766e;
          font-size: 11px;
        }

        .guest {
          padding: 8px 13px;
          border: 1px solid #e3e0d8;
          border-radius: 3px;
        }

        .content {
          max-width: 1100px;
          margin: auto;
          padding: 42px 28px 80px;
        }

        .topline {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #99978e;
          font-size: 10px;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 34px;
        }

        h1 {
          font-family: Georgia, serif;
          font-weight: 400;
          font-size: 43px;
          letter-spacing: -1.8px;
          margin: 0 0 8px;
        }

        .subtitle {
          color: #85837a;
          line-height: 1.7;
          margin: 0 0 35px;
          font-size: 12px;
        }

        .workspace {
          border: 1px solid #e7e4dc;
          background: #fffefa;
          border-radius: 4px;
          overflow: hidden;
        }

        .workspace-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 17px 20px;
          border-bottom: 1px solid #ebe8e1;
          gap: 12px;
          flex-wrap: wrap;
        }

        .workspace-name {
          font-family: Georgia, serif;
          font-size: 17px;
        }

        .workspace-controls {
          display: flex;
          align-items: center;
          gap: 9px;
          flex-wrap: wrap;
        }

        button, input, select {
          font: inherit;
        }

        button {
          cursor: pointer;
        }

        .small-button {
          border: 1px solid #e4e1d9;
          background: transparent;
          padding: 8px 12px;
          color: #68675f;
          border-radius: 3px;
          font-size: 11px;
        }

        .small-button:hover {
          background: #f3f2ed;
        }

        .level {
          color: #8c8a80;
          font-size: 10px;
          padding: 7px 10px;
          background: #f1f0eb;
          border-radius: 3px;
        }

        .builder {
          padding: 23px 20px 20px;
        }

        .builder-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 17px;
        }

        .builder-heading h2 {
          font-size: 12px;
          font-weight: 500;
          margin: 0;
        }

        .builder-heading span {
          color: #99978e;
          font-size: 10px;
        }

        .filters {
          display: flex;
          gap: 7px;
          margin-bottom: 17px;
          flex-wrap: wrap;
        }

        .filter {
          background: transparent;
          border: 1px solid #e5e2da;
          border-radius: 3px;
          padding: 7px 13px;
          color: #77756d;
          font-size: 10px;
        }

        .filter.active {
          background: #41463b;
          border-color: #41463b;
          color: white;
        }

        .search {
          width: 100%;
          border: 1px solid #e7e4dc;
          background: #fff;
          padding: 12px 13px;
          border-radius: 3px;
          outline: none;
          margin-bottom: 18px;
          font-size: 11px;
        }

        .search:focus {
          border-color: #969985;
        }

        .topic-list {
          border-top: 1px solid #eeeae3;
        }

        .topic {
          border-bottom: 1px solid #eeeae3;
        }

        .topic-row {
          width: 100%;
          border: none;
          background: transparent;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 14px 5px;
          text-align: left;
          color: #35352e;
        }

        .topic-row:hover {
          background: #faf9f5;
        }

        .check {
          width: 15px;
          height: 15px;
          border: 1px solid #d8d5cc;
          border-radius: 2px;
          display: grid;
          place-items: center;
          color: white;
          font-size: 10px;
          flex-shrink: 0;
        }

        .check.on {
          background: #535a4b;
          border-color: #535a4b;
        }

        .topic-title {
          flex: 1;
          font-size: 12px;
        }

        .topic-unit {
          font-size: 9px;
          color: #929085;
          text-transform: uppercase;
          letter-spacing: .7px;
        }

        .arrow {
          color: #99978e;
          font-size: 12px;
          width: 16px;
          text-align: center;
        }

        .subtopics {
          padding: 0 10px 13px 34px;
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
        }

        .subtopic {
          background: #f3f2ed;
          color: #747267;
          border-radius: 2px;
          padding: 7px 9px;
          font-size: 10px;
        }

        .empty {
          padding: 30px 10px;
          color: #99978e;
          text-align: center;
        }

        .bottom {
          border-top: 1px solid #ebe8e1;
          padding: 18px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          flex-wrap: wrap;
        }

        .selection-info {
          color: #85837a;
          font-size: 10px;
          line-height: 1.7;
        }

        .start-area {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .count-select {
          border: 1px solid #e4e1d9;
          background: #fff;
          border-radius: 3px;
          padding: 10px;
          font-size: 10px;
          color: #68675f;
        }

        .start {
          background: #41463b;
          border: 1px solid #41463b;
          color: white;
          border-radius: 3px;
          padding: 11px 20px;
          font-size: 11px;
        }

        .start:hover {
          background: #59604f;
        }

        .syllabus {
          margin-top: 45px;
        }

        .syllabus h2 {
          font-family: Georgia, serif;
          font-weight: 400;
          font-size: 21px;
          margin: 0 0 16px;
        }

        .syllabus-links {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }

        .syllabus-link {
          color: #77756d;
          border: 1px solid #e6e3dc;
          padding: 10px 13px;
          background: #fffefa;
          border-radius: 3px;
          font-size: 10px;
        }

        .notice {
          margin-top: 25px;
          border: 1px solid #e7e4dc;
          padding: 16px;
          background: #f5f4ef;
          color: #77756d;
          line-height: 1.7;
          font-size: 11px;
        }

        .footer {
          border-top: 1px solid #e9e7e0;
          padding: 22px 6%;
          color: #a09e94;
          font-size: 10px;
          display: flex;
          justify-content: space-between;
        }

        .practice {
          margin-top: 25px;
          border: 1px solid #e7e4dc;
          background: #fffefa;
          padding: 25px;
          border-radius: 4px;
        }

        .practice h2 {
          font-family: Georgia, serif;
          font-weight: 400;
          font-size: 23px;
          margin: 0 0 12px;
        }

        .practice p {
          color: #85837a;
          line-height: 1.7;
          font-size: 11px;
        }

        @media (max-width: 600px) {
          .content {
            padding: 30px 15px 55px;
          }

          h1 {
            font-size: 35px;
          }

          .nav {
            padding: 0 17px;
          }

          .nav-right {
            gap: 10px;
          }

          .bottom {
            align-items: flex-start;
            flex-direction: column;
          }

          .start-area {
            width: 100%;
          }

          .start {
            flex: 1;
          }
        }
      `}</style>

      <header className="nav">
        <div className="logo">r ê verie</div>
        <div className="nav-right">
          <span>IB Diploma</span>
          <span className="guest">Guest</span>
        </div>
      </header>

      <div className="content">
        <div className="topline">
          <span>r ê verie / IB Diploma / Chemistry</span>
          <span>Study workspace</span>
        </div>

        <h1>Chemistry</h1>
        <p className="subtitle">
          Build a practice feed from your syllabus. Choose the topics
          you want to work on, then start your session.
        </p>

        <section className="workspace">
          <div className="workspace-top">
            <div className="workspace-name">Chemistry workspace</div>
            <div className="workspace-controls">
              <span className="level">IB DP · SL & HL</span>
              <button
                className="small-button"
                onClick={() => {
                  setSelected([]);
                  setStarted(false);
                }}
              >
                Reset
              </button>
            </div>
          </div>

          <div className="builder">
            <div className="builder-heading">
              <h2>Feed builder</h2>
              <span>{selected.length} selected</span>
            </div>

            <div className="filters">
              {["All", "Structure", "Reactivity", "HL"].map((item) => (
                <button
                  key={item}
                  className={`filter ${filter === item ? "active" : ""}`}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <input
              className="search"
              placeholder="Filter topics or subtopics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="builder-heading">
              <h2>Filter topics</h2>
              <button className="small-button" onClick={selectAll}>
                {selected.length === filteredTopics.length
                  ? "Clear visible"
                  : "Select visible"}
              </button>
            </div>

            <div className="topic-list">
              {filteredTopics.length === 0 ? (
                <div className="empty">No matching topics found.</div>
              ) : (
                filteredTopics.map((topic) => (
                  <div className="topic" key={topic.id}>
                    <div className="topic-row">
                      <button
                        className={`check ${
                          selected.includes(topic.id) ? "on" : ""
                        }`}
                        onClick={() => toggleTopic(topic.id)}
                        aria-label={`Select ${topic.name}`}
                      >
                        {selected.includes(topic.id) ? "✓" : ""}
                      </button>

                      <span
                        className="topic-title"
                        onClick={() =>
                          setExpanded(
                            expanded === topic.id ? null : topic.id
                          )
                        }
                        style={{ cursor: "pointer" }}
                      >
                        {topic.name}
                      </span>

                      <span className="topic-unit">{topic.unit}</span>

                      <button
                        className="arrow"
                        onClick={() =>
                          setExpanded(
                            expanded === topic.id ? null : topic.id
                          )
                        }
                        aria-label="Expand subtopics"
                      >
                        {expanded === topic.id ? "−" : "+"}
                      </button>
                    </div>

                    {expanded === topic.id && (
                      <div className="subtopics">
                        {topic.subtopics.map((subtopic) => (
                          <span className="subtopic" key={subtopic}>
                            {subtopic}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bottom">
            <div className="selection-info">
              {selected.length === 0
                ? "No topics selected · Select topics or mix everything."
                : `${selected.length} topic area(s) selected`}
            </div>

            <div className="start-area">
              <select
                className="count-select"
                value={questionCount}
                onChange={(e) => setQuestionCount(e.target.value)}
              >
                <option value="5">5 questions</option>
                <option value="10">10 questions</option>
                <option value="15">15 questions</option>
                <option value="20">20 questions</option>
              </select>

              <button
                className="start"
                onClick={() => setStarted(true)}
              >
                Start →
              </button>
            </div>
          </div>
        </section>

        {started && (
          <section className="practice">
            <h2>Your practice feed</h2>
            <p>
              Your session is ready for {questionCount} questions.
              {selectedNames.length > 0
                ? ` Selected topics: ${selectedNames
                    .map((topic) => topic.name)
                    .join(", ")}.`
                : " All available topic areas are included."}
            </p>
            <p>
              The question engine will be connected in the next
              development stage. No questions have been loaded yet.
            </p>
            <button
              className="small-button"
              onClick={() => setStarted(false)}
            >
              ← Back to feed builder
            </button>
          </section>
        )}

        <section className="syllabus">
          <h2>Questions by syllabus</h2>
          <div className="syllabus-links">
            <span className="syllabus-link">IB Chemistry · SL</span>
            <span className="syllabus-link">IB Chemistry · HL</span>
            <span className="syllabus-link">Topic practice</span>
          </div>
        </section>

        <div className="notice">
          This is the initial interface prototype. The topic and subtopic
          labels are provisional, not a verified reproduction of the
          complete current IB Chemistry syllabus. We will validate the
          syllabus structure before adding the question bank.
        </div>
      </div>

      <footer className="footer">
        <span>r ê verie</span>
        <span>IB DIPLOMA · CHEMISTRY</span>
      </footer>
    </main>
  );
}
