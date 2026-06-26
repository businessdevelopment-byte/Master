import React, { useState, useEffect } from 'react';
import { Edit2, Save, X } from 'lucide-react';
import { EMPLOYEES } from '../../data/hrDummyData';

const MyProfile = () => {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});

  useEffect(() => {
    // Default to first employee for demo
    const emp = EMPLOYEES[0];
    setProfile(emp);
    setForm({ mobileNo: emp.mobileNo, familyMobileNo: emp.familyMobileNo, email: emp.email, currentAddress: emp.currentAddress });
  }, []);

  const handleSave = () => {
    setProfile(prev => ({ ...prev, ...form }));
    setEditing(false);
  };

  if (!profile) return null;

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
        {!editing ? (
          <button onClick={() => setEditing(true)} className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">
            <Edit2 size={16} /> Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={() => setEditing(false)} className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-50"><X size={16} /> Cancel</button>
            <button onClick={handleSave} className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700"><Save size={16} /> Save</button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-6">
        <div className="flex items-center gap-5 mb-6">
          <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-2xl font-bold">
            {profile.candidateName?.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">{profile.candidateName}</h2>
            <p className="text-gray-500">{profile.designation}</p>
            <p className="text-sm text-indigo-600 font-medium">{profile.joiningNo}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Email</label>
            {editing ? (
              <input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            ) : <p className="text-sm text-gray-800">{profile.email}</p>}
          </div>
          <div>
            <label className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Phone</label>
            {editing ? (
              <input value={form.mobileNo} onChange={e => setForm(f => ({ ...f, mobileNo: e.target.value }))}
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            ) : <p className="text-sm text-gray-800">{profile.mobileNo}</p>}
          </div>
          <div>
            <label className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Company</label>
            <p className="text-sm text-gray-800">{profile.companyName}</p>
          </div>
          <div>
            <label className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Date of Joining</label>
            <p className="text-sm text-gray-800">{profile.dateOfJoining}</p>
          </div>
          <div>
            <label className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Father's Name</label>
            <p className="text-sm text-gray-800">{profile.fatherName}</p>
          </div>
          <div>
            <label className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Gender</label>
            <p className="text-sm text-gray-800">{profile.gender}</p>
          </div>
          <div>
            <label className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Date of Birth</label>
            <p className="text-sm text-gray-800">{profile.bodAsPerAadhar}</p>
          </div>
          <div>
            <label className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Emergency Contact</label>
            {editing ? (
              <input value={form.familyMobileNo} onChange={e => setForm(f => ({ ...f, familyMobileNo: e.target.value }))}
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            ) : <p className="text-sm text-gray-800">{profile.familyMobileNo} ({profile.relationWithFamily})</p>}
          </div>
          <div className="md:col-span-2">
            <label className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Current Address</label>
            {editing ? (
              <textarea value={form.currentAddress} onChange={e => setForm(f => ({ ...f, currentAddress: e.target.value }))} rows={2}
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            ) : <p className="text-sm text-gray-800">{profile.currentAddress}</p>}
          </div>
          <div className="md:col-span-2">
            <label className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Address as per Aadhar</label>
            <p className="text-sm text-gray-800 bg-gray-50 rounded-lg p-3">{profile.addressAsPerAadhar}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
