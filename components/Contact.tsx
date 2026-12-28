import { contact } from "@/content/site";
import { ArrowIcon, DownloadIcon } from "./icons";

export function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <h2>{contact.title}</h2>
        <ul>
          {contact.links.map(({ label, href }) => (
            <li key={label}>
              <a href={href}>
                {label}
                <ArrowIcon />
              </a>
            </li>
          ))}
          <li>
            <a href={contact.download.href}>
              {contact.download.label}
              <DownloadIcon />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
