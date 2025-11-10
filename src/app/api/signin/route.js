import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(req){
    try{
        await connectDB()
        const {name , email, password} = await req.json();

        const exist = await User.findOne({email})
        if(exist){
            return NextResponse.json({error: "Email already exists"},{status: 500})
        }
        const hashpassword = await  bcrypt.hash(password,10)
        await User.create({
            name,
            email,
            password: hashpassword
        })
        return NextResponse.json({ success: true })
    } catch (err){
     console.log("Signup Error:", err);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
    }
}