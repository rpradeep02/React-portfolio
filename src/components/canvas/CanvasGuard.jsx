import { Component, Suspense } from "react";
import PropTypes from "prop-types";

import { CanvasFailureContext } from "./contextLoss";

// Error boundary around one lazy-loaded canvas. The fallback shows if the code
// or model fails to load, WebGL is unavailable, or the 3D context is lost.
class CanvasGuard extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidUpdate(_, before) {
    if (this.state.failed && !before.failed) this.props.onFail?.();
  }

  fail = () => this.setState({ failed: true });

  render() {
    const { children, fallback } = this.props;
    if (this.state.failed) return fallback;

    return (
      <CanvasFailureContext.Provider value={this.fail}>
        <Suspense fallback={null}>{children}</Suspense>
      </CanvasFailureContext.Provider>
    );
  }
}

CanvasGuard.propTypes = {
  children: PropTypes.node.isRequired,
  fallback: PropTypes.node,
  onFail: PropTypes.func,
};

export default CanvasGuard;
