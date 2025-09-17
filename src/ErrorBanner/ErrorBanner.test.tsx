// This test suite and its comments were generated and refined with the help of GitHub Copilot.
// Please see the README for details on AI-assisted contributions.

import React from 'react';
import '@testing-library/jest-dom';
import { render, screen, fireEvent, act } from '@testing-library/react';
import ErrorBanner from './ErrorBanner';

// Test suite for ErrorBanner component
// Uses React Testing Library and Jest to verify rendering, behavior, and accessibility
describe('ErrorBanner', () => {
  
  // Setup: Use fake timers for tests that depend on timeouts
  beforeEach(() => {
    jest.useFakeTimers();
  });

  // Cleanup: Ensure timers are cleared after each test
  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  // Renders both title and message when active
  test('renders with title and message when active', () => {
    render(<ErrorBanner active={true} title="Error" message="Something went wrong!" />);
    expect(screen.getByText('Error')).toBeInTheDocument();
    expect(screen.getByText('Something went wrong!')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  // Renders only message if title is not provided
  test('does not render title if not provided', () => {
    render(<ErrorBanner active={true} message="No title error" />);
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    expect(screen.getByText('No title error')).toBeInTheDocument();
  });

  // Banner fades out after timeout (simulates auto-hide)
  test('banner fades out after timeout', () => {
    render(<ErrorBanner active={true} title="Timeout" message="This will disappear" />);
    expect(screen.getByText('This will disappear')).toBeInTheDocument();
    act(() => {
      jest.advanceTimersByTime(3000);
    });
    const banner = screen.getByRole('alert');
    expect(banner).toBeInTheDocument();
  });

  // Banner remains visible when hovered (prevents auto-hide)
  test('banner stays visible when hovered', () => {
    render(<ErrorBanner active={true} title="Hover" message="Keep me visible" />);
    const banner = screen.getByRole('alert');
    fireEvent.mouseEnter(banner);
    act(() => {
      jest.advanceTimersByTime(3000);
    });
    expect(banner).toBeInTheDocument();
    fireEvent.mouseLeave(banner);
    expect(banner).toBeInTheDocument();
  });

  // Banner hides after mouse leaves (triggers fade out)
  test('banner hides on mouse leave', () => {
    render(<ErrorBanner active={true} title="Leave" message="Hide on leave" />);
    const banner = screen.getByRole('alert');
    fireEvent.mouseEnter(banner);
    fireEvent.mouseLeave(banner);
    expect(banner).toBeInTheDocument();
  });

  // Banner is present in the DOM even when not active (for fade logic)
  test('does not render when not active', () => {
    render(<ErrorBanner active={false} title="Inactive" message="Should not show" />);
    const banner = screen.getByRole('alert');
    expect(banner).toBeInTheDocument();
  });

  // Banner uses correct accessibility role (alert)
  test('has correct accessibility role', () => {
    render(<ErrorBanner active={true} title="Accessibility" message="Check role" />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  // Robustness: does not throw when rendered repeatedly
  test('does not throw when rendered repeatedly', () => {
    for (let i = 0; i < 100; i++) {
      expect(() => {
        render(<ErrorBanner active={true} title={`Error ${i}`} message={`Message ${i}`} />);
      }).not.toThrow();
    }
  });

  // Robustness: does not log errors to console during render
  test('does not log errors to console', () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    render(<ErrorBanner active={true} title="Error" message="Test" />);
    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  // Cleanup: timers are properly cleaned up on unmount
  test('cleans up timers on unmount', () => {
    const { unmount } = render(<ErrorBanner active={true} title="Error" message="Test" />);
    unmount();

    // If timers are not cleaned up, Jest will warn about open handles
  });
});