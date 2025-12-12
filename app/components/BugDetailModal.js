// /app/components/BugDetailModal.js
"use client";
import {useState} from "react";
import {doc, updateDoc, arrayUnion} from "firebase/firestore";
import {db} from "../_utils/firebaseConfig";

export default function BugDetailModal({bug, userRole, currentUser, onClose, onUpdate}) {
    const [newComment, setNewComment] = useState("");
    const [status, setStatus] = useState(bug.status);
    const [loading, setLoading] = useState(false);

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        setLoading(true);
        try {
            const bugRef = doc(db, "bugs", bug.id);
            await updateDoc(bugRef, {
                comments: arrayUnion({
                    email: currentUser.email,
                    message: newComment,
                    timestamp: new Date().toISOString(),
                }),
            });
            setNewComment("");
            onUpdate();
        } catch (error) {
            console.error("Error adding comment:", error);
            alert("Failed to add comment");
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (newStatus) => {
        setLoading(true);
        try {
            const bugRef = doc(db, "bugs", bug.id);
            await updateDoc(bugRef, {
                status: newStatus,
            });
            setStatus(newStatus);
            onUpdate();
        } catch (error) {
            console.error("Error updating status:", error);
            alert("Failed to update status");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
                    <h2 className="text-2xl font-bold">Bug Details</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 text-2xl"
                    >
                        ×
                    </button>
                </div>

                <div className="p-6">
                    <div className="mb-6">
                        <h3 className="text-xl font-semibold mb-2">{bug.title}</h3>
                        <p className="text-gray-700 mb-4">{bug.description}</p>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <span className="font-medium">Reporter:</span>{" "}
                                {bug.reporterEmail}
                            </div>
                            <div>
                                <span className="font-medium">Assignee:</span>{" "}
                                {bug.assigneeEmail}
                            </div>
                            <div>
                                <span className="font-medium">Created:</span>{" "}
                                {new Date(bug.createdAt).toLocaleString()}
                            </div>
                            <div>
                                <span className="font-medium">Status:</span>
                                <StatusBadge status={status}/>
                            </div>
                        </div>
                    </div>

                    {(userRole === "developer" || userRole === "tester") && (
                        <div className="mb-6">
                            <label className="block text-sm font-medium mb-2">
                                Update Status
                            </label>
                            <div className="flex gap-2">
                                {["open", "resolved", "closed"].map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => handleStatusChange(s)}
                                        disabled={loading || status === s}
                                        className={`px-4 py-2 rounded ${
                                            status === s
                                                ? "bg-blue-600 text-white"
                                                : "bg-gray-200 hover:bg-gray-300"
                                        } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
                                    >
                                        {s.charAt(0).toUpperCase() + s.slice(1)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="border-t pt-6">
                        <h4 className="font-semibold mb-4">
                            Comments ({bug.comments?.length || 0})
                        </h4>

                        <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                            {bug.comments && bug.comments.length > 0 ? (
                                bug.comments.map((comment, index) => (
                                    <div
                                        key={index}
                                        className="bg-gray-50 rounded p-3"
                                    >
                                        <div className="flex justify-between items-start mb-1">
                                            <span className="font-medium text-sm">
                                                {comment.email}
                                            </span>
                                            <span className="text-xs text-gray-500">
                                                {new Date(
                                                    comment.timestamp
                                                ).toLocaleString()}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-700">
                                            {comment.message}
                                        </p>
                                    </div>
                                ))
                            ) : (
                                <p className="text-gray-400 text-sm text-center py-4">
                                    No comments yet
                                </p>
                            )}
                        </div>

                        <form onSubmit={handleAddComment}>
                            <textarea
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="Add a comment..."
                                className="w-full border border-gray-300 rounded p-3 mb-2 resize-none"
                                rows="3"
                            />
                            <button
                                type="submit"
                                disabled={loading || !newComment.trim()}
                                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? "Adding..." : "Add Comment"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatusBadge({status}) {
    const colors = {
        open: "bg-red-100 text-red-800",
        resolved: "bg-yellow-100 text-yellow-800",
        closed: "bg-green-100 text-green-800",
    };

    return (
        <span
            className={`ml-2 px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${colors[status]}`}
        >
            {status}
        </span>
    );
}