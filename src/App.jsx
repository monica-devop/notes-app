import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [groups, setGroups] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [color, setColor] = useState("#B38BFA");

  const [text, setText] = useState("");
  const [notes, setNotes] = useState([]);

  useEffect(() => {

    const data = JSON.parse(localStorage.getItem("groups"));

    if (data) {
      setGroups(data);
    }

  }, []);

  useEffect(() => {

    localStorage.setItem("groups", JSON.stringify(groups));

  }, [groups]);

  useEffect(() => {

    if (selected) {

      const data = JSON.parse(localStorage.getItem(selected.name));

      if (data) {
        setNotes(data);
      } else {
        setNotes([]);
      }

    }

  }, [selected]);

  function createGroup() {

    if (groupName.length < 2) {
      alert("Group name must be at least 2 letters");
      return;
    }

    for (let i = 0; i < groups.length; i++) {

      if (groups[i].name === groupName) {
        alert("Group already exists");
        return;
      }

    }

    const newGroup = {
      name: groupName,
      color: color
    };

    const data = [...groups, newGroup];

    setGroups(data);

    setGroupName("");

    setShowPopup(false);
  }

  function addNote() {

    if (text.trim() === "") return;

    const note = {
      message: text,
      time: new Date().toLocaleString()
    };

    const updated = [...notes, note];

    setNotes(updated);

    localStorage.setItem(
      selected.name,
      JSON.stringify(updated)
    );

    setText("");
  }

  function handleEnter(e) {

    if (e.key === "Enter") {
      e.preventDefault();
      addNote();
    }

  }

  return (
    <div className="container">


      <div className="sidebar">

        <h2 className="title">Pocket Notes</h2>

        {groups.map((g, i) => (

          <div
            key={i}
            className={
              selected && selected.name === g.name
                ? "group activeGroup"
                : "group"
            }
            onClick={() => setSelected(g)}
          >

            <div
              className="circle"
              style={{ backgroundColor: g.color }}
            >
              {g.name.substring(0, 2).toUpperCase()}
            </div>

            <span>{g.name}</span>

          </div>

        ))}

        <button
          className="addBtn"
          onClick={() => setShowPopup(true)}
        >
          +
        </button>

      </div>


      <div className="notesArea">

        {selected ? (

          <>

            <div className="topBar">

              <div
                className="circle"
                style={{ backgroundColor: selected.color }}
              >
                {selected.name.substring(0, 2).toUpperCase()}
              </div>

              <h3>{selected.name}</h3>

            </div>

            <div className="notesList">

              {notes.map((n, i) => (

                <div key={i} className="note">

                  <p>{n.message}</p>

                  <small>{n.time}</small>

                </div>

              ))}

            </div>

            <div className="inputBox">

              <textarea
                placeholder="Enter your text here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleEnter}
              />

              <button
                className={text ? "send active" : "send"}
                onClick={addNote}
              >
                ➤
              </button>

            </div>

          </>

        ) : (

          <div className="welcome">

            <h2>Pocket Notes</h2>

            <p>Select a group to start writing notes</p>

          </div>

        )}

      </div>


      {showPopup && (

        <div
          className="popup"
          onClick={() => setShowPopup(false)}
        >

          <div
            className="popupBox"
            onClick={(e) => e.stopPropagation()}
          >

            <h3>Create New Group</h3>

            <input
              placeholder="Group Name"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
            />

            <div className="colors">

              <span
                style={{ background: "#B38BFA" }}
                onClick={() => setColor("#B38BFA")}
              ></span>

              <span
                style={{ background: "#FF79F2" }}
                onClick={() => setColor("#FF79F2")}
              ></span>

              <span
                style={{ background: "#43E6FC" }}
                onClick={() => setColor("#43E6FC")}
              ></span>

              <span
                style={{ background: "#F19576" }}
                onClick={() => setColor("#F19576")}
              ></span>

              <span
                style={{ background: "#0047FF" }}
                onClick={() => setColor("#0047FF")}
              ></span>

              <span
                style={{ background: "#6691FF" }}
                onClick={() => setColor("#6691FF")}
              ></span>

            </div>

            <button onClick={createGroup}>
              Create
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;