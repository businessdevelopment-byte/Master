import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Trash2, Edit2, Plus, Shield, Check, X, Layout, Users, Lock, User as UserIcon, Mail, Fingerprint } from 'lucide-react';
import { getUsers, saveUsers } from '../utils/storageManager';

const SYSTEM_PAGES = [
  {
    category: 'General',
    pages: [
      { id: 'dashboard', label: 'Dashboard' },
    ]
  },
  {
    category: 'Order To Payment',
    pages: [
      { id: 'order-received', label: 'Order Received' },
      { id: 'assign-member', label: 'Assign Member' },
      { id: 're-confirmation', label: 'Re-Confirmation' },
      { id: 'photographer-allotment', label: 'Photographer Allotment' },
      { id: 'photographer-search', label: 'Photographer Search' },
      { id: 'final-photographer', label: 'Final Photographer' },
      { id: 'photographer-briefing', label: 'Photographer Briefing' },
      { id: 'make-token', label: 'Make Token' },
      { id: 'story-briefing', label: 'Story Briefing' },
      { id: 'moodboard-creation', label: 'Moodboard Creation' },
      { id: 'moodboard-delivery-to-client', label: 'Moodboard Delivery' },
      { id: 'client-briefing-before-shoot', label: 'Client Briefing' },
      { id: 'photographer-briefing-before-shoot', label: 'Photographer Briefing' },
    ]
  },
  {
    category: 'PMS Flow',
    pages: [
      { id: 'pms/sales-team', label: 'Sales Team' },
      { id: 'pms/reporting-check', label: 'Reporting Check' },
      { id: 'pms/during-shoot', label: 'During Shoot' },
      { id: 'pms/after-shoot', label: 'After Shoot' },
      { id: 'pms/data-collection', label: 'Data Collection' },
      { id: 'pms/data-quality', label: 'Data Quality' },
      { id: 'pms/reshoot', label: 'Reshoot' },
      { id: 'pms/editing', label: 'Editing' },
      { id: 'pms/editing-qc', label: 'Editing QC' },
      { id: 'pms/re-edit', label: 'Re-Edit' },
      { id: 'pms/re-edit-qc', label: 'Re-Edit QC' },
      { id: 'pms/watermark', label: 'Watermark' },
      { id: 'pms/payment', label: 'Payment' },
      { id: 'pms/delivery', label: 'Delivery' },
    ]
  },
  {
    category: 'Political',
    pages: [
      { id: 'political/job-cards', label: 'Job Cards' },
      { id: 'political/details', label: 'Political Details' },
      { id: 'political/script-writing', label: 'Script Writing' },
      { id: 'political/script-approval', label: 'Script Approval' },
      { id: 'political/send-script', label: 'Send Script' },
      { id: 'political/shooting', label: 'Shooting' },
      { id: 'political/voiceover', label: 'VoiceOver' },
      { id: 'political/editing', label: 'Editing' },
      { id: 'political/editing-qc', label: 'Editing QC' },
      { id: 'political/re-edit', label: 'Re-Edit' },
      { id: 'political/re-edit-qc', label: 'Re-QC' },
      { id: 'political/video-check', label: 'Video Check' },
      { id: 'political/delivery-posting', label: 'Delivery' },
      { id: 'political/document-post', label: 'Document' },
    ]
  }
];

