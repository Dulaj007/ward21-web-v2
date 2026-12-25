import { useEffect, useRef } from "react";
import { followLight } from "../lib/light";

/**
 * Darkness over a scene with a round light in it. Needs a parent with `position: relative`.
 * `beam` also makes brighter what is in the light, for scenes that are very dark themselves.
 */
export default function Light({ radius = "24rem", depth = 0.85, beam = false }) {
  const ref = useRef(null);
  useEffect(() => followLight(ref.current), []);
  return (
    <div ref={ref} className="light" style={{ "--r": radius, "--depth": depth }} aria-hidden="true">
      {beam && <i className="light-beam" />}
      <i className="light-dark" />
    </div>
  );
}
