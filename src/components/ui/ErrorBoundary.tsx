import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  failed: boolean
}

/**
 * Last line of defence: if any part of the page throws while rendering,
 * show a way back instead of a blank screen.
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false }

  static getDerivedStateFromError(): State {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Page failed to render', error, info.componentStack)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-bg px-6 text-center text-ink">
        <img src="/logo-light.webp" width={389} height={69} alt="Antony Peter" className="h-9 w-auto" />
        <p className="max-w-sm text-base text-muted">This page didn’t load properly. Reloading usually fixes it.</p>
        <button type="button" className="btn btn-primary btn-md" onClick={() => window.location.reload()}>
          Reload
        </button>
      </div>
    )
  }
}
