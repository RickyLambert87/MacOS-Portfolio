import { useEffect, useState } from "react";
import { navIcons, navLinks } from "#constants";
import { asset } from "#lib/asset";
import useWindowStore from "#store/window";
import dayjs from "dayjs";

const NavBar = () => {
  const openWindow = useWindowStore((state) => state.openWindow);
  const [now, setNow] = useState(() => dayjs());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(dayjs()), 15_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <nav className="macos-menubar" aria-label="macOS menu bar">
      <div>
        <img src={asset("/images/logo.svg")} alt="Apple logo" />
        <p className="font-bold">Ricky&apos;s Portfolio</p>

        <ul>
          {navLinks.map(({ id, name, type }) => (
            <li key={id}>
              <button
                type="button"
                className="text-sm cursor-pointer hover:underline transition-all focus-visible:outline-2 focus-visible:outline-blue-500 rounded"
                onClick={() => openWindow(type)}
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <ul>
          {navIcons.map(({ id, img }) => (
            <li key={id}>
              <img src={img} className="icon-hover" alt="" aria-hidden="true" />
            </li>
          ))}
        </ul>
        <time dateTime={now.toISOString()}>
          {now.format("ddd MMM D h:mm A")}
        </time>
      </div>
    </nav>
  );
};

export default NavBar;
