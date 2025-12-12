// /app/_components/AdminDashboard.js
"use client";

export default function AdminDashboard({bugs}) {
    const stats = {
        total: bugs.length,
        open: bugs.filter((b) => b.status === "open").length,
        resolved: bugs.filter((b) => b.status === "resolved").length,
        closed: bugs.filter((b) => b.status === "closed").length,
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6">Bug Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard title="Total Bugs" value={stats.total} color="bg-blue-500"/>
                <StatCard title="Open" value={stats.open} color="bg-red-500"/>
                <StatCard
                    title="Resolved"
                    value={stats.resolved}
                    color="bg-yellow-500"
                />
                <StatCard title="Closed" value={stats.closed} color="bg-green-500"/>
            </div>

            <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">Recent Bugs</h3>
                <div className="bg-white shadow rounded-lg overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                Title
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                Reporter
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                Assignee
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                Status
                            </th>
                        </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                        {bugs.slice(0, 10).map((bug) => (
                            <tr key={bug.id}>
                                <td className="px-6 py-4 text-sm text-gray-900">
                                    {bug.title}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    {bug.reporterEmail}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    {bug.assigneeEmail}
                                </td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={bug.status}/>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function StatCard({title, value, color}) {
    return (
        <div className="bg-white rounded-lg shadow p-6">
            <div className={`${color} w-12 h-12 rounded-lg mb-4 flex items-center justify-center`}>
                <span className="text-white text-2xl font-bold">{value}</span>
            </div>
            <h3 className="text-gray-600 text-sm font-medium">{title}</h3>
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
            className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${colors[status]}`}
        >
            {status}
        </span>
    );
}