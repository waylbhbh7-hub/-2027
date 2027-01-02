import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="cover-backdrop flex min-h-dvh items-center justify-center p-6">
          <div className="w-full max-w-sm rounded-3xl bg-white/95 p-8 text-center shadow-2xl">
            <h2 className="font-editorial text-2xl font-semibold text-[#9E455F]">
              Something went wrong
            </h2>
            <p className="mt-2 text-sm text-[#7C5863]">
              Please refresh the page to continue viewing the invitation.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full bg-[#A84F6A] px-7 py-2.5 text-sm font-semibold text-white transition hover:bg-[#8C3D55]"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
