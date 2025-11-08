import React, { useRef, useState, useCallback, useEffect } from "react";
import Editor from "@monaco-editor/react";
import debounce from "lodash.debounce";
import "./_LiveEditor.scss";
import { useTranslation } from "react-i18next";
import { VscRunCoverage } from "react-icons/vsc";
import { VscRunErrors } from "react-icons/vsc";
import { RiResetRightLine } from "react-icons/ri";

const TABS = ["html", "css", "js"];

const LiveEditor = () => {
  const [activeTab, setActiveTab] = useState("html");
  const [html, setHtml] = useState("<!-- HTML здесь -->");
  const [css, setCss] = useState("/* CSS здесь */");
  const [js, setJs] = useState("// JavaScript здесь");
  const [dirty, setDirty] = useState(true);
  const [hasErrors, setHasErrors] = useState(false);
  const iframeRef = useRef(null);
  const editorRef = useRef(null);
  const monacoRef = useRef(null);

  const { t } = useTranslation();

  useEffect(() => {
    if (activeTab !== "html" && monacoRef.current && editorRef.current) {
      const model = editorRef.current.getModel();
      monacoRef.current.editor.setModelMarkers(model, "htmlValidation", []);
    }
    setHasErrors(false);
  }, [activeTab]);

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;

    if (activeTab === "css" && monaco.languages.css) {
      monaco.languages.css.cssDefaults.setOptions({ validate: true });
    }
    if (activeTab === "js" && monaco.languages.typescript) {
      monaco.languages.typescript.javascriptDefaults.setDiagnosticsOptions({
        noSyntaxValidation: false,
        noSemanticValidation: false,
      });
    }
    console.log(dirty);
    
    const validateHTML = debounce(() => {
      const model = editor.getModel();
      if (!model || activeTab !== "html") return;
      monaco.editor.setModelMarkers(model, "htmlValidation", []);
      const lines = model.getLinesContent();
      const markers = [];
      let errorFound = false;
      lines.forEach((line, idx) => {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith("<")) {
          errorFound = true;
          markers.push({
            severity: monaco.MarkerSeverity.Error,
            message: t("html-error-message"),
            startLineNumber: idx + 1,
            startColumn: 1,
            endLineNumber: idx + 1,
            endColumn: line.length + 1,
          });
        }
      });
      monaco.editor.setModelMarkers(model, "htmlValidation", markers);
      setHasErrors(errorFound);
    }, 300);

    editor.onDidChangeModelContent(() => {
      setDirty(true);
      validateHTML();
    });

    validateHTML();
  };

useEffect(() => {
  if (!monacoRef.current) return;

  monacoRef.current.languages.css.cssDefaults.setOptions({
    validate: activeTab === 'css',
  });

  monacoRef.current.languages.typescript.javascriptDefaults.setDiagnosticsOptions({
    noSyntaxValidation: activeTab !== 'js',
    noSemanticValidation: activeTab !== 'js',
  });
}, [activeTab]);


 const updatePreview = useCallback(() => {
  if (activeTab === "html" && hasErrors) return;

  const fullDoc = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>${css}</style>
      </head>
      <body>
        ${html}
        <script>
          ${js}
        </script>
      </body>
    </html>
  `;
  iframeRef.current.srcdoc = fullDoc;
  setDirty(false);
}, [html, css, js, activeTab, hasErrors]);


  const handleChange = (setter) => (value) => {
    setter(value || "");
    setDirty(true);
  };

  const handleRun = () => {
    if (activeTab === "html" && monacoRef.current && editorRef.current) {
      const model = editorRef.current.getModel();
      const markers = monacoRef.current.editor.getModelMarkers({
        resource: model.uri,
      });
      if (markers.length > 0) {
        setHasErrors(true);
        return;
      }
    }
    updatePreview();
  };

  useEffect(() => {
    setHtml(t("html-comment"));
    setCss(t("css-comment"));
    setJs(t("js-comment"));
    setHasErrors(false);
  }, [t]);

  const handleReset = () => {
    if (activeTab === "html") {
      setHtml(t("html-comment"));
      editorRef.current?.getModel().setValue(t("html-comment"));
    }
    if (activeTab === "css") {
      setCss(t("css-comment"));
      editorRef.current?.getModel().setValue(t("css-comment"));
    }
    if (activeTab === "js") {
      setJs(t("js-comment"));
      editorRef.current?.getModel().setValue(t("js-comment"));
    }
  };


  return (
    <div className="live-editor">
      <div className="live-editor__editor-panel">
        <div className="live-editor__tabs">
          {TABS.map((tab) => (
            <button
              key={tab}
              className={`live-editor__tab ${
                activeTab === tab ? "live-editor__tab--active" : ""
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.toUpperCase()}
            </button>
          ))}
          <div className="live-editor__controls">
            <button className="btn btn--run" onClick={handleRun}>
              {hasErrors ? (
                <VscRunErrors style={{ color: "#f44336", fontSize: "1.2em" }} />
              ) : (
                <VscRunCoverage
                  style={{ color: "#4caf50", fontSize: "1.2em" }}
                />
              )}
              <span className="btn__label">Run</span>
            </button>
            <button className="btn btn--reset" onClick={handleReset}>
              <RiResetRightLine />
              <span className="btn__label">Reset</span>
            </button>
          </div>
        </div>
        <div
          className={`live-editor__editor ${
            hasErrors ? "live-editor__editor--error" : ""
          }`}
        >
          <Editor
            key={activeTab}
            height="100%"
            language={activeTab}
            value={activeTab === "html" ? html : activeTab === "css" ? css : js}
            onChange={
              activeTab === "html"
                ? handleChange(setHtml)
                : activeTab === "css"
                ? handleChange(setCss)
                : handleChange(setJs)
            }
            onMount={handleEditorDidMount}
            options={{
              minimap: { enabled: false },
              automaticLayout: true,
              hover: {
                above: false,
                delay: 200,
              },
            }}
          />
        </div>
      </div>
      <div className="live-editor__preview-panel">
        <h3 className="live-editor__preview-title">Live Preview</h3>
        <div className="live-editor__preview-frame">
          <iframe
            title="live-preview"
            ref={iframeRef}
            sandbox="allow-scripts"
          />
        </div>
      </div>
    </div>
  );
};

export default LiveEditor;
