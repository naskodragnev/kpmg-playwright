import { describe, test, expect } from 'vitest';
import { ServiceRequest } from '../s10/types.ts';
import { toRequest } from '../s10/validation.ts';
import { validateCategory } from '../s07/request-utils.ts';

describe('Homework assignment for 20 tests. 10 passed and 10 failed', () => {
    test('Check that toRequest throws an error when ID is a negative number', () => {
    // Arrange
        const request: ServiceRequest = {
        id: -101, title: "Broken street light on Vitosha Blvd", category: "Lighting", priority: 2, status: "Submitted", hoursOpen: 7,
    };
  
    // Act, Assert
        expect(() => { toRequest(request); }).not.toThrow(`${request.id} - Must be a positive number`);
    });

    test('Check that toRequest throws an error when ID is equal to zero', () => {
    // Arrange
        const request: ServiceRequest = {
        id: 0, title: "Broken street light on Vitosha Blvd", category: "Lighting", priority: 2, status: "Submitted", hoursOpen: 7,
    };
  
    // Act, Assert
        expect(() => { toRequest(request); }).toThrow(`${request.id} - Must be a positive number`);
    });

    test("Check that toRequest validation passes if title is a string", () => {
    // Arrange
        const request: ServiceRequest = {
        id: 101, title: "Broken street light on Vitosha Blvd", category: "Lighting", priority: 2, status: "Submitted", hoursOpen: 7,
    };
  
    // Act, Assert
        expect(() => { toRequest(request); }).not.toThrow(`${request.title} - Must be a string`);
  
      });

    test("toRequest fails if title is shorter than 5 characters", () => {
    // Arrange
        const request: ServiceRequest = {
        id: 101, title: "TTL", category: "Lighting", priority: 2, status: "Submitted", hoursOpen: 7,
    };
  
    // Act, Assert
        expect(() => { toRequest(request); }).not.toThrow('At least 5 characters');
  
      });

    test('validateCategory throws an error for an invalid category', () => {
        // Arrange
        const request: ServiceRequest = {
            id: 55, title: 'Broken street light', category: 'Lightingggg', priority: 1, status: 'Submitted', hoursOpen: 5,
        };
        // Act
        const result = validateCategory(request.category);
        // Assert
        expect(result).toBe("Invalid category");
      });
        // Arrange
    test.each([
            { id: 101, title: "Broken street light on Vitosha Blvd", category: "Lighting", priority: 2, status: "Submitted", hoursOpen: 30},
            { id: 102, title: "Pothole in front of the school", category: "Roads", priority: 101, status: "In Review", hoursOpen: 9},
            { id: 103, title: "Overflowing bins near the market", category: "Waste", priority: 3, status: "Submitted", hoursOpen: 12},
            { id: 104, title: "Graffiti on the library wall", category: "Parks", priority: 0, status: "Resolved", hoursOpen: 140}
      ])('Expect to throw an error for priority thats not in range between 1 and 5', (request: unknown) => {
        // Act, Assert
        expect(() => { toRequest(request); }).not.toThrow('Priority must be 1-5');
  });
        // Arrange
    test.each([
            { id: 101, title: "Broken street light on Vitosha Blvd", category: "Lighting", priority: 2, status: "Submitted", hoursOpen: 30},
            { id: 102, title: "Pothole in front of the school", category: "Roads", priority: 2, status: "In Review", hoursOpen: 0},
            { id: 103, title: "Overflowing bins near the market", category: "Waste", priority: 3, status: "Submitted", hoursOpen: -12},
            { id: 104, title: "Graffiti on the library wall", category: "Parks", priority: 1, status: "Resolved", hoursOpen: 140}
      ])('Expect to throw an error when hoursOpen is 0 or less than 0', (request: unknown) => {
        // Act, Assert
        expect(() => { toRequest(request); }).not.toThrow('Hours open must be a positive number');
  });
        // Arrange
    test.each([
            { id: 101, title: "Broken street light on Vitosha Blvd", category: "Lighting", priority: 2, status: "Submitted", hoursOpen: 30},
            { id: 102, title: "Pothole in front of the school", category: "Roads", priority: 2, status: "In Review", hoursOpen: 7},
            { id: 103, title: "Overflowing bins near the market", category: "Waste", priority: 3, status: "Submitted", hoursOpen: 12},
            { id: 104, title: "Graffiti on the library wall", category: "Parks", priority: 1, status: "Accepted", hoursOpen: 140}
      ])('Expect to throw an error when status is incorrect', (request: unknown) => {
        // Act, Assert
        expect(() => { toRequest(request); }).not.toThrow('Incorrect status');
  });
        // Arrange
    test.each([
            { id: 101, title: "Broken street light on Vitosha Blvd", category: "Lighting", priority: 2, status: "Submitted", hoursOpen: 30},
            { id: 102, title: "Pothole in front of the school", category: "Roads", priority: 4, status: "In Review", hoursOpen: 9},
            { id: 103, title: "Overflowing bins near the market", priority: 3, status: "Submitted", hoursOpen: 12},
            { id: 104, title: "Graffiti on the library wall", category: "Parks", status: "Resolved", hoursOpen: 140}
      ])('Expect to fail test if category or priority are missing', (request: unknown) => {
        // Act, Assert
        expect(toRequest(request).priority).toBeDefined();
        expect(toRequest(request).category).toBeDefined();
  });

});