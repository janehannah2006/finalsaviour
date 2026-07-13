import React, { useState } from 'react';
import { MessageSquare, Send, AlertTriangle } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../src/firebase/firebase';
import { useAuth } from '../src/context/AuthContext';

const SupportPage: React.FC = () => {
  const { user, role } = useAuth();
  
  const [form, setForm] = useState({
    user: '',
    email: '',
    mobile: '',
    subject: '',
    priority: 'normal',
    message: ''
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.user || !form.message) {
      alert('Please fill required fields');
      return;
    }

    try {
      setLoading(true);

      await addDoc(collection(db, 'supportTickets'), {
        uid: user?.uid,
        user: user?.displayName || form.user || 'User',
        email: user?.email || form.email,
        mobile: form.mobile,
        subject: form.subject,
        message: form.message,
        priority: form.priority,
        status: 'Pending',
        role: role || 'user',
        createdAt: serverTimestamp()
      });

      alert('Support request submitted successfully ✅');

      setForm({
        user: '',
        email: '',
        mobile: '',
        subject: '',
        priority: 'normal',
        message: ''
      });
    } catch (err) {
      alert('Failed to submit support request ❌');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 py-24 px-6">
      <div className="max-w-3xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-red-600/10 px-6 py-2 rounded-full mb-6">
            <MessageSquare size={16} className="text-red-600" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-red-600">
              Support Command
            </span>
          </div>

          <h1 className="text-6xl font-black uppercase italic tracking-tighter leading-none">
            Need Help?
          </h1>

          <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest mt-6 max-w-xl mx-auto">
            Raise a support ticket and our response unit will engage immediately.
          </p>
        </div>

        {/* CARD */}
        <div className="bg-white rounded-[40px] shadow-2xl border border-zinc-200 p-10 md:p-16 space-y-14">

          {/* ALERT */}
          <div className="flex gap-4 bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
            <AlertTriangle size={20} className="text-yellow-600 mt-1" />
            <p className="text-[11px] font-black uppercase tracking-widest text-yellow-800 leading-relaxed">
              For emergencies related to active blood requests, please mention
              hospital name and city clearly.
            </p>
          </div>

          {/* FORM */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">

            <Input
              label="Your Name"
              value={form.user}
              onChange={v => setForm({ ...form, user: v })}
            />

            <Input
              label="Email"
              value={form.email}
              onChange={v => setForm({ ...form, email: v })}
            />

            <Input
              label="Mobile"
              value={form.mobile}
              onChange={v => setForm({ ...form, mobile: v })}
            />

            <Input
              label="Subject"
              value={form.subject}
              onChange={v => setForm({ ...form, subject: v })}
            />

            <div>
              <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 mb-3">
                Priority
              </label>
              <select
                value={form.priority}
                onChange={e => setForm({ ...form, priority: e.target.value })}
                className="w-full bg-zinc-50 border border-zinc-200 px-6 py-4 rounded-xl font-bold text-sm focus:border-red-600 outline-none"
              >
                <option value="normal">Normal</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 mb-3">
                Message
              </label>
              <textarea
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                placeholder="Describe your issue in detail..."
                className="w-full h-40 bg-zinc-50 border border-zinc-200 px-6 py-4 rounded-xl font-bold text-sm focus:border-red-600 outline-none resize-none"
              />
            </div>
          </div>

          {/* SUBMIT */}
          <div className="pt-8 border-t border-zinc-100 flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`flex items-center gap-3 px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl transition-all ${
                loading
                  ? 'bg-zinc-300 text-white cursor-not-allowed'
                  : 'bg-red-600 text-white hover:bg-red-700 active:scale-95'
              }`}
            >
              <Send size={14} />
              {loading ? 'Submitting...' : 'Submit Ticket'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;

/* ---------- Small Reusable Input ---------- */
const Input = ({
  label,
  value,
  onChange
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) => (
  <div>
    <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 mb-3">
      {label}
    </label>
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      className="w-full bg-zinc-50 border border-zinc-200 px-6 py-4 rounded-xl font-bold text-sm focus:border-red-600 outline-none"
    />
  </div>
);