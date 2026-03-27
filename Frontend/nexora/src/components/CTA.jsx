import { useState } from "react";
import QuoteModal from "./QuoteModal";

function CTA() {
  const [open, setOpen] = useState(false);

  return (
    <section style={{ textAlign: "center", padding: "40px" }}>
      <h2>READY TO SECURE YOUR BUSINESS?</h2>
      <button onClick={() => setOpen(true)}>
        Request a Free Assessment
      </button>

      <QuoteModal isOpen={open} onClose={() => setOpen(false)} />
    </section>
  );
}

export default CTA;