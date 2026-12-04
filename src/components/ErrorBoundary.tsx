import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected application rendering error.',
    };
  }

  override componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Application ErrorBoundary caught an error:', error, info);
  }

  private handleResetDraftAndReload = () => {
    try {
      localStorage.removeItem('ms_halol_site_data_v1');
      localStorage.removeItem('ms_halol_visitor_theme');
      localStorage.removeItem('ms_halol_lang');
    } catch {
      // Ignore storage access errors
    }
    window.location.hash = '#/';
    window.location.reload();
  };

  override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-stone-50 dark:bg-slate-950 text-stone-900 dark:text-slate-100">
          <div className="max-w-lg w-full p-6 sm:p-8 border border-stone-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 space-y-4">
            <h1 className="text-xl font-bold">
              PM SHRI Model School Halol — Display Recovery
            </h1>
            <p className="text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
              The page encountered a runtime error while rendering instead of showing a blank screen.
              You can reload the page or clear local browser drafts to restore published content.
            </p>
            <p className="p-3 text-xs font-mono bg-stone-100 dark:bg-slate-800 rounded border border-stone-200 dark:border-slate-700 break-words">
              {this.state.errorMessage}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2 text-sm font-semibold bg-blue-800 text-white rounded-md hover:bg-blue-900"
              >
                Reload Page
              </button>
              <button
                type="button"
                onClick={this.handleResetDraftAndReload}
                className="px-4 py-2 text-sm font-medium border border-stone-300 dark:border-slate-700 rounded-md hover:bg-stone-100 dark:hover:bg-slate-800"
              >
                Reset Local Draft & Reload
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
