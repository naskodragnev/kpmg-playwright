import { describe, test, expect } from 'vitest';
import { slaHours, isOverdue } from './sla.ts';
import type { ServiceRequest } from './types.ts';
import { toRequest } from './validation.ts';

describe('slaHours', () => {
  test('returns 4 hours for priority 1', () => {
    expect(slaHours(1)).toBe(4);
  });

  test('marks an open P1 request as overdue after 5 hours', () => {
  // Arrange
    const request: ServiceRequest = {
      id: 1, title: 'Street light', category: 'Lighting', priority: 1, status: 'Submitted', hoursOpen: 5,
  };

  // Act
    const result = isOverdue(request);

  // Assert
    expect(result).toBe(true);
});

  test.each([
    { id: 101, title: "Broken street light on Vitosha Blvd", category: "Lighting", priority: 2, status: "Submitted", hoursOpen: 30 },
    { id: 102, title: "Pothole in front of the school", category: "Roads", priority: 1, status: "In Review", hoursOpen: 9 },
    { id: 103, title: "Overflowing bins near the market", category: "Waste", priority: 3, status: "Submitted", hoursOpen: 12 },
    { id: 104, title: "Graffiti on the library wall", category: "Parks", priority: 5, status: "Resolved", hoursOpen: 140 }
  ])('Request Parsing for valid requests by priority: $priority', (request: unknown) => {
    expect(() => { toRequest(request); }).not.toThrow(Error);
    expect(toRequest(request).priority).toBeDefined();
  });

  test('toRequest throws an error when title is less than 5 characters', () => {
  // Arrange
    const request: unknown = {
      id: 1, title: 'Str', category: 'Lighting', priority: 1, status: 'Submitted', hoursOpen: 5,
  };

  // Act, Assert
    expect (() => { toRequest(request); }).toThrow("At least 5 characters");
  });

});
