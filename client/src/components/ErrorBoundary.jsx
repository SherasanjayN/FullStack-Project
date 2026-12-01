import { Component } from 'react'

class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="dashboard-main" role="alert">
          <h1>Something went wrong!</h1>
          <button type="button" onClick={() => this.setState({ hasError: false })}>
            Try Again
          </button>
        </main>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
