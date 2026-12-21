import { ShaderFlow } from "../shaders/shader-flow";

export function PageBackdrop() {
  return <div className="ambient" aria-hidden="true">
    <ShaderFlow className="absolute inset-0 h-full w-full" scale={5} flowSpeed={[0,.11]}
      iterations={10} colorLowA={[.04,.085,.082]} colorHighA={[.37,.62,.51]}
      fadeCx={.76} fadeCy={.03} fadeRx={1.1} fadeRy={.76} />
  </div>;
}
