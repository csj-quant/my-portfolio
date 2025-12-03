import { useEffect } from "react";
import Prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";

export default function CodeBlock({ code, language = "cpp" }) {
  useEffect(() => {
    Prism.highlightAll();
  }, []);

  return (
    <pre className="code-block">
      <code className={`language-${language}`}>
        {code}
      </code>
    </pre>
  );
}
