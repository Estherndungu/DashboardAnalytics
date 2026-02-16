import ErrorBoundary from "./ErrorBoundary.jsx";
import AnomalyDetectionDashboard from "./AnomalyDetectionDashboard.jsx";

export default function App() {
  return (
    <ErrorBoundary>
      <AnomalyDetectionDashboard />
    </ErrorBoundary>
  );
}
