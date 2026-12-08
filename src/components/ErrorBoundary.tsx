import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Nieoczekiwany błąd aplikacji:', error, info);
  }

  handleReload = (): void => {
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-[#f9f7f2] text-[#2a2a1e] flex items-center justify-center p-6 font-sans">
          <div className="max-w-md w-full bg-[#fdfbf7] border-2 border-[#e5e5d1] rounded-2xl shadow-xl p-6 text-center space-y-4">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#a64d32]/10 text-[#a64d32] flex items-center justify-center border border-[#a64d32]/25">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h1 className="font-serif text-xl font-bold text-[#2a2a1e]">
              Wystąpił nieoczekiwany błąd
            </h1>
            <p className="text-sm text-[#5a5a40] leading-relaxed">
              Przepraszamy, część aplikacji napotkała problem techniczny. Odśwież stronę, aby przywrócić działanie atlasu.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#5a5a40] hover:bg-[#4a4a35] text-white text-sm font-bold rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              <RotateCw className="w-4 h-4" />
              <span>Odśwież</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
