import dbConnect from "@/lib/dbConnect";
import UserModel from "@/app/models/user";

import {Message} from "@/app/models/user";

export async function POST(request: Request) {
    await dbConnect()
    const {username, content} = await request.json()
    try {
        const user = await UserModel.findOne({ username })
        if (!user) {
            return Response.json({
                success: false,
                message: "User not found"
            }, { status: 404 })
        }
 // is user accepting messages
        if (!user.isAcceptingMessage) {
            return Response.json({
                success: false,
                message: "User is not accepting messages"
            }, { status: 403 })
        }
        // add message to user messages
        const newMessage = ({ content, createdAt: new Date()})
        user.messages.push(newMessage as Message)
        await user.save()

        return Response.json({
            success: true,
            message: "Message sent successfully"
        }, { status: 401 })
    } catch (error) {
        console.log("Error adding Messages", error)
        return Response.json({
            success: false,
            message: "Internal Server Error"
        }, { status: 500 })
    }
}
