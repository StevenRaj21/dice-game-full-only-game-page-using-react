/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import "../styles/EditPlayerPopup.css";

const EditPlayerPopup = ({
  show,
  onClose,
  player1Name,
  player2Name,
  onSave,
}) => {
  const [editablePlayer1Name, setEditablePlayer1Name] = useState("");
  const [editablePlayer2Name, setEditablePlayer2Name] = useState("");

  useEffect(() => {
    if (!show) return;

    setEditablePlayer1Name(player1Name ?? "");
    setEditablePlayer2Name(player2Name ?? "");
  }, [show, player1Name, player2Name]);

  if (!show) return null;

  const handleSave = () => {
    onSave(
      editablePlayer1Name || "PLAYER 1",
      editablePlayer2Name || "PLAYER 2"
    );
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="edit-popup">
        <h2>Edit Player Names</h2>

        <input
          type="text"
          value={editablePlayer1Name}
          onChange={(event) =>
            setEditablePlayer1Name(event.target.value)
          }
          placeholder="Player 1 Name"
        />

        <input
          type="text"
          value={editablePlayer2Name}
          onChange={(event) =>
            setEditablePlayer2Name(event.target.value)
          }
          placeholder="Player 2 Name"
        />

        <div className="popup-buttons">
          <button className="save-btn" onClick={handleSave}>
            Save
          </button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default EditPlayerPopup;