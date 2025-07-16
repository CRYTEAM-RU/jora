import { User } from './user.entity';
export declare class Message {
    id: number;
    sender: User;
    recipient: User;
    subject?: string;
    text: string;
    sentAt: Date;
    read: boolean;
}
