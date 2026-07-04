import { useState } from "react";
import { Settings, Shield, Bell, User, Lock, Globe, Palette, Save, CheckCircle } from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);
  const user = JSON.parse(localStorage.getItem("piasa_staff") || "{}");

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "security", label: "Security", icon: Lock },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "system", label: "System", icon: Settings },
  ];

  return (
    <div className="max-w-[900px] mx-auto space-y-5">
      <div><h1 className="text-lg font-bold text-slate-900 dark:text-white">Settings</h1><p className="text-xs text-slate-400">Manage your workspace preferences</p></div>
      <div className="flex gap-1 p-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 w-fit">
        {tabs.map(t => <button key={t.id} onClick={() => setActiveTab(t.id)} className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors flex items-center gap-1.5 ${activeTab === t.id ? "bg-[#1B2D4F] text-white" : "text-slate-400 hover:text-slate-600"}`}><t.icon className="w-3.5 h-3.5" />{t.label}</button>)}
      </div>

      {activeTab === "profile" && (
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-6 space-y-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1B2D4F] to-[#3B5B8D] flex items-center justify-center shadow-lg"><span className="text-white text-lg font-bold">{user.name?.[0]}</span></div>
            <div><h3 className="text-sm font-bold text-slate-900 dark:text-white">{user.name}</h3><p className="text-xs text-slate-400">{user.role} &middot; {user.department}</p></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Full Name</label><input defaultValue={user.name} className="w-full mt-1 text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" /></div>
            <div><label className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Email</label><input defaultValue={user.email} className="w-full mt-1 text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" /></div>
            <div><label className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Phone</label><input defaultValue={user.phone} className="w-full mt-1 text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" /></div>
            <div><label className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Department</label><input defaultValue={user.department} disabled className="w-full mt-1 text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-700 text-slate-400" /></div>
          </div>
        </div>
      )}

      {activeTab === "security" && (
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2"><Shield className="w-4 h-4 text-emerald-500" /> Security Settings</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40"><div><p className="text-xs font-medium text-slate-700 dark:text-slate-200">Two-Factor Authentication</p><p className="text-[10px] text-slate-400">Add an extra layer of security</p></div><button className="px-3 py-1.5 rounded-lg bg-emerald-500 text-white text-[10px] font-semibold">Enabled</button></div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40"><div><p className="text-xs font-medium text-slate-700 dark:text-slate-200">Session Management</p><p className="text-[10px] text-slate-400">Active on 1 device</p></div><button className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-[10px] font-semibold">Manage</button></div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40"><div><p className="text-xs font-medium text-slate-700 dark:text-slate-200">Change Password</p><p className="text-[10px] text-slate-400">Last changed 30 days ago</p></div><button className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-[10px] font-semibold">Update</button></div>
          </div>
        </div>
      )}

      {activeTab === "notifications" && (
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-6 space-y-3">
          {["Email Notifications", "Push Notifications", "Task Reminders", "Ticket Updates", "Meeting Alerts", "Announcement Digest"].map(setting => (
            <div key={setting} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-200">{setting}</span>
              <button className={`w-9 h-5 rounded-full transition-colors ${Math.random() > 0.3 ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-600"} relative`}>
                <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${Math.random() > 0.3 ? "translate-x-4" : "translate-x-0.5"}`} />
              </button>
            </div>
          ))}
        </div>
      )}

      {activeTab === "appearance" && (
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Theme</h3>
          <div className="grid grid-cols-3 gap-3">
            <button className="p-3 rounded-xl border-2 border-blue-500 bg-white shadow-sm text-center"><div className="w-6 h-6 rounded-full bg-white border border-slate-200 mx-auto mb-1" /><span className="text-[10px] font-medium">Light</span></button>
            <button className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-800 text-center"><div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-600 mx-auto mb-1" /><span className="text-[10px] font-medium text-slate-300">Dark</span></button>
            <button className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-gradient-to-r from-white to-slate-800 text-center"><div className="w-6 h-6 rounded-full bg-gradient-to-r from-white to-slate-800 border border-slate-300 mx-auto mb-1" /><span className="text-[10px] font-medium">Auto</span></button>
          </div>
        </div>
      )}

      {activeTab === "system" && (
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-6 space-y-3">
          {["Language", "Time Zone", "Date Format", "Data Export"].map(setting => (
            <div key={setting} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-200">{setting}</span>
              <select className="text-[10px] px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white">
                <option>{setting === "Language" ? "English (ZA)" : setting === "Time Zone" ? "SAST (UTC+2)" : setting === "Date Format" ? "DD/MM/YYYY" : "Select format"}</option>
              </select>
            </div>
          ))}
        </div>
      )}

      <button onClick={handleSave} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#1B2D4F] to-[#2B4D7F] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20 hover:shadow-xl transition-all">
        {saved ? <><CheckCircle className="w-3.5 h-3.5" /> Saved Successfully</> : <><Save className="w-3.5 h-3.5" /> Save Changes</>}
      </button>
    </div>
  );
}
