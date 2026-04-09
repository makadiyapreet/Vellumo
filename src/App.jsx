import './App.css';
import WallCalendar from './components/WallCalendar';
import ErrorBoundary from './components/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <WallCalendar />
    </ErrorBoundary>
  );
}
