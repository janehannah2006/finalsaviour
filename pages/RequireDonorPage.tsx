
// import React, { useState } from 'react';
// import StepProgress from '../components/StepProgress';
// import { BloodGroup, Gender } from '../types';

// const RequireDonorPage: React.FC = () => {
//   const [step, setStep] = useState(1);
//   const steps = ["Patient Details", "Medical Info", "Contact Details", "Review & Confirm"];

//   const [formData, setFormData] = useState({
//     patientName: '',
//     age: '',
//     gender: 'Female',
//     reason: '',
//     bloodGroup: '',
//     anyGroup: false,
//     units: '',
//     hospital: '',
//     attenderName: '',
//     attenderMobile: '',
//     city: ''
//   });

//   const nextStep = () => setStep(prev => Math.min(prev + 1, steps.length));
//   const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

//   const renderStep = () => {
//     switch(step) {
//       case 1:
//         return (
//           <div className="space-y-6 animate-in fade-in duration-300">
//             <div>
//               <label className="block text-[10px] font-black text-red-600 uppercase tracking-[0.3em] mb-2">Patient Name</label>
//               <input 
//                 type="text" 
//                 placeholder="Enter full name" 
//                 className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm focus:border-red-600 outline-none transition-all"
//                 value={formData.patientName}
//                 onChange={e => setFormData({...formData, patientName: e.target.value})}
//               />
//             </div>
//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em] mb-2">Age</label>
//                 <input 
//                   type="number" 
//                   placeholder="30"
//                   className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm focus:border-red-600 outline-none transition-all"
//                   value={formData.age}
//                   onChange={e => setFormData({...formData, age: e.target.value})}
//                 />
//               </div>
//               <div>
//                 <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em] mb-2">Gender</label>
//                 <select 
//                   className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm focus:border-red-600 outline-none transition-all appearance-none"
//                   value={formData.gender}
//                   onChange={e => setFormData({...formData, gender: e.target.value})}
//                 >
//                   <option value="Female">Female</option>
//                   <option value="Male">Male</option>
//                   <option value="Other">Other</option>
//                 </select>
//               </div>
//             </div>
//           </div>
//         );
//       case 2:
//         return (
//           <div className="space-y-6 animate-in fade-in duration-300">
//             <div>
//               <label className="block text-[10px] font-black text-red-600 uppercase tracking-[0.3em] mb-2">Reason for Requirement</label>
//               <textarea 
//                 className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm focus:border-red-600 outline-none transition-all h-32 resize-none"
//                 placeholder="e.g. Surgery, Dialysis, Emergency..."
//                 value={formData.reason}
//                 onChange={e => setFormData({...formData, reason: e.target.value})}
//               />
//             </div>
//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em] mb-2">Blood Group</label>
//                 <select 
//                   className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm focus:border-red-600 outline-none transition-all"
//                   value={formData.bloodGroup}
//                   onChange={e => setFormData({...formData, bloodGroup: e.target.value})}
//                 >
//                   <option value="">Select</option>
//                   {Object.values(BloodGroup).map(bg => <option key={bg} value={bg}>{bg}</option>)}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em] mb-2">Units Required</label>
//                 <input 
//                   type="number" 
//                   placeholder="Quantity"
//                   className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm focus:border-red-600 outline-none transition-all"
//                   value={formData.units}
//                   onChange={e => setFormData({...formData, units: e.target.value})}
//                 />
//               </div>
//             </div>
//             <label className="flex items-center space-x-3 cursor-pointer p-4 bg-zinc-50 rounded-xl border border-dashed border-zinc-200 hover:bg-zinc-100 transition-colors">
//               <input 
//                 type="checkbox" 
//                 className="w-5 h-5 text-red-600 rounded border-zinc-300 focus:ring-red-600"
//                 checked={formData.anyGroup}
//                 onChange={e => setFormData({...formData, anyGroup: e.target.checked})}
//               />
//               <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Accept any compatible blood group</span>
//             </label>
//             <div>
//               <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em] mb-2">Hospital Name</label>
//               <input 
//                 type="text" 
//                 placeholder="Enter full hospital address"
//                 className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm focus:border-red-600 outline-none transition-all"
//                 value={formData.hospital}
//                 onChange={e => setFormData({...formData, hospital: e.target.value})}
//               />
//             </div>
//           </div>
//         );
//       case 3:
//         return (
//           <div className="space-y-6 animate-in fade-in duration-300">
//             <div>
//               <label className="block text-[10px] font-black text-red-600 uppercase tracking-[0.3em] mb-2">Attender Name</label>
//               <input 
//                 type="text" 
//                 placeholder="Who will be available at hospital?"
//                 className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm focus:border-red-600 outline-none transition-all"
//                 value={formData.attenderName}
//                 onChange={e => setFormData({...formData, attenderName: e.target.value})}
//               />
//             </div>
//             <div>
//               <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em] mb-2">Attender Mobile</label>
//               <input 
//                 type="tel" 
//                 placeholder="Primary contact number"
//                 className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm focus:border-red-600 outline-none transition-all"
//                 value={formData.attenderMobile}
//                 onChange={e => setFormData({...formData, attenderMobile: e.target.value})}
//               />
//             </div>
//             <div>
//               <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em] mb-2">City</label>
//               <select 
//                 className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm focus:border-red-600 outline-none transition-all"
//                 value={formData.city}
//                 onChange={e => setFormData({...formData, city: e.target.value})}
//               >
//                 <option value="">Select City</option>
//                 <option value="Chennai">Chennai</option>
//                 <option value="Coimbatore">Coimbatore</option>
//                 <option value="Madurai">Madurai</option>
//                 <option value="Trichy">Trichy</option>
//                 <option value="Salem">Salem</option>
//               </select>
//             </div>
//           </div>
//         );
//       case 4:
//         return (
//           <div className="space-y-6 animate-in fade-in duration-300">
//             <div className="bg-zinc-950 text-white rounded-3xl p-8 border border-zinc-800 shadow-2xl relative overflow-hidden">
//               <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-full blur-3xl"></div>
//               <h3 className="text-xs font-black uppercase tracking-[0.4em] mb-8 text-red-600">Request Summary</h3>
              
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
//                 <div className="space-y-1">
//                   <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Patient</p>
//                   <p className="text-xl font-black italic uppercase tracking-tighter">{formData.patientName}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Requirement</p>
//                   <p className="text-xl font-black italic uppercase tracking-tighter text-red-600">{formData.bloodGroup} • {formData.units} Units</p>
//                 </div>
//                 <div className="space-y-1">
//                   <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Attender</p>
//                   <p className="text-sm font-bold">{formData.attenderName} ({formData.attenderMobile})</p>
//                 </div>
//                 <div className="space-y-1">
//                   <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Location</p>
//                   <p className="text-sm font-bold">{formData.hospital}, {formData.city}</p>
//                 </div>
//               </div>
//             </div>
//             <p className="text-[10px] text-zinc-400 font-bold text-center px-10 italic">
//               By submitting, you verify that this request is genuine and for emergency medical purposes only.
//             </p>
//           </div>
//         );
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="min-h-screen bg-zinc-50 py-24 px-6">
//       <div className="max-w-3xl mx-auto">
//         <div className="text-center mb-16">
//           <span className="text-red-600 font-black text-[10px] uppercase tracking-[0.5em] mb-4 block">Deployment Protocol</span>
//           <h1 className="text-6xl font-black text-black tracking-tighter leading-none uppercase italic mb-12">Request<br />Reinforcements.</h1>
//         </div>
        
//         <div className="bg-white rounded-[48px] shadow-2xl p-10 md:p-16 border border-zinc-200">
//           <StepProgress steps={steps} currentStep={step} />
//           <div className="mt-20">{renderStep()}</div>
          
//           <div className="flex justify-between mt-16 gap-4">
//             <button 
//               onClick={prevStep} 
//               disabled={step === 1} 
//               className="px-10 py-5 border-2 border-black text-black rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-all disabled:opacity-10"
//             >
//               Back
//             </button>
//             <button 
//               onClick={step === 4 ? () => {} : nextStep} 
//               className="px-12 py-5 bg-red-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-700 transition-all shadow-xl flex-grow md:flex-grow-0"
//             >
//               {step === 4 ? 'Submit Dispatch' : 'Continue'}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RequireDonorPage;
import React, { useState } from 'react';
import StepProgress from '../components/StepProgress';
import { BloodGroup } from '../types';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../src/firebase/firebase';

const RequireDonorPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const steps = ["Patient Details", "Medical Info", "Contact Details", "Review & Confirm"];

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    patientName: '',
    age: '',
    gender: 'Female',
    bloodGroup: '',
    units: '',
    hospital: '',
    city: '',
    attenderName: '',
    contact: ''
  });

  const [errors, setErrors] = useState<any>({});

  const validateStep = () => {
    const newErrors: any = {};

    if (step === 1) {
      if (!formData.patientName.trim()) newErrors.patientName = "Patient name is required";
      if (!formData.age) newErrors.age = "Age is required";
      if (!formData.gender) newErrors.gender = "Please select gender";
    }

    if (step === 2) {
      if (!formData.bloodGroup) newErrors.bloodGroup = "Blood group is required";
      if (!formData.units) newErrors.units = "Units required";
      if (!formData.hospital.trim()) newErrors.hospital = "Hospital is required";
      if (!formData.city.trim()) newErrors.city = "City is required";
    }

    if (step === 3) {
      if (!formData.attenderName.trim()) newErrors.attenderName = "Attender name is required";
      if (!formData.contact || formData.contact.length !== 10)
        newErrors.contact = "Valid 10-digit mobile required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isStepValid = () => {
    if (step === 1) {
      return formData.patientName.trim() && formData.age && formData.gender;
    }
    if (step === 2) {
      return formData.bloodGroup && formData.units && formData.hospital.trim() && formData.city.trim();
    }
    if (step === 3) {
      return formData.attenderName.trim() && formData.contact && formData.contact.length === 10;
    }
    return false;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  // 🔴 SUBMIT TO FIRESTORE (LOGIC ONLY)
  const submitRequest = async () => {
    try {
      setLoading(true);

      await addDoc(collection(db, 'requests'), {
        patient: formData.patientName,
        hospital: formData.hospital,
        city: formData.city,
        group: formData.bloodGroup,
        emergency: 'Emergency',
        attender: formData.attenderName,
        contact: formData.contact.replace('+91', '').trim(),
        units: Number(formData.units),
        unitsPending: Number(formData.units),
        status: 'ACTIVE',
        createdAt: serverTimestamp()
      });

      alert('Blood request submitted successfully ✅');

      // reset (optional)
      setStep(1);
      setFormData({
        patientName: '',
        age: '',
        gender: 'Female',
        bloodGroup: '',
        units: '',
        hospital: '',
        city: '',
        attenderName: '',
        contact: ''
      });

    } catch (err) {
      console.error(err);
      alert('Failed to submit request ❌');
    } finally {
      setLoading(false);
    }
  };

  // ⬇️ YOUR UI CODE BELOW (UNCHANGED)
  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div>
              <label className="block text-[10px] font-black text-red-600 uppercase tracking-[0.3em] mb-2">Patient Name</label>
              <input
                type="text"
                className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm"
                value={formData.patientName}
                onChange={e => setFormData({...formData, patientName: e.target.value})}
              />
              {errors.patientName && (
                <p className="text-red-600 text-xs mt-1">{errors.patientName}</p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <input
                  type="number"
                  placeholder="Age"
                  className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm"
                  value={formData.age}
                  onChange={e => setFormData({...formData, age: e.target.value})}
                />
                {errors.age && (
                  <p className="text-red-600 text-xs mt-1">{errors.age}</p>
                )}
              </div>
              <div>
                <select
                  className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm"
                  value={formData.gender}
                  onChange={e => setFormData({...formData, gender: e.target.value})}
                >
                  <option value="">Select Gender</option>
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                </select>
                {errors.gender && (
                  <p className="text-red-600 text-xs mt-1">{errors.gender}</p>
                )}
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Hospital"
                className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm"
                value={formData.hospital}
                onChange={e => setFormData({...formData, hospital: e.target.value})}
              />
              {errors.hospital && (
                <p className="text-red-600 text-xs mt-1">{errors.hospital}</p>
              )}
            </div>
            <div>
              <input
                type="text"
                placeholder="City"
                className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm"
                value={formData.city}
                onChange={e => setFormData({...formData, city: e.target.value})}
              />
              {errors.city && (
                <p className="text-red-600 text-xs mt-1">{errors.city}</p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <select
                  className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm"
                  value={formData.bloodGroup}
                  onChange={e => setFormData({...formData, bloodGroup: e.target.value})}
                >
                  <option value="">Select Blood Group</option>
                  {Object.values(BloodGroup).map(bg => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
                {errors.bloodGroup && (
                  <p className="text-red-600 text-xs mt-1">{errors.bloodGroup}</p>
                )}
              </div>
              <div>
                <input
                  type="number"
                  placeholder="Units"
                  className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm"
                  value={formData.units}
                  onChange={e => setFormData({...formData, units: e.target.value})}
                />
                {errors.units && (
                  <p className="text-red-600 text-xs mt-1">{errors.units}</p>
                )}
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Attender Name"
                className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm"
                value={formData.attenderName}
                onChange={e => setFormData({...formData, attenderName: e.target.value})}
              />
              {errors.attenderName && (
                <p className="text-red-600 text-xs mt-1">{errors.attenderName}</p>
              )}
            </div>
            <div>
              <input
                type="tel"
                placeholder="Mobile"
                className="w-full bg-zinc-50 border border-zinc-100 px-6 py-4 rounded-xl font-bold text-sm"
                value={formData.contact}
                onChange={e => setFormData({...formData, contact: e.target.value})}
              />
              {errors.contact && (
                <p className="text-red-600 text-xs mt-1">{errors.contact}</p>
              )}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-10">

            {/* SUMMARY CARD */}
            <div className="bg-black rounded-3xl p-10 text-white shadow-2xl">
              <p className="text-[11px] font-black tracking-[0.4em] text-red-500 mb-8">
                REQUEST SUMMARY
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-16">

                {/* LEFT */}
                <div className="space-y-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-zinc-400">Patient</p>
                    <p className="font-black text-lg italic">
                      {formData.patientName}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-zinc-400">Attender</p>
                    <p className="font-bold">{formData.attenderName}</p>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-zinc-400">Contact</p>
                    <p className="font-bold">{formData.contact}</p>
                  </div>
                </div>

                {/* RIGHT */}
                <div className="space-y-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-zinc-400">Requirement</p>
                    <p className="font-black text-red-500 text-xl">
                      {formData.units} Units ({formData.bloodGroup})
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-zinc-400">Location</p>
                    <p className="font-bold">
                      {formData.hospital}, {formData.city}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* DISCLAIMER */}
            <p className="text-center text-[11px] font-bold italic text-zinc-400">
              By submitting, you verify that this request is genuine and for emergency medical purposes only.
            </p>

            {/* ACTION BUTTONS */}
            <div className="flex justify-between pt-6">
              <button
                onClick={() => setStep(3)}
                className="border-2 border-black px-10 py-4 rounded-xl font-black text-[10px] uppercase"
              >
                Back
              </button>

              <button
                onClick={submitRequest}
                disabled={loading}
                className="bg-red-600 text-white px-14 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg"
              >
                {loading ? 'Submitting...' : 'Submit Dispatch'}
              </button>
            </div>

          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-[48px] shadow-2xl p-10 md:p-16 border border-zinc-200">
          <StepProgress steps={steps} currentStep={step} />
          
          {step === 4 ? (
            <div className="space-y-10 mt-20">
              {/* SUMMARY CARD */}
              <div className="bg-black rounded-3xl p-10 text-white shadow-2xl">
                <p className="text-[11px] font-black tracking-[0.4em] text-red-500 mb-8">
                  REQUEST SUMMARY
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-16">
                  {/* LEFT */}
                  <div className="space-y-6">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-zinc-400">Patient</p>
                      <p className="font-black text-lg italic">
                        {formData.patientName}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-zinc-400">Attender</p>
                      <p className="font-bold">{formData.attenderName}</p>
                    </div>

                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-zinc-400">Contact</p>
                      <p className="font-bold">{formData.contact}</p>
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className="space-y-6">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-zinc-400">Requirement</p>
                      <p className="font-black text-red-500 text-xl">
                        {formData.units} Units ({formData.bloodGroup})
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-zinc-400">Location</p>
                      <p className="font-bold">
                        {formData.hospital}, {formData.city}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* DISCLAIMER */}
              <p className="text-center text-[11px] font-bold italic text-zinc-400">
                By submitting, you verify that this request is genuine and for emergency medical purposes only.
              </p>

              {/* ACTION BUTTONS */}
              <div className="flex justify-between pt-6">
                <button
                  onClick={() => setStep(3)}
                  className="border-2 border-black px-10 py-4 rounded-xl font-black text-[10px] uppercase"
                >
                  Back
                </button>

                <button
                  onClick={submitRequest}
                  disabled={loading}
                  className="bg-red-600 text-white px-14 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg"
                >
                  {loading ? 'Submitting...' : 'Submit Dispatch'}
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="mt-20">{renderStep()}</div>
              
              <div className="flex justify-between mt-16 gap-4">
                <button onClick={handleBack} disabled={step === 1}>
                  Back
                </button>

                {isStepValid() && (
                  <button
                    onClick={handleNext}
                    className="bg-red-600 text-white px-12 py-5 rounded-2xl"
                  >
                    Continue
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequireDonorPage;
