import React from 'react';

const InputField = ({ label, type = 'text', value, onChange, icon, placeholder }) => (
    <div>
        {label && (
            <label className="block text-sm font-medium text-gray-300 mb-1">
                {label}
            </label>
        )}
        <div className="relative">
            {icon && (
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-purple-400">
                    {icon}
                </div>
            )}
            <input
                placeholder={placeholder}
                type={type}
                className={`w-full ${icon ? 'pl-10' : 'pl-4'} pr-4 py-2.5 bg-gray-700 border border-gray-600 rounded-lg text-sm text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors`}
                value={value}
                onChange={onChange}
                required
            />
        </div>
    </div>
);

export default InputField;