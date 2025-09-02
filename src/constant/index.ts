export const roles = {
	admin: 'ADMIN',
	agent: 'AGENT',
	personal: 'PERSONAL',
};

export const transactionType = {
	send: 'SEND',
	topUp: 'TOP_UP',
	cashOut: 'CASH_OUT',
	cashIn: 'CASH_IN',
} as const;

export const CTransaction = {
	send: 'SEND',
	topUp: 'TOP_UP',
	cashOut: 'CASH_OUT',
	cashIn: 'CASH_IN',
};

export const status = {
	active: 'ACTIVE',
	blocked: 'BLOCKED',
	suspended: 'SUSPENDED',
};
