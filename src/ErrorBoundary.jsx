import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("Dashboard crashed:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 20, fontFamily: "system-ui" }}>
          <h2 style={{ color: "#b91c1c", fontWeight: 700 }}>Dashboard crashed</h2>
          <pre
            style={{
              whiteSpace: "pre-wrap",
              background: "#fff",
              border: "1px solid #eee",
              padding: 12,
              borderRadius: 8,
              marginTop: 12,
            }}
          >
            {String(this.state.error)}
          </pre>
          <p style={{ marginTop: 12, color: "#444" }}>
            Open DevTools → Console for the stack trace (it will show the exact file/line).
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}
