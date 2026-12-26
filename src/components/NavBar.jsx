import { useEffect, useState } from "react";
import { locations, navIcons, navLinks } from "#constants";
import { asset } from "#lib/asset";
import useLocationStore from "#store/location";
import useWindowStore from "#store/window";
import dayjs from "dayjs";

const NavBar = () => {
  const openWindow = useWindowStore((state) => state.openWindow);
  const setActiveLocation = useLocationStore((state) => state.setActiveLocation);
  const [now, setNow] = useState(() => dayjs());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(dayjs()), 15_000);
    return () => window.clearInterval(timer);
  }, []);

  const handleNavClick = (type) => {
    if (type === "games") {
      setActiveLocation(locations.games);
      openWindow("finder");
      return;
    }
    if (type === "about") {
      const aboutTxt = locations.about?.children?.find(
        (item) => item.fileType === "txt"
      );
      if (aboutTxt) {
        openWindow("txtfile", aboutTxt);
      } else {
        setActiveLocation(locations.about);
        openWindow("finder");
      }
      return;
    }
    if (type === "finder") {
      setActiveLocation(locations.work);
    }
    openWindow(type);
  };

  return (
    <nav className="macos-menubar" aria-label="macOS menu bar">
      <div>
        <img
          src={asset("/images/logo.svg")}
          alt="Apple logo"
          className="invert brightness-200 size-4"
        />
        <p className="font-semibold tracking-tight text-white">
          Ricky&apos;s Portfolio
        </p>

        <ul>
          {navLinks.map(({ id, name, type }) => (
            <li key={id}>
              <button
                type="button"
                className="text-[13px] text-white/90 hover:text-white cursor-pointer px-2 py-0.5 rounded-md hover:bg-white/15 transition-colors focus-visible:outline-2 focus-visible:outline-blue-400"
                onClick={() => handleNavClick(type)}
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
              <img
                src={img}
                className="invert opacity-90 size-4"
                alt=""
                aria-hidden="true"
              />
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
