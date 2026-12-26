import useWindowStore from "#store/window";

const WindowControls = ({ target }) => {
  const closeWindow = useWindowStore((state) => state.closeWindow);

  const stopDrag = (event) => {
    event.stopPropagation();
  };

  return (
    <div className="window-controls" onMouseDown={stopDrag}>
      <button
        type="button"
        className="close"
        aria-label={`Close ${target} window`}
        onClick={() => closeWindow(target)}
      />
      <button
        type="button"
        className="minimize"
        aria-label={`Minimise ${target} window`}
        onClick={() => closeWindow(target)}
      />
      <button
        type="button"
        className="maximize"
        aria-label={`Maximise ${target} window`}
        disabled
      />
    </div>
  );
};

export default WindowControls;
