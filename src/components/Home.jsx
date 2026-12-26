import { locations } from "#constants";
import { asset } from "#lib/asset";
import useLocationStore from "#store/location";
import useWindowStore from "#store/window";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";

const projects = locations.work?.children ?? [];

const Home = () => {
  const setActiveLocation = useLocationStore((state) => state.setActiveLocation);
  const openWindow = useWindowStore((state) => state.openWindow);

  const handleOpenProjectFinder = (project) => {
    setActiveLocation(project);
    openWindow("finder");
  };

  useGSAP(() => {
    const instances = Draggable.create(".folder", { bounds: "main" });
    return () => instances.forEach((instance) => instance.kill());
  }, []);

  return (
    <section id="home" aria-label="Desktop project folders">
      <ul>
        {projects.map((project) => (
          <li
            key={project.id}
            className="group folder cursor-pointer"
            onClick={() => handleOpenProjectFinder(project)}
          >
            <img src={asset("/images/folder.png")} alt={project.name} />
            <p>{project.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Home;
