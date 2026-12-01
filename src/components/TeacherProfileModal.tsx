import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  X,
  User,
  School,
  Mail,
  Phone,
  Shield,
  Save,
  CheckCircle2,
  LogOut,
  Building,
  GraduationCap,
  Calendar,
  Award,
} from 'lucide-react';

interface TeacherProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const TeacherProfileModal: React.FC<TeacherProfileModalProps> = ({
  isOpen,
  onClose,
  onShowToast,
}) => {
  const { user, updateProfile, logout } = useAuth();

  const [activeTab, setActiveTab] = useState<'details' | 'settings'>('details');

  // Edit fields
  const [name, setName] = useState(user?.name || 'Kalpesh Kumar');
  const [email, setEmail] = useState(user?.email || 'kumarkalpesh223@gmail.com');
  const [phone, setPhone] = useState(user?.phone || '+91 98765 43210');
  const [school, setSchool] = useState(user?.school || 'URMI SCHOOL, SAMA');
  const [department, setDepartment] = useState(user?.department || 'Primary Academic Wing');
  const [role, setRole] = useState(user?.role || 'Primary Teacher & Assessment Coordinator');
  const [preferredBoard, setPreferredBoard] = useState(user?.preferredBoard || 'CBSE');

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      email,
      phone,
      school,
      department,
      role,
      preferredBoard,
    });
    onShowToast('Teacher profile and settings updated successfully!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-150"
        onClick={onClose}
      />

      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 animate-in zoom-in-95 duration-200">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-[#0a192f] via-[#112d4e] to-[#1e3a5f] text-white p-6 relative">
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center text-white text-xl font-bold shadow-md ring-4 ring-white/20">
                {name ? name.slice(0, 2).toUpperCase() : 'US'}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-sky-500/30 text-sky-200 px-2.5 py-0.5 rounded-full border border-sky-400/30">
                    Faculty Profile
                  </span>
                  <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Active Session
                  </span>
                </div>
                <h2 className="text-xl font-bold text-white mt-1">{name}</h2>
                <p className="text-xs text-slate-300">{role}</p>
                <p className="text-[11px] text-sky-300 font-medium mt-0.5">
                  {school} • {user?.employeeId || 'US-PRI-2024'}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-200 bg-slate-50 px-6 pt-2">
            <button
              type="button"
              onClick={() => setActiveTab('details')}
              className={`py-3 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                activeTab === 'details'
                  ? 'border-sky-600 text-sky-700 bg-white rounded-t-xl'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              User & School Details
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`py-3 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                activeTab === 'settings'
                  ? 'border-sky-600 text-sky-700 bg-white rounded-t-xl'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Account Settings
            </button>
          </div>

          {/* Tab 1: Details View */}
          {activeTab === 'details' && (
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <School className="w-3.5 h-3.5 text-sky-600" />
                    <span>School Affiliation</span>
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-1">{school}</div>
                  <div className="text-[11px] text-slate-500">CBSE Affiliation No. 430043, Sama, Vadodara</div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Grade Band Authority</span>
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-1">Grade 1st to 5th (Primary Section)</div>
                  <div className="text-[11px] text-slate-500">English, Mathematics, Science, EVS, Hindi, Gujarati</div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-sky-600" />
                    <span>Faculty Email</span>
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-1">{email}</div>
                  <div className="text-[11px] text-slate-500">Verified institutional address</div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Contact Number</span>
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-1">{phone}</div>
                  <div className="text-[11px] text-slate-500">SMS & OTP verification active</div>
                </div>
              </div>

              {/* Academic Portal Credentials */}
              <div className="p-4 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-sky-900">Urmi Assessment Studio License</div>
                  <div className="text-sky-700 text-[11px]">Primary Faculty Lead • Session 2026–27</div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] border border-emerald-200">
                  VERIFIED
                </span>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    logout();
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-800 hover:underline cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Log Out of Account</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('settings')}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
                >
                  Edit Profile & Settings
                </button>
              </div>
            </div>
          )}

          {/* Tab 2: Settings & Edit Form */}
          {activeTab === 'settings' && (
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Teacher Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Contact Phone
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    School Affiliation
                  </label>
                  <input
                    type="text"
                    value={school}
                    onChange={(e) => setSchool(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Academic Designation
                  </label>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Preferred Board Format
                  </label>
                  <select
                    value={preferredBoard}
                    onChange={(e) => setPreferredBoard(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  >
                    <option value="CBSE">CBSE (Central Board)</option>
                    <option value="GSEB">GSEB (Gujarat State)</option>
                    <option value="ICSE">ICSE</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('details')}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
