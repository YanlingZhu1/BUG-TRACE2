// app/admin/users/route.js
import {adminDb, adminAuth} from "@/lib/firebaseAdmin";

export async function GET(req) {
    try {
        const snapshot = await adminDb.collection("users").get();
        const users = snapshot.docs.map(doc => ({uid: doc.id, ...doc.data()}));

        return new Response(JSON.stringify(users), {
            status: 200,
            headers: {"Content-Type": "application/json"},
        });
    } catch (err) {
        console.error(err);
        return new Response(JSON.stringify({error: "Failed to fetch users"}), {
            status: 500,
            headers: {"Content-Type": "application/json"},
        });
    }
}

export async function DELETE(req) {
    const {searchParams} = new URL(req.url);
    const uid = searchParams.get("uid");

    if (!uid) {
        return new Response(JSON.stringify({error: "Missing uid parameter"}), {
            status: 400,
            headers: {"Content-Type": "application/json"},
        });
    }

    try {
        // Delete user from Firebase Authentication
        await adminAuth.deleteUser(uid);

        // Delete user document from Firestore
        await adminDb.collection("users").doc(uid).delete();
        return new Response(JSON.stringify({success: true}), {
            status: 200,
            headers: {"Content-Type": "application/json"},
        });
    } catch (err) {
        console.error(err);
        return new Response(JSON.stringify({error: "Failed to delete user"}), {
            status: 500,
            headers: {"Content-Type": "application/json"},
        });
    }
}
