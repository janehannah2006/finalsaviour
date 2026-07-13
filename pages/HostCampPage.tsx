
import React, { useState } from 'react';
import StepProgress from '../components/StepProgress';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../src/firebase/firebase';

const HostCampPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const steps = ["Organizer Details", "Camp Details", "Review & Confirm"];
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    orgType: '',
    orgName: '',
    organizerName: '',
    mobile: '',
    email: '',
    campName: '',
    location: '',
    state: 'Tamil Nadu',
    city: '',
    country: 'India',
    start: '',
    end: ''
  });

  const nextStep = () => setStep(prev => Math.min(prev + 1, steps.length));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  // 🔥 SUBMIT CAMP (LOGIC ONLY)
  const submitCamp = async () => {
    try {
      setLoading(true);

      await addDoc(collection(db, 'camps'), {
        ...formData,
        status: 'UPCOMING',
        createdAt: serverTimestamp()
      });

      alert('Camp registered successfully ✅');
      setStep(1);
      setFormData({
        orgType: '',
        orgName: '',
        organizerName: '',
        mobile: '',
        email: '',
        campName: '',
        location: '',
        state: 'Tamil Nadu',
        city: '',
        country: 'India',
        start: '',
        end: ''
      });
    } catch (err) {
      console.error(err);
      alert('Failed to register camp ❌');
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="space-y-4">
            <select
              className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              value={formData.orgType}
              onChange={e => setFormData({ ...formData, orgType: e.target.value })}
            >
              <option>Select organization type</option>
              <option>Rotary Club</option>
              <option>College / University</option>
              <option>Corporate Office</option>
              <option>NGO</option>
            </select>

            <input
              placeholder="Enter organization name"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              value={formData.orgName}
              onChange={e => setFormData({ ...formData, orgName: e.target.value })}
            />

            <input
              placeholder="Enter organizer name"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              value={formData.organizerName}
              onChange={e => setFormData({ ...formData, organizerName: e.target.value })}
            />

            <input
              placeholder="Enter organizer mobile number"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              value={formData.mobile}
              onChange={e => setFormData({ ...formData, mobile: e.target.value })}
            />

            <input
              placeholder="Enter organizer email"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <input
              placeholder="Enter camp name"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              value={formData.campName}
              onChange={e => setFormData({ ...formData, campName: e.target.value })}
            />

            <input
              placeholder="Enter camp venue address"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              value={formData.location}
              onChange={e => setFormData({ ...formData, location: e.target.value })}
            />

            <input
              placeholder="Enter city"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              value={formData.city}
              onChange={e => setFormData({ ...formData, city: e.target.value })}
            />

            <input
              type="datetime-local"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              value={formData.start}
              onChange={e => setFormData({ ...formData, start: e.target.value })}
            />

            <input
              type="datetime-local"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              value={formData.end}
              onChange={e => setFormData({ ...formData, end: e.target.value })}
            />
          </div>
        );

      default:
        return <div className="p-10 text-center">Confirm all details and submit.</div>;
    }
  };

  return (
    <div className="min-h-screen bg-red-50/10 py-12 px-4">
      <h1 className="text-4xl font-black text-red-800 text-center mb-12 uppercase tracking-tight">
        Host a Blood Camp
      </h1>

      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-8 border border-red-100">
        <StepProgress steps={steps} currentStep={step} />
        <div className="mt-16">{renderStep()}</div>

        <div className="flex justify-between mt-12">
          <button onClick={prevStep} disabled={step === 1}>
            Previous
          </button>

          <button
            onClick={step === 3 ? submitCamp : nextStep}
            disabled={loading}
          >
            {step === 3 ? (loading ? 'Registering...' : 'Register Camp') : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default HostCampPage;