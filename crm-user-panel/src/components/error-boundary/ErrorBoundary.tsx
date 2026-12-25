import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
  // Clears the error when it changes (e.g. the router location key), so navigating
  // away from a crash, even back to the same URL, renders the page again.
  resetKey?: unknown;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

// Catches render errors (including failed lazy chunk loads) below it and shows
// `fallback` instead of a blank screen.
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Hook an error-reporting service in here.
    console.error("Unhandled UI error:", error, info.componentStack);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export default ErrorBoundary;
