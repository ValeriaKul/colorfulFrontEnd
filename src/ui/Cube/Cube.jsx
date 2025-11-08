import "./_Cube.scss";

export default function Cube({props}) {
  return (
   <div className="scene" id={props}>
    <div className="cube">
      <div className="face front"></div>
      <div className="face back"></div>
      <div className="face right"></div>
      <div className="face left"></div>
      <div className="face top"></div>
      <div className="face bottom"></div>
    </div>
  </div>
  );
}
