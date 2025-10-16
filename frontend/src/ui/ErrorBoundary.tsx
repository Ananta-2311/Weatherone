import React from 'react';

type Props = { children: React.ReactNode };
type State = { hasError: boolean; message?: string };

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: unknown): State {
    return { hasError: true, message: error instanceof Error ? error.message : String(error) };
  }

  componentDidCatch(error: unknown) {
    // eslint-disable-next-line no-console
    console.error('Render error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 16, color: 'crimson', fontFamily: 'Inter, system-ui, Arial' }}>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>Something went wrong.</div>
          <div>{this.state.message}</div>
        </div>
      );
    }
    return this.props.children as any;
  }
}

