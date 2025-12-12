// /app/components/CreateBugModal.js
"use client";
import {useState, useEffect} from "react";
import {collection, addDoc, query, where, getDocs} from "firebase/firestore";
import {db} from "../_utils/firebaseConfig";

export default function CreateBugModal({currentUser, onClose, onSuccess}) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [assigneeUid, setAssigneeUid] = useState("");
    const [developers, setDevelopers] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchDevelopers = async () => {
            try {
                const usersRef = collection(db, "users");
                const q = query(usersRef, where("role", "==", "developer"));
                const snapshot = await getDocs(q);
                const devs = snapshot.docs.map((doc) => ({
                    uid: doc.id,
                    ...doc.data(),
                }));
                setDevelopers(devs);
            } catch (error) {
                console.error("Error fetching developers:", error);
            }
        };

        fetchDevelopers();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim() || !description.trim() || !assigneeUid) {
            alert("Please fill in all fields");
            return;
        }

        setLoading(true);
        try {
            const selectedDev = developers.find((d) => d.uid === assigneeUid);

            const bugData = {
                title: title.trim(),
                description: description.trim(),
                reporterUid: currentUser.uid,
                reporterEmail: currentUser.email,
                assigneeUid: assigneeUid,
                assigneeEmail: selectedDev.email,
                status: "open",
                comments: [],
                createdAt: new Date().toISOString(),
            };

            await addDoc(collection(db, "bugs"), bugData);
            onSuccess();
        } catch (error) {
            console.error("Error creating bug:", error);
            alert("Failed to create bug");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full">
                <div className="border-b px-6 py-4 flex justify-between items-center">
                    <h2 className="text-2xl font-bold">Create New Bug</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 text-2xl"
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6">
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">
                            Bug Title *
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full border border-gray-300 rounded px-3 py-2"
                            placeholder="Enter bug title"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">
                            Description *
                        </label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full border border-gray-300 rounded px-3 py-2 resize-none"
                            rows="5"
                            placeholder="Describe the bug in detail"
                            required
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium mb-2">
                            Assign to Developer *
                        </label>
                        <select
                            value={assigneeUid}
                            onChange={(e) => setAssigneeUid(e.target.value)}
                            className="w-full border border-gray-300 rounded px-3 py-2"
                            required
                        >
                            <option value="">Select a developer</option>
                            {developers.map((dev) => (
                                <option key={dev.uid} value={dev.uid}>
                                    {dev.email}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "Creating..." : "Create Bug"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}