import "./Modal.css"


type ModalProps = {
  title: string;
  buttonText: string;
  newTask: string;
  setNewTask: (value: string) => void;
  onClose: () => void;
  onAdd: () => void;
};

function Modal({
  title,
  buttonText,
  newTask,
  setNewTask,
  onClose,
  onAdd,
}: ModalProps) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{title}</h2>
        <input
          type="text"
          placeholder="Input your note..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          autoFocus
        />
        <div className="modal-buttons">
          <button className="cancel-btn" onClick={onClose}>
            CANCEL
          </button>
          <button className="apply-btn" onClick={onAdd}>
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
