import {getServerSession} from "next-auth";
import {authOptions} from "../auth/[...nextauth]/options";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/app/models/user";
import {User} from "next-auth";


export async function POST(request: Request) {
 await dbConnect()


 const session = await getServerSession(authOptions)
 const user: User | undefined = session?.user as User

 if(!user){
    return Response.json({ 
        success: false, 
        message: "Unauthorized"
    }, { status: 401 })
 } 
 const userId = user._id;
  const {acceptMessages} = await request.json()

  try{
    const updatedUser = await UserModel.findByIdAndUpdate(userId, 
        {isAcceptingMessages: acceptMessages},
        {new:true}
    )
    if(!updatedUser){
        return Response.json({ 
            success: false, 
            message: "failed to update user status to accept messages"
        }, 
        { status: 401 }
    )
    }
    return Response.json({
        success: true,
        message: "Message acceptance status updated successfully",
        updatedUser
    },
    { status: 200 }
    )
   }catch (error){
    console.error("Error updating user to accept messages:", error);
    return Response.json(
    { 
        success: false, 
        message: "Error updating user to accept messages"
    },
     { status: 500 }
)
}
}

export async function GET(request: Request) {
    await dbConnect()
  
    const session = await getServerSession(authOptions)
    const user: User | undefined = session?.user as User
  
    if(!user){
       return Response.json({ 
           success: false, 
           message: "Unauthorized"
       }, { status: 401 })
   } 
   const userId = user._id;

    try{
      const foundUser = await UserModel.findById(userId)
        if(!foundUser){
            return Response.json({ 
                success: false, 
                message: "failed to find user"
            }, 
            { status: 401 }
        )
        }
 return Response.json(
    {
        success: true,
        message: "User found successfully",
        isAcceptingMessages: foundUser.isAcceptingMessage
    },
    { status: 200 }
    )
     }catch (error){
         console.error("Error finding user:", error);
         return Response.json(
             {
                 success: false,
                 message: "Error in getting message acceptance status"
             },
             { status: 500 }
         )
     }
    }