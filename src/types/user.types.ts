import type { TRole } from '.';

export interface IWallet {
	_id?: string;
	balance: number;
	isFrozen: boolean;
	createdAt?: Date;
	updatedAt?: Date;
}
export interface IUserBase {
	_id?: string;
	name: string;
	email?: string;
	phone: string;
	password: string;
	status: Status;
	role: TRole;
	wallet?: string | IWallet;
	commissionWallet?: string | IWallet;
	createdAt?: Date;
	updatedAt?: Date;
}

export interface IUserAgent extends IUserBase {
	isApproved: boolean;
}

export interface IUserUpdate extends Partial<Pick<IUserBase, 'name' | 'email' | 'phone'>> {
	userType: TRole; // optional instead of userType, to match IUserBase
	oldPassword?: string;
	newPassword?: string;
}

export interface IUserRegister {
	name: string;
	phone: string;
	email?: string;
	password: string;
	confirmPassword?: string;
	userType: string;
}

export interface ILogin extends Pick<IUserRegister, 'phone' | 'password'> {
	role: TRole;
}

export type Status = 'ACTIVE' | 'BLOCKED' | 'SUSPENDED';
