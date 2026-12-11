import { IComments } from "./comment.model";

export interface IUser {
    firstName: string;
    lastName: string;
    dob: Date;
    isWorking: boolean;
    company: string;
    avatar: string;
    income: number;
    votes: number;
    comments: IComments[];
}