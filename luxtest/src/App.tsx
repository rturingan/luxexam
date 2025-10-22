import React, { useEffect, useRef, useState } from "react";

type Category = {
  key: string;
  label: string;
  content: React.ReactNode;
};

const categories: Category[] = [
  { key: "GET IT SOLD", label: "GET IT SOLD", content: (<p>…</p>) },
  { key: "FIND YOUR DREAM HOME", label: "FIND YOUR DREAM HOME", content: (<ul>…</ul>) },
  { key: "PHOTO GALLERY", label: "PHOTO GALLERY", content: (<ul>…</ul>) },
  { key: "OUR SERVICES", label: "OUR SERVICES", content: (<ul>…</ul>) },
  {
    key: "CALL OR VISIT",
    label: "CALL OR VISIT",
    content: (
      <div>
        <p>Email: <a href="mailto:hello@example.com">hello@example.com</a></p>
        <p>
          LinkedIn:{" "}
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            /in/your-handle
          </a>
        </p>
      </div>
    ),
  },
];

function Modal({ open, title, onClose, children }: {
  open: boolean; title: string; onClose: () => void; children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") onClose(); }
    if (open) { document.addEventListener("keydown", onKey); document.body.style.overflow = "hidden"; }
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={title}
         onClick={(e) => { if (e.target === ref.current) onClose(); }} ref={ref}>
      <div className="modal">
        <div className="modal-head">
          <h3>{title}</h3>
          <button className="icon-btn" aria-label="Close" onClick={onClose} autoFocus>×</button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalContent, setModalContent] = useState<React.ReactNode>(null);

  const [menuOpen, setMenuOpen] = useState(true); // <- NEW

  const openModal = (title: string, content: React.ReactNode) => {
    setModalTitle(title);
    setModalContent(content);
    setModalOpen(true);
  };

  // Fix: your categories don't have a "contact" key; open "CALL OR VISIT" instead
  const openContactFromPhoto = () => {
    const contact = categories.find(c => /call or visit/i.test(c.key)) ?? categories[0];
    openModal(contact.label, contact.content);
  };

  return (
    <div className="viewport">
      <header className="site-header" aria-label="Site header">
        <h1>Marci Metzger</h1>
        <p>Realtor for nearly 3 decades</p>
      </header>

      <main className="card" aria-label="Business card">
        {/* LEFT SIDE */}
        <div className="left-rail">
          <button
            className="menu-btn"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(v => !v)}
          >
             <img src="/mm.png" alt="Menu" className="menu-img" />
          </button>

          <nav
            className={`category-list ${menuOpen ? "is-open" : "is-closed"}`}
            aria-label="Categories"
          >
            {categories.map((cat) => (
              <button
                key={cat.key}
                className="category-item"
                onClick={() => openModal(cat.label, cat.content)}
                aria-haspopup="dialog"
                aria-controls="modal"
              >
                <span>{cat.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* RIGHT SIDE */}
        <div className="photo-wrap">
          <button
            className="photo-button"
            onClick={openContactFromPhoto}
            aria-haspopup="dialog"
            aria-controls="modal"
          >
            <img src="/profile.jpg" alt="Portrait of Marc Metzger" className="photo" loading="eager" />
            <span className="photo-cta">Contact</span>
          </button>
        </div>
      </main>

      <Modal open={modalOpen} title={modalTitle} onClose={() => setModalOpen(false)}>
        {modalContent}
      </Modal>
    </div>
  );
}
