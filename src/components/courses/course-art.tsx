import {
  Code2,
  Braces,
  Terminal,
  Sigma,
  Pi,
  BarChart3,
  Check,
  Layers,
} from "lucide-react";
export function CourseArt({
  kind,
  large = false,
}: {
  kind: string;
  large?: boolean;
}) {
  return (
    <div
      className={`course-art art-${kind} ${large ? "art-large" : ""}`}
      aria-hidden="true"
    >
      <span className="art-orbit" />
      <span className="art-dot" />
      {kind === "code" ? (
        <>
          <span className="art-window">
            <span className="window-dots">● ● ●</span>
            <Code2 size={62} />
            <span className="code-line" />
            <span className="code-line short" />
          </span>
          <span className="art-float">
            <Braces size={24} />
          </span>
          <Terminal className="art-corner" size={29} />
        </>
      ) : kind === "math" ? (
        <>
          <span className="math-formula">a² + b²</span>
          <Sigma size={77} />
          <span className="art-float">
            <Pi size={27} />
          </span>
          <span className="math-grid" />
        </>
      ) : (
        <>
          <span className="art-window project-window">
            <span className="window-dots">● ● ●</span>
            <span>
              <Check size={20} /> Planejar
            </span>
            <span>
              <Check size={20} /> Criar
            </span>
            <span>
              <Check size={20} /> Transformar
            </span>
          </span>
          <span className="art-float">
            <BarChart3 size={28} />
          </span>
          <Layers className="art-corner" size={30} />
        </>
      )}
    </div>
  );
}
