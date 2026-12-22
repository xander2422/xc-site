import content from "../content";
import FilloutForm from "./FilloutForm";
import split from "./Split.module.css";

export default function Contact() {
  const c = content.contact;

  return (
    <section id="contact" className={split.section} aria-labelledby="contact-title">
      <span id="book" />
      <div className={split.inner}>
        <div className={split.heading}>
          <p className="label">{c.label}</p>
          <h2 id="contact-title" className={`display ${split.title}`}>{c.title}</h2>
          <p className={split.intro}>{c.body}</p>
        </div>
        <FilloutForm id={c.filloutId} note={c.consultNote} />
      </div>
    </section>
  );
}
