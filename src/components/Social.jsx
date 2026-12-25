import { FaDiscord, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { links } from "../lib/site";

const all = [
  ["Discord", links.discord, FaDiscord],
  ["Instagram", links.instagram, FaInstagram],
  ["GitHub", links.github, FaGithub],
  ["LinkedIn", links.linkedin, FaLinkedinIn],
];

export default function Social({ className = "" }) {
  return (
    <ul className={`flex gap-2 ${className}`}>
      {all.map(([name, href, Icon]) => (
        <li key={name}>
          <a href={href} target="_blank" rel="noreferrer" aria-label={name} title={name} className="icon-button">
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
