import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./App.css";

class SceneBoundary extends React.Component {
  constructor(props) { super(props); this.state = { bad: false }; }
  static getDerivedStateFromError() { return { bad: true }; }
  componentDidCatch(e) { console.warn("scene fallback:", e); }
  render() {
    return this.state.bad ? <div className="scene-crashed">сцена отдыхает</div> : this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <SceneBoundary>
            <App />
        </SceneBoundary>
    </React.StrictMode>
);
