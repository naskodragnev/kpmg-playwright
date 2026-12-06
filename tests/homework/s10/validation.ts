import type { ServiceRequest } from './types.ts';

export function toRequest(value: unknown): ServiceRequest {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error('Must be an object');
  }
  const v = value as Record<string, unknown>;
  if (typeof v.id !== 'number' || v.id <= 0) {
    throw new Error(`${v.id} - Must be a positive number`);
  }
  if (typeof v.title !== 'string' || v.title.length < 5) {
    throw new Error('At least 5 characters');
  }
  if (typeof v.category !== 'string' || v.category.length < 5) {
    throw new Error('Incorrect category');
  }
  if (typeof v.priority !== 'number' || v.priority < 1 || v.priority > 5) {
    throw new Error('Priority must be 1-5');
  }
  if (v.status != 'Submitted' && v.status != 'In Review' && v.status !=  'Resolved') {
    throw new Error('Incorrect status');
  }
  if (typeof v.hoursOpen !== 'number' || v.hoursOpen <= 0) {
    throw new Error('Hours open must be a positive number');
  }
  return v as ServiceRequest;
}

export function validateAll(data: unknown[]){
    const validRequests: ServiceRequest[] = [];
    const invalidRequests: unknown[] = [];

    if (!Array.isArray(data)){
      throw new Error('Data must be an array');
    }


    for (let r = 0; r < data.length; r++) {
      try {
        validRequests.push(toRequest(data[r]));
      }  
      catch (error) {
        invalidRequests.push(data[r]);
      }
    }
    return { valid: validRequests, invalid: invalidRequests };
}
