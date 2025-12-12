// app/admin/create-user/route.js

import {adminDb, adminAuth} from "@/lib/firebaseAdmin";

export async function POST(req) {
    const {email, role} = await req.json();

    if (!["developer", "tester"].includes(role)) {
        return new Response(
            JSON.stringify({error: "Invalid role"}),
            {status: 400}
        );
    }

    try {

        const userRecord = await adminAuth.createUser({
            email,
            password: "123qwe"
        });

        const uid = userRecord.uid;

        await adminDb.collection("users").doc(uid).set({
            uid,
            email,
            role,
            createdAt: new Date(),
        });

        return new Response(JSON.stringify({success: true, uid}), {status: 200});
    } catch (error) {
        console.error(error);
        return new Response(JSON.stringify({error: error.message}), {status: 500});
    }
}