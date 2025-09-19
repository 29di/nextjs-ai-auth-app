import { Message } from "@/app/models/user";



export interface ApiResponse{
    success: boolean;
    message: string;
    isAcceptingMessages?: boolean
    messages?: Array<Message>;
}