export default function Settings() {
  const [users, setUsers] = useState(getUsers());
  const [editingUserId, setEditingUserId] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState({
    id: '',
    name: '',
    password: '',
    role: 'USER',
    accessPages: []
  });

  const handleEditUser = (user) => {
    setEditingUserId(user.id);
    setEditingUser({ ...user, accessPages: user.accessPages || [] });
  };

  const handleSaveUser = () => {
    if (!editingUser.name.trim() || !editingUser.password.trim()) {
      toast.error('Please fill all required fields');
      return;
    }

    const updatedUsers = users.map(u => u.id === editingUserId ? editingUser : u);
    setUsers(updatedUsers);
    saveUsers(updatedUsers);
    setEditingUserId(null);
    setEditingUser(null);
    toast.success('User updated successfully!');
  };

  const handleDeleteUser = (userId) => {
    if (userId === 'admin') {
      toast.error('Main Admin cannot be deleted');
      return;
    }
    if (confirm('Are you sure you want to delete this user?')) {
      const updatedUsers = users.filter(u => u.id !== userId);
      setUsers(updatedUsers);
      saveUsers(updatedUsers);
      toast.success('User deleted!');
    }
  };

  const handleAddUser = () => {
    if (!newUser.id.trim() || !newUser.name.trim() || !newUser.password.trim()) {
      toast.error('Please fill all fields');
      return;
    }
    if (users.find(u => u.id === newUser.id)) {
      toast.error('User ID already exists');
      return;
    }

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    saveUsers(updatedUsers);
    setShowAddModal(false);
    setNewUser({ id: '', name: '', password: '', role: 'USER', accessPages: [] });
    toast.success('User added successfully!');
  };

  const togglePageAccess = (pageId, isEditing) => {
    if (isEditing) {
      const currentAccess = editingUser.accessPages || [];
      const newAccess = currentAccess.includes(pageId)
        ? currentAccess.filter(id => id !== pageId)
        : [...currentAccess, pageId];
      setEditingUser({ ...editingUser, accessPages: newAccess });
    } else {
      const currentAccess = newUser.accessPages || [];
      const newAccess = currentAccess.includes(pageId)
        ? currentAccess.filter(id => id !== pageId)
        : [...currentAccess, pageId];
      setNewUser({ ...newUser, accessPages: newAccess });
    }
  };

  return (
    <div className="flex flex-col min-h-full bg-gray-50 p-4 md:p-6 space-y-6 overflow-y-auto pb-20">
      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-sky-600 rounded-lg flex items-center justify-center shadow-sm">
            <Shield className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">User Settings</h1>
            <p className="text-sm text-gray-500 mt-0.5">Manage user authentication and page access</p>
          </div>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-5 py-2 rounded-lg font-semibold transition shadow-sm"
        >
          <Plus size={20} />
          Add User
        </button>
      </div>

      {/* Main Content Section */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Mobile View: User Cards */}
        <div className="md:hidden space-y-4">
          {users.map((user) => (
            <div key={user.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">{user.name}</h3>
                    <p className="text-xs text-gray-500">ID: {user.id}</p>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-sky-100 text-sky-700'
                }`}>
                  {user.role}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-50">
                <p className="text-xs text-gray-500">
                  Access: {user.role === 'ADMIN' ? 'Full Access' : `${user.accessPages?.length || 0} Pages`}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEditUser(user)}
                    className="p-2 text-sky-600 bg-sky-50 rounded-lg"
                  >
                    <Edit2 size={16} />
                  </button>
                  {user.id !== 'admin' && (
                    <button
                      onClick={() => handleDeleteUser(user.id)}
                      className="p-2 text-red-600 bg-red-50 rounded-lg"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop View: Table Section */}
        <div className="hidden md:block bg-white rounded-xl border border-gray-200 shadow-sm flex-1 flex flex-col min-h-0 overflow-hidden">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">Name</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">ID</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">Password</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">Role</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">Access</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center text-sm font-bold">
                          {user.name.charAt(0)}
                        </div>
                        <span className="text-sm font-semibold text-gray-900">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{user.id}</td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600">
                        {user.id === 'admin' ? '••••••••' : user.password}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                        user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-sky-100 text-sky-700'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {user.role === 'ADMIN' ? 'Full Access' : `${user.accessPages?.length || 0} Pages`}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEditUser(user)}
                          className="p-1.5 text-gray-400 hover:text-sky-600 hover:bg-sky-50 rounded-md transition"
                          title="Edit Permissions"
                        >
                          <Edit2 size={18} />
                        </button>
                        {user.id !== 'admin' && (
                          <button
                            onClick={() => handleDeleteUser(user.id)}
                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition"
                            title="Delete User"
                          >
                            <Trash2 size={18} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Edit Access Modal */}
      {editingUserId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px] animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden border border-gray-200 animate-in zoom-in-95 duration-200">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center shadow-sm">
                  <Shield size={22} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 leading-tight">Manage Access</h2>
                  <p className="text-xs text-gray-500">Configure permissions for {editingUser.name}</p>
                </div>
              </div>
              <button 
                onClick={() => setEditingUserId(null)} 
                className="p-2 hover:bg-gray-100 rounded-xl text-gray-400 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Full Name</label>
                  <input
                    type="text"
                    value={editingUser.name}
                    onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                    className="w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-2.5 text-sm font-semibold focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500 outline-none transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Password</label>
                  <input
                    type="text"
                    value={editingUser.password}
                    onChange={(e) => setEditingUser({ ...editingUser, password: e.target.value })}
                    className="w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-2.5 text-sm font-semibold focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500 outline-none transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Account Role</label>
                  <select
                    value={editingUser.role}
                    onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value })}
                    className="w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500 outline-none transition-all cursor-pointer"
                  >
                    <option value="USER">Standard User (Restricted)</option>
                    <option value="ADMIN">System Admin (Full Access)</option>
                  </select>
                </div>
              </div>

              {editingUser.role === 'USER' ? (
                <div className="space-y-8">
                  <div className="h-px bg-gray-100" />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-4">
                    {SYSTEM_PAGES.map((category) => (
                      <div key={category.category} className="space-y-4">
                        <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                          <h4 className="text-sm font-bold text-gray-800">{category.category}</h4>
                          <button 
                            onClick={() => {
                              const allIds = category.pages.map(p => p.id);
                              const current = editingUser.accessPages || [];
                              const hasAll = allIds.every(id => current.includes(id));
                              const next = hasAll ? current.filter(id => !allIds.includes(id)) : Array.from(new Set([...current, ...allIds]));
                              setEditingUser({ ...editingUser, accessPages: next });
                            }}
                            className="text-xs font-bold text-sky-600 hover:text-sky-700 transition-colors"
                          >
                            Toggle All
                          </button>
                        </div>
                        <div className="space-y-2">
                          {category.pages.map((page) => (
                            <label
                              key={page.id}
                              className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                                editingUser.accessPages?.includes(page.id)
                                  ? 'bg-sky-50 border-sky-200 text-sky-700 shadow-sm shadow-sky-50'
                                  : 'bg-white border-gray-100 text-gray-500 hover:border-gray-300'
                              }`}
                            >
                              <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                                editingUser.accessPages?.includes(page.id)
                                  ? 'bg-sky-600 border-sky-600 shadow-sm'
                                  : 'bg-white border-gray-300'
                              }`}>
                                {editingUser.accessPages?.includes(page.id) && <Check size={10} className="text-white" strokeWidth={4} />}
                              </div>
                              <span className="text-xs font-bold">{page.label}</span>
                              <input type="checkbox" className="hidden" onChange={() => togglePageAccess(page.id, true)} />
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="bg-sky-50 border border-sky-100 p-8 rounded-2xl flex items-center gap-6">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm text-sky-600">
                    <Shield size={32} />
                  </div>
                  <div>
                    <p className="text-sky-900 font-bold text-lg">Administrator Account</p>
                    <p className="text-sm text-sky-600 mt-1 font-medium">This user has full access to all system modules, dashboards, and management settings by default.</p>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 sticky bottom-0 z-10">
              <button
                onClick={() => setEditingUserId(null)}
                className="px-6 py-2.5 text-sm font-bold text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition active:scale-95"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveUser}
                className="px-8 py-2.5 text-sm font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-xl shadow-lg shadow-sky-100 transition active:scale-95"
              >
                Save Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px] animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md border border-gray-200 overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-white">
              <h2 className="text-xl font-bold text-gray-900">Create New Account</h2>
              <button 
                onClick={() => setShowAddModal(false)} 
                className="p-2 hover:bg-gray-100 rounded-xl text-gray-400 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-8 space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Login ID</label>
                <input
                  type="text"
                  placeholder="e.g. rahul.s"
                  value={newUser.id}
                  onChange={(e) => setNewUser({ ...newUser, id: e.target.value.toLowerCase().replace(/\s/g, '') })}
                  className="w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-2.5 text-sm font-semibold focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500 outline-none transition-all"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  className="w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-2.5 text-sm font-semibold focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500 outline-none transition-all"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Account Password</label>
                <input
                  type="text"
                  placeholder="Create secure password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  className="w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-2.5 text-sm font-semibold focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500 outline-none transition-all"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Role Type</label>
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                  className="w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500 outline-none transition-all cursor-pointer"
                >
                  <option value="USER">Standard User (Restricted Access)</option>
                  <option value="ADMIN">System Admin (Full Access)</option>
                </select>
              </div>
            </div>

            <div className="p-6 bg-gray-50 border-t border-gray-100 flex gap-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2.5 text-sm font-bold text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition active:scale-95"
              >
                Cancel
              </button>
              <button
                onClick={handleAddUser}
                className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-xl shadow-lg shadow-sky-100 transition active:scale-95"
              >
                Register Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
