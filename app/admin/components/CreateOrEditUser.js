"use client";

import {useEffect, useState} from "react";
import {Modal, useModal} from "@/app/components/Modal";

export default function CreateUser({isOpen, onClose}) {
    const modal = useModal();
    const [formData, setFormData] = useState({email: '', role: 'developer'});


    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch("/api/admin/create-user", {
            method: "POST",
            body: JSON.stringify(formData),
            headers: {"Content-Type": "application/json"},
        });
        const data = await res.json();
        alert(data.success ? "User created!" : data.error);
        modal.close();

        if (data.success && onClose) {
            onClose(true);
        }
    };

    // clear form data when modal opens
    useEffect(() => {
        if (isOpen) {
            setFormData({email: '', role: 'developer'});
        }
    }, [isOpen]);


    useEffect(() => {
        if (isOpen) {
            modal.open();
        } else {
            modal.close();
        }
    }, [isOpen, modal]);

    const modalCloseHandler = (success) => {
        modal.close();
        if (onClose) {
            onClose(success);
        }
    }


    return (
        <Modal isOpen={modal.isOpen}
               onClose={() => modalCloseHandler(false)}
               title="Create New User"
               size="md"
               closeOnOverlayClick={false}>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email
                    </label>
                    <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                        placeholder="Please enter user email"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Role
                    </label>
                    <div className="flex items-center gap-4">
                        <label className="inline-flex items-center">
                            <input
                                type="radio"
                                name="role"
                                value="developer"
                                checked={formData.role === "developer"}
                                onChange={(e) => setFormData({...formData, role: e.target.value})}
                                className="form-radio text-green-600"
                            />
                            <span className="ml-2">Developer</span>
                        </label>
                        <label className="inline-flex items-center">
                            <input
                                type="radio"
                                name="role"
                                value="tester"
                                checked={formData.role === "tester"}
                                onChange={(e) => setFormData({...formData, role: e.target.value})}
                                className="form-radio text-green-600"
                            />
                            <span className="ml-2">Tester</span>
                        </label>
                    </div>
                </div>
                <div className="flex justify-end gap-3 pt-4">
                    <button
                        onClick={() => modalCloseHandler(false)}
                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                        Submit
                    </button>
                </div>
            </div>
        </Modal>
    );
}
