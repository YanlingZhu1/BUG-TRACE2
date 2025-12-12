// components/UserCard.js
export default function UserCard({user, onDelete}) {
    const deleteUser = () => {
        const confirm = window.confirm("Are you sure you want to delete this user?");
        if (!confirm) return;
        // Delete user, call API route to delete user by uid
        fetch(`/api/admin/users?uid=${user.uid}`, {
            method: 'DELETE',
        }).then(res => {
            if (res.ok) {
                alert('User deleted successfully');
                // Optionally, refresh the user list or update state
                if (onDelete) onDelete(user.uid);
            } else {
                alert('Failed to delete user');
            }
        });
    }

    return (
        <div
            className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    {/* Avatar */}
                    <div
                        className="w-12 h-12 bg-linear-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                        {user.email.charAt(0).toUpperCase()}
                    </div>

                    {/* User Info */}
                    <div>
                        <p className="text-gray-900 font-medium text-lg">{user.email}</p>
                        <div className="flex items-center mt-1">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                user.role === 'admin'
                                    ? 'bg-purple-100 text-purple-800'
                                    : 'bg-blue-100 text-blue-800'
                            }`}>
                                {user.role}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                    <button onClick={deleteUser}
                            className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}