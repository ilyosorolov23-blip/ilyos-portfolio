import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Portfolio render error:', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{
          minHeight: '100vh',
          background: '#020617',
          color: '#f87171',
          fontFamily: 'monospace',
          padding: '2rem',
          whiteSpace: 'pre-wrap',
        }}>
          <h1 style={{ color: '#f1f5f9', fontSize: '1.25rem', marginBottom: '1rem' }}>
            Something crashed while rendering the page
          </h1>
          <p style={{ marginBottom: '0.5rem' }}>{String(this.state.error.message || this.state.error)}</p>
          <p style={{ color: '#64748b', fontSize: '0.85rem' }}>
            Full stack trace is in the browser console (Cmd+Option+J).
          </p>
        </div>
      )
    }
    return this.props.children
  }
}
