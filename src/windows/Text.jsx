import WindowControls from "#components/WindowControls";
import WindowWrapper from "#hoc/WindowWrapper";
import useWindowStore from "#store/window";

const Text = () => {
  const data = useWindowStore((state) => state.windows.txtfile.data);

  if (!data) return null;

  const isAvatar = data.imageStyle === "avatar";

  return (
    <>
      <div className="window-header">
        <WindowControls target="txtfile" />
        <h2>{data.name}</h2>
      </div>
      <div className="p-5 space-y-5 bg-white max-h-[72vh] overflow-y-auto">
        {data.image && (
          <img
            src={data.image}
            alt={data.name}
            className={
              isAvatar
                ? "w-36 h-36 mx-auto object-cover border-4 border-gray-100 rounded-full shadow-sm"
                : "w-full aspect-[16/10] object-cover rounded-xl border border-gray-200 shadow-sm"
            }
          />
        )}
        {data.subtitle && (
          <h3 className="text-lg font-semibold text-gray-900">
            {data.subtitle}
          </h3>
        )}
        {data.description && data.description.length > 0 && (
          <div className="space-y-3 leading-relaxed text-[15px] text-gray-800">
            {data.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

const TextWindow = WindowWrapper(Text, "txtfile");

export default TextWindow;
