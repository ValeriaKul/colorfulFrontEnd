import "./_Ball.scss";

export default function Ball({ props }) {
  return (
    <div className="ball-wrapper" id={props}>
      <div className="ball" id={props} />
    </div>
  );
}
