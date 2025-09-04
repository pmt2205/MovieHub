import React from 'react';

const FileInputField = ({ label, onChange, icon }) => (
    <div>
        {label && (
            <label className="block text-sm font-medium text-gray-300 mb-1">
                {label}
            </label>
        )}
        <div className="relative">
            <label className="w-full flex items-center justify-center px-4 py-2.5 bg-gray-700 border border-gray-600 rounded-lg text-sm text-gray-200 cursor-pointer hover:bg-gray-600 transition-colors">
                {icon && <span className="mr-2 text-purple-400">{icon}</span>}
                Chọn file
                <input
                    type="file"
                    className="hidden"
                    onChange={onChange}
                />
            </label>
        </div>
    </div>
);

export default FileInputField;