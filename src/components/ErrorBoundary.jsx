import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(e) {
    return { error: e };
  }

  render() {
    if (this.state.error)
      return (
        <div style={{ padding: 40, textAlign: 'center', fontFamily: 'system-ui', color: '#1C1917' }}>
          <h2 style={{ fontFamily: 'Georgia, serif', marginBottom: 12 }}>Oops!</h2>
          <p style={{ color: '#78716C', marginBottom: 20 }}>{this.state.error.message}</p>
          <button
            onClick={() => this.setState({ error: null })}
            style={{
              padding: '8px 24px',
              background: '#7C3AED',
              color: 'white',
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
        </div>
      );
    return this.props.children;
  }
}
