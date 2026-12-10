import { describe, test, expect } from 'vitest';
import { RequestStatus, statusTransition } from './request-status.ts';

describe('status switch tests', () => {
    test('check status Submitted returns correct message', () => {
        const request: RequestStatus = {
        status: 'Submitted',
  };
        const result = statusTransition(request);

        expect(result).toBe('Next status is: InReview');
});
    test('check status InReview returns correct message', () => {
        const request: RequestStatus = {
        status: 'InReview',
        assignee: 'User1'
  };
        const result = statusTransition(request);

        expect(result).toBe('Next status is: WaitingForInfo');
});
    test('check status WaitingForInfo returns correct message', () => {
        const request: RequestStatus = {
        status: 'WaitingForInfo',
        question: 'Question 1'
  };
        const result = statusTransition(request);

        expect(result).toBe('Next status is: Resolved');
});
    test('check status Resolved returns correct message', () => {
        const request: RequestStatus = {
        status: 'Resolved',
        resolution: 'Some resolution'
  };
        const result = statusTransition(request);

        expect(result).toBe('Status Resolved. Resolution: Some resolution');
});
    test('check status Rejected returns correct message', () => {
        const request: RequestStatus = {
        status: 'Rejected',
        reason: 'Some reason'
  };
        const result = statusTransition(request);

        expect(result).toBe('Status Rejected. Reason: Some reason');
});

});

describe('four failed tests for status switch', () => {
    test('check status Submitted returns correct message', () => {
        const request: RequestStatus = {
        status: 'Submitted',
  };
        const result = statusTransition(request);

        expect(result).toBe('Next status is InReview');
});
    test('check status InReview returns correct message', () => {
        const request: RequestStatus = {
        status: 'InReview',
        assignee: 'User1'
  };
        const result = statusTransition(request);

        expect(result).not.toBe('Next status is: WaitingForInfo');
});
    test('check status WaitingForInfo returns correct message', () => {
        const request: RequestStatus = {
        status: 'WaitingForInfo',
        question: 'Question 1'
  };
        const result = statusTransition(request);

        expect(result).toBe(`'Next status is: Resolved'`);
});
    test('check status Resolved returns correct message', () => {
        const request: RequestStatus = {
        status: 'Resolved',
        resolution: 'Some resolution'
  };
        const result = statusTransition(request);

        expect(result).not.toBe('Status Resolved. Resolution: Some resolution');
});
});