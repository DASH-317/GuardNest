function QuoteModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div>
      <h2>Quote Modal</h2>
      <button onClick={onClose}>Close</button>
    </div>
  );
}

export default QuoteModal;