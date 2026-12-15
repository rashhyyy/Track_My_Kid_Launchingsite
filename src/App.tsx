import { Component, useState, type ErrorInfo, type ReactNode } from 'react';
import { AppRouter } from '@/routes/AppRouter';
import { Preloader } from '@/components/Preloader';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message || 'Unexpected render error' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
          <div className="max-w-md rounded-2xl border border-red-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-red-700">Something went wrong</h2>
            <p className="mt-2 text-sm text-slate-600">{this.state.message}</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <AppErrorBoundary>
      {showPreloader && (
        <Preloader onComplete={() => setShowPreloader(false)} />
      )}
      <AppRouter />
    </AppErrorBoundary>
  );
}
