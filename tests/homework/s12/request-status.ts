// Model the request lifecycle as types: a discriminated union of states - ok
// (Submitted, InReview with assignee, WaitingForInfo with question, Resolved with resolution, Rejected with reason)
// Write transition(state, action) that returns the next state or throws for an invalid transition
// Cover it with unit tests: every valid transition and at least 4 invalid ones


type RequestSubmitted = {
    status: 'Submitted';
}
type RequestInReview = {
    status: 'InReview';
    assignee: string;
}
type RequestWaitingForInfo = {
    status: 'WaitingForInfo';
    question: string;
}
type RequestResolved = {
    status: 'Resolved';
    resolution: string;
}
type RequestRejected = {
    status: 'Rejected';
    reason: string;
}

export type RequestStatus = RequestSubmitted | RequestInReview | RequestWaitingForInfo | RequestResolved | RequestRejected;
let nextStatus: string;

// Function to get next status based on the current status.
export function statusTransition(check: RequestStatus) {
    if (check.status === 'Submitted') {
        console.log(`Current state is: ${check.status}`);
        nextStatus = 'InReview';
        return (`Next status is: ${nextStatus}`);
    } else if (check.status === 'InReview'){
        console.log(`Current state is: ${check.status}. Assignee: ${check.assignee}`);
        nextStatus = 'WaitingForInfo';
        return `Next status is: ${nextStatus}`;
    } else if (check.status === 'WaitingForInfo'){
        console.log(`Current state is: ${check.status}. Question: ${check.question}`);
        nextStatus = 'Resolved';
        return `Next status is: ${nextStatus}`;
    } else if (check.status === 'Resolved'){
        return `Status Resolved. Resolution: ${check.resolution}`;
    } else if (check.status === 'Rejected'){
        return `Status Rejected. Reason: ${check.reason}`;
    } else
        return 'Invalid Status';
}


// We imagine this is the current status of the request.
const currentRequestState: RequestStatus = {
    status: 'InReview',
    assignee: 'User1'
}

// Uses the function to get current state and next state.
const nextState = statusTransition(currentRequestState);
console.log(nextState);

