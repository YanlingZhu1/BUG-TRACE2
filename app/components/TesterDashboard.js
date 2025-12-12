// /app/_components/TesterDashboard.js
"use client";
import {useState} from "react";
import BugDetailModal from "./BugDetailModal";
import CreateBugModal from "./CreateBugModal";

export default function TesterDashboard({bugs, user}) {
    const [selectedBug, setSelectedBug] = useState(null);
    const [showCreateModal, setShowCreateModal] = useState(false);

    const categorizedBugs = {
        open: bugs.filter((b) => b.status === "open"),
        resolved: bugs.filter((b) => b.status === "resolved"),
        closed: bugs.filter((b) => b.status === "closed"),
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">My Reported Bugs</h2>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    + Create New Bug
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <BugColumn
                    title="Open"
                    bugs={categorizedBugs.open}
                    color="border-red-500"
                    onBugClick={setSelectedBug}
                />
                <BugColumn
                    title="Resolved"
                    bugs={categorizedBugs.resolved}
                    color="border-yellow-500"
                    onBugClick={setSelectedBug}
                />
                <BugColumn
                    title="Closed"
                    bugs={categorizedBugs.closed}
                    color="border-green-500"
                    onBugClick={setSelectedBug}
                />
            </div>

            {selectedBug && (
                <BugDetailModal
                    bug={selectedBug}
                    userRole="tester"
                    currentUser={user}
                    onClose={() => setSelectedBug(null)}
                    onUpdate={() => {
                        setSelectedBug(null);
                        window.location.reload();
                    }}
                />
            )}

            {showCreateModal && (
                <CreateBugModal
                    currentUser={user}
                    onClose={() => setShowCreateModal(false)}
                    onSuccess={() => {
                        setShowCreateModal(false);
                        window.location.reload();
                    }}
                />
            )}
        </div>
    );
}

function BugColumn({title, bugs, color, onBugClick}) {
    return (
        <div className={`border-t-4 ${color} bg-white rounded-lg shadow p-4`}>
            <h3 className="text-lg font-semibold mb-4">
                {title} ({bugs.length})
            </h3>
            <div className="space-y-3 max-h-150 overflow-y-auto">
                {bugs.map((bug) => (
                    <BugCard key={bug.id} bug={bug} onClick={() => onBugClick(bug)}/>
                ))}
                {bugs.length === 0 && (
                    <p className="text-gray-400 text-sm text-center py-8">
                        No bugs in this category
                    </p>
                )}
            </div>
        </div>
    );
}

function BugCard({bug, onClick}) {
    return (
        <div
            onClick={onClick}
            className="border border-gray-200 rounded p-3 hover:shadow-md cursor-pointer transition"
        >
            <h4 className="font-medium text-gray-900 mb-1">{bug.title}</h4>
            <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                {bug.description}
            </p>
            <div className="flex justify-between items-center text-xs text-gray-500">
                <span>Assigned to: {bug.assigneeEmail}</span>
                <span>{bug.comments?.length || 0} comments</span>
            </div>
        </div>
    );
}