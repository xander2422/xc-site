import Script from "next/script";
import styles from "./FilloutForm.module.css";

// The fields, notifications and thank-you page are edited in Fillout, not here.
export default function FilloutForm({ id, note }) {
  return (
    <div>
      <div
        className={styles.embed}
        data-fillout-id={id}
        data-fillout-embed-type="standard"
        data-fillout-inherit-parameters=""
        data-fillout-dynamic-resize=""
      />
      <noscript>
        <a href={`https://forms.fillout.com/t/${id}`}>Open the contact form</a>
      </noscript>
      <p className={styles.note}>{note}</p>
      <Script src="https://server.fillout.com/embed/v1/" strategy="lazyOnload" />
    </div>
  );
}
