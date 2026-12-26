import { DATA } from "@/data/resume";

export function Footer() {
  return (
    <footer className="foot">
      <span>
        &copy; {new Date().getFullYear()} {DATA.name}
      </span>
      <span>
        Open source under the <a href="https://opensource.org/licenses/MIT">MIT License</a>, on{" "}
        <a href="https://github.com/oogunjob/Tosin-Ogunjobi-Portfolio">GitHub</a>
      </span>
    </footer>
  );
}
