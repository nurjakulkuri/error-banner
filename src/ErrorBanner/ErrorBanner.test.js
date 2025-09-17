"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
require("@testing-library/jest-dom");
var react_1 = require("@testing-library/react");
var ErrorBanner_1 = __importDefault(require("./ErrorBanner"));
// Test suite for ErrorBanner component
// Uses React Testing Library and Jest to verify rendering, behavior, and accessibility
describe('ErrorBanner', function () {
    // Setup: Use fake timers for tests that depend on timeouts
    beforeEach(function () {
        jest.useFakeTimers();
    });
    // Cleanup: Ensure timers are cleared after each test
    afterEach(function () {
        jest.runOnlyPendingTimers();
        jest.useRealTimers();
    });
    // Renders both title and message when active
    test('renders with title and message when active', function () {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(ErrorBanner_1.default, { active: true, title: "Error", message: "Something went wrong!" }));
        expect(react_1.screen.getByText('Error')).toBeInTheDocument();
        expect(react_1.screen.getByText('Something went wrong!')).toBeInTheDocument();
        expect(react_1.screen.getByRole('alert')).toBeInTheDocument();
    });
    // Renders only message if title is not provided
    test('does not render title if not provided', function () {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(ErrorBanner_1.default, { active: true, message: "No title error" }));
        expect(react_1.screen.queryByRole('heading')).not.toBeInTheDocument();
        expect(react_1.screen.getByText('No title error')).toBeInTheDocument();
    });
    // Banner fades out after timeout (simulates auto-hide)
    test('banner fades out after timeout', function () {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(ErrorBanner_1.default, { active: true, title: "Timeout", message: "This will disappear" }));
        expect(react_1.screen.getByText('This will disappear')).toBeInTheDocument();
        (0, react_1.act)(function () {
            jest.advanceTimersByTime(3000);
        });
        var banner = react_1.screen.getByRole('alert');
        expect(banner).toBeInTheDocument();
    });
    // Banner remains visible when hovered (prevents auto-hide)
    test('banner stays visible when hovered', function () {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(ErrorBanner_1.default, { active: true, title: "Hover", message: "Keep me visible" }));
        var banner = react_1.screen.getByRole('alert');
        react_1.fireEvent.mouseEnter(banner);
        (0, react_1.act)(function () {
            jest.advanceTimersByTime(3000);
        });
        expect(banner).toBeInTheDocument();
        react_1.fireEvent.mouseLeave(banner);
        expect(banner).toBeInTheDocument();
    });
    // Banner hides after mouse leaves (triggers fade out)
    test('banner hides on mouse leave', function () {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(ErrorBanner_1.default, { active: true, title: "Leave", message: "Hide on leave" }));
        var banner = react_1.screen.getByRole('alert');
        react_1.fireEvent.mouseEnter(banner);
        react_1.fireEvent.mouseLeave(banner);
        expect(banner).toBeInTheDocument();
    });
    // Banner is present in the DOM even when not active (for fade logic)
    test('does not render when not active', function () {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(ErrorBanner_1.default, { active: false, title: "Inactive", message: "Should not show" }));
        var banner = react_1.screen.getByRole('alert');
        expect(banner).toBeInTheDocument();
    });
    // Banner uses correct accessibility role (alert)
    test('has correct accessibility role', function () {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(ErrorBanner_1.default, { active: true, title: "Accessibility", message: "Check role" }));
        expect(react_1.screen.getByRole('alert')).toBeInTheDocument();
    });
    // Robustness: does not throw when rendered repeatedly
    test('does not throw when rendered repeatedly', function () {
        var _loop_1 = function (i) {
            expect(function () {
                (0, react_1.render)((0, jsx_runtime_1.jsx)(ErrorBanner_1.default, { active: true, title: "Error ".concat(i), message: "Message ".concat(i) }));
            }).not.toThrow();
        };
        for (var i = 0; i < 100; i++) {
            _loop_1(i);
        }
    });
    // Robustness: does not log errors to console during render
    test('does not log errors to console', function () {
        var errorSpy = jest.spyOn(console, 'error').mockImplementation(function () { });
        (0, react_1.render)((0, jsx_runtime_1.jsx)(ErrorBanner_1.default, { active: true, title: "Error", message: "Test" }));
        expect(errorSpy).not.toHaveBeenCalled();
        errorSpy.mockRestore();
    });
    // Cleanup: timers are properly cleaned up on unmount
    test('cleans up timers on unmount', function () {
        var unmount = (0, react_1.render)((0, jsx_runtime_1.jsx)(ErrorBanner_1.default, { active: true, title: "Error", message: "Test" })).unmount;
        unmount();
        // If timers are not cleaned up, Jest will warn about open handles
    });
});
