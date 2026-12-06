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

type RequestStatus = RequestSubmitted | RequestInReview | RequestWaitingForInfo | RequestResolved | RequestRejected;


function checkRequest(check: RequestStatus) {
    if (check.status === 'Submitted') {
        return 'Submitted';
    } else if (check.status === 'InReview'){
        return `Status In Review. Assignee: ${check.assignee}`;
    } else if (check.status === 'WaitingForInfo'){
        return `Status Waiting for Info. Question: ${check.question}`;
    } else if (check.status === 'Resolved'){
        return `Status Resolved. Resolution: ${check.resolution}`;
    } else if (check.status === 'Rejected'){
        return `Status Rejected. Reason: ${check.reason}`;
    } else
        return 'Invalid Status';
}

const requestOne: RequestStatus = {
    status: 'Submitted'
}
const requestTwo: RequestStatus = {
    status: 'InReview',
    assignee: 'User1'
}


console.log(checkRequest(requestOne));
console.log(checkRequest(requestTwo));
