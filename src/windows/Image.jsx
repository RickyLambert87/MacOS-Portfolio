import WindowControls from "#components/WindowControls";
import WindowWrapper from "#hoc/WindowWrapper";
import useWindowStore from "#store/window";

const Image = () => {
  const data = useWindowStore((state) => state.windows.imgfile?.data);

  if (!data) return null;

  const { name, imageUrl } = data;

  return (
    <>
      <div className="window-header">
        <WindowControls target="imgfile" />
        <h2>{name}</h2>
      </div>
      <div className="preview">
        {imageUrl ? <img src={imageUrl} alt={name} /> : null}
      </div>
    </>
  );
};

const ImageWindow = WindowWrapper(Image, "imgfile");

export default ImageWindow;
