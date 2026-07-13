
// // // // import React, { useState } from 'react';
// // // // import {
// // // //   Heart,
// // // //   CheckCircle,
// // // //   Droplet,
// // // //   AlertCircle,
// // // //   Clock,
// // // //   MapPin,
// // // //   ChevronDown
// // // // } from 'lucide-react';

// // // // const DashboardPage: React.FC = () => {
// // // //   const [showVerifyFlow, setShowVerifyFlow] = useState<string | null>(null);

// // // //   // OTP states (Hackathon Demo)
// // // //   const [generatedOtp, setGeneratedOtp] = useState('');
// // // //   const [enteredOtp, setEnteredOtp] = useState('');
// // // //   const [verified, setVerified] = useState(false);

// // // //   const stats = [
// // // //     { label: 'Active Requests', value: '10', icon: <AlertCircle size={20} />, color: 'border-blue-500' },
// // // //     { label: 'Eligible for me', value: '4', icon: <Clock size={20} />, color: 'border-yellow-600' },
// // // //     { label: 'My Completed Donations', value: '0', icon: <CheckCircle size={20} />, color: 'border-green-500' },
// // // //     { label: 'Units Needed (Eligible)', value: '26', icon: <Droplet size={20} />, color: 'border-red-600' },
// // // //   ];


// // // //    const mockRequests = [
// // // //   {
// // // //     id: 'REQ-01',
// // // //     patient: 'Lakshmi',
// // // //     hospital: 'KMCH',
// // // //     city: 'Coimbatore',
// // // //     group: 'O-',
// // // //     emergency: 'High Emergency',
// // // //     attender: 'Senthil',
// // // //     contact: '8015633350',
// // // //     units: 3,
// // // //     unitsPending: 3
// // // //   },
// // // //   {
// // // //     id: 'REQ-02',
// // // //     patient: 'Murali Kumar',
// // // //     hospital: 'G. Kuppuswamy Naidu Memorial Hospital',
// // // //     city: 'Coimbatore',
// // // //     group: 'B+',
// // // //     emergency: 'High Emergency',
// // // //     attender: 'Ramesh',
// // // //     contact: '9876543210',
// // // //     units: 2,
// // // //     unitsPending: 2
// // // //   },
// // // //   {
// // // //     id: 'REQ-03',
// // // //     patient: 'Krishnaveni',
// // // //     hospital: 'PSG Hospitals',
// // // //     city: 'Coimbatore',
// // // //     group: 'A+',
// // // //     emergency: 'Medium Emergency',
// // // //     attender: 'Sathish',
// // // //     contact: '9090909090',
// // // //     units: 4,
// // // //     unitsPending: 4
// // // //   },
// // // //   {
// // // //     id: 'REQ-04',
// // // //     patient: 'Arun Prakash',
// // // //     hospital: 'Sri Ramakrishna Hospital',
// // // //     city: 'Coimbatore',
// // // //     group: 'AB+',
// // // //     emergency: 'High Emergency',
// // // //     attender: 'Manoj',
// // // //     contact: '8123456789',
// // // //     units: 1,
// // // //     unitsPending: 1
// // // //   },
// // // //   {
// // // //     id: 'REQ-05',
// // // //     patient: 'Meenakshi',
// // // //     hospital: 'Kovai Medical Center',
// // // //     city: 'Coimbatore',
// // // //     group: 'O+',
// // // //     emergency: 'Low Emergency',
// // // //     attender: 'Priya',
// // // //     contact: '9001122334',
// // // //     units: 2,
// // // //     unitsPending: 2
// // // //   }
// // // // ];

  

// // // //   // Generate OTP
// // // //   const handleDonateNow = (id: string) => {
// // // //     const otp = Math.floor(100000 + Math.random() * 900000).toString();
// // // //     console.log('OTP (Hackathon Demo):', otp);
// // // //     alert(`Demo OTP (Hackathon): ${otp}`);
// // // //     setGeneratedOtp(otp);
// // // //     setEnteredOtp('');
// // // //     setVerified(false);
// // // //     setShowVerifyFlow(id);
// // // //   };

// // // //   // Verify OTP
// // // //   const verifyOtp = () => {
// // // //     if (enteredOtp === generatedOtp) {
// // // //       setVerified(true);
// // // //     } else {
// // // //       alert('Invalid OTP ❌');
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen bg-zinc-50">

// // // //       {/* HEADER */}
// // // //       <div className="bg-red-700 text-white px-8 py-10">
// // // //         <div className="max-w-7xl mx-auto flex items-center justify-between">
// // // //           <div className="flex items-center gap-4">
// // // //             <div className="bg-white p-2 rounded-lg">
// // // //               <Heart className="text-red-700 fill-red-700" size={24} />
// // // //             </div>
// // // //             <div>
// // // //               <h1 className="text-2xl font-black italic uppercase">SAVIOUR</h1>
// // // //               <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">
// // // //                 User Command Dashboard
// // // //               </p>
// // // //             </div>
// // // //           </div>
// // // //           <span className="bg-white text-red-700 px-4 py-2 rounded-full text-[10px] font-black uppercase">
// // // //             Active Session
// // // //           </span>
// // // //         </div>
// // // //       </div>

// // // //       <div className="max-w-7xl mx-auto px-6 py-10">

// // // //         {/* STATS */}
// // // //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
// // // //           {stats.map((stat, idx) => (
// // // //             <div
// // // //               key={idx}
// // // //               className={`bg-white rounded-xl p-8 border-l-4 shadow-sm ${stat.color}`}
// // // //             >
// // // //               <div className="flex justify-between mb-4">
// // // //                 <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
// // // //                   {stat.label}
// // // //                 </span>
// // // //                 <div className="text-zinc-300">{stat.icon}</div>
// // // //               </div>
// // // //               <div className="text-4xl font-black">{stat.value}</div>
// // // //             </div>
// // // //           ))}
// // // //         </div>

// // // //         {/* REQUEST CARD */}
// // // //         <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-zinc-100">
// // // //           <div className="p-8 space-y-6">
// // // //             {mockRequests.map(req => (
// // // //               <div key={req.id} className="border border-zinc-100 rounded-2xl overflow-hidden">

// // // //                 {/* TOP CARD */}
// // // //                 <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
// // // //                   <div>
// // // //                     <div className="flex items-center gap-3 mb-2">
// // // //                       <h4 className="text-lg font-black italic uppercase">
// // // //                         {req.patient}
// // // //                       </h4>
// // // //                       <span className="bg-red-50 text-red-600 px-3 py-1 rounded text-[9px] font-black uppercase tracking-widest">
// // // //                         {req.emergency}
// // // //                       </span>
// // // //                     </div>

// // // //                     <div className="flex flex-wrap gap-6 text-zinc-500 text-[11px] font-bold uppercase tracking-wider">
// // // //                       <span className="flex items-center gap-2">
// // // //                         <MapPin size={14} className="text-red-600" />
// // // //                         {req.hospital} • {req.city}
// // // //                       </span>
// // // //                       <span className="flex items-center gap-2">
// // // //                         <Droplet size={14} className="text-red-600" />
// // // //                         Blood Group: {req.group}
// // // //                       </span>
// // // //                     </div>
// // // //                   </div>

// // // //                   <div className="flex items-center gap-4">
// // // //                     <button className="text-zinc-300 hover:text-red-600">
// // // //                       <Heart size={20} />
// // // //                     </button>
// // // //                     <button className="text-zinc-300 hover:text-black">
// // // //                       <ChevronDown size={20} />
// // // //                     </button>
// // // //                     <button
// // // //                       onClick={() => handleDonateNow(req.id)}
// // // //                       className="px-10 py-3 bg-red-600 text-white rounded-lg font-black text-[10px] uppercase tracking-widest hover:bg-red-700 shadow-lg"
// // // //                     >
// // // //                       Donate Now
// // // //                     </button>
// // // //                   </div>
// // // //                 </div>

// // // //                 {/* OTP FLOW */}
// // // //                 {showVerifyFlow === req.id && (
// // // //                   <div className="bg-zinc-50 p-8 border-t border-zinc-100">

// // // //                     {/* ACTION REQUIRED */}
// // // //                     <div className="flex items-start gap-4 mb-8 bg-yellow-50 p-4 rounded-xl border border-yellow-100">
// // // //                       <AlertCircle size={20} className="text-yellow-600 mt-1" />
// // // //                       <div>
// // // //                         <p className="text-xs font-black uppercase tracking-widest text-yellow-800 mb-1">
// // // //                           Action Required: Verify Donation
// // // //                         </p>
// // // //                         <p className="text-[11px] text-yellow-700 font-medium">
// // // //                           To complete the donation, please enter the 6-digit OTP provided at the hospital venue.
// // // //                         </p>
// // // //                       </div>
// // // //                     </div>

// // // //                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

// // // //                       {/* OTP INPUT */}
// // // //                       <div className="space-y-6">
// // // //                         <div className="flex justify-center gap-3">
// // // //                           {[0,1,2,3,4,5].map(i => (
// // // //                             <input
// // // //                               key={i}
// // // //                               maxLength={1}
// // // //                               className="w-12 h-16 bg-white border-2 border-zinc-200 rounded-xl text-center text-xl font-black focus:border-red-600 outline-none"
// // // //                               onChange={e => {
// // // //                                 const arr = enteredOtp.split('');
// // // //                                 arr[i] = e.target.value;
// // // //                                 setEnteredOtp(arr.join(''));
// // // //                               }}
// // // //                             />
// // // //                           ))}
// // // //                         </div>

// // // //                         <div className="flex gap-4">
// // // //                           <button
// // // //                             onClick={verifyOtp}
// // // //                             className="flex-grow bg-black text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest"
// // // //                           >
// // // //                             Verify OTP
// // // //                           </button>
// // // //                           <button
// // // //                             onClick={() => setShowVerifyFlow(null)}
// // // //                             className="px-8 py-4 border-2 border-zinc-200 rounded-xl font-black text-[10px] uppercase tracking-widest text-zinc-400"
// // // //                           >
// // // //                             Cancel
// // // //                           </button>
// // // //                         </div>

// // // //                         {verified && (
// // // //                           <div className="bg-green-50 p-4 rounded-xl text-center border border-green-200">
// // // //                             <p className="text-green-700 font-black uppercase tracking-widest">
// // // //                               Donation Verified Successfully ✅
// // // //                             </p>
// // // //                           </div>
// // // //                         )}
// // // //                       </div>

// // // //                       {/* PATIENT DETAILS */}
// // // //                       <div className="bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm grid grid-cols-2 gap-8">
// // // //                         <div>
// // // //                           <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mb-1">
// // // //                             Attender Name
// // // //                           </p>
// // // //                           <p className="text-sm font-bold">{req.attender}</p>
// // // //                         </div>
// // // //                         <div>
// // // //                           <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mb-1">
// // // //                             Contact
// // // //                           </p>
// // // //                           <p className="text-sm font-bold">{req.contact}</p>
// // // //                         </div>
// // // //                         <div>
// // // //                           <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mb-1">
// // // //                             Units Needed
// // // //                           </p>
// // // //                           <p className="text-sm font-bold text-red-600">{req.units}</p>
// // // //                         </div>
// // // //                         <div>
// // // //                           <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mb-1">
// // // //                             Units Pending
// // // //                           </p>
// // // //                           <p className="text-sm font-bold text-zinc-400">{req.unitsPending}</p>
// // // //                         </div>
// // // //                       </div>

// // // //                     </div>
// // // //                   </div>
// // // //                 )}
// // // //               </div>
// // // //             ))}
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default DashboardPage;


// // // import React, { useEffect, useState } from "react";
// // // import { getAllRequests, markRequestCompleted } from "../src/services/requestService";
// // // import { generateOTP, isOtpExpired } from "../src/utils/otp";

// // // import {
// // //   Heart,
// // //   CheckCircle,
// // //   Droplet,
// // //   AlertCircle,
// // //   Clock,
// // //   MapPin,
// // //   ChevronDown
// // // } from "lucide-react";

// // // declare global {
// // //   interface Window {
// // //     recaptchaVerifier: RecaptchaVerifier;
// // //   }
// // // }

// // // const DashboardPage: React.FC = () => {
// // //   const [showVerifyFlow, setShowVerifyFlow] = useState<string | null>(null);
// // //   const [requests, setRequests] = useState<any[]>([]);

// // //   // OTP State (Improved)
// // //   const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
// // //   const [generatedOtp, setGeneratedOtp] = useState('');
// // //   const [otpCreatedAt, setOtpCreatedAt] = useState<number | null>(null);
// // //   const [verified, setVerified] = useState(false);

// // //   const stats = [
// // //     { label: "Active Requests", value: "10", icon: <AlertCircle size={20} />, color: "border-blue-500" },
// // //     { label: "Eligible for me", value: "4", icon: <Clock size={20} />, color: "border-yellow-600" },
// // //     { label: "My Completed Donations", value: "0", icon: <CheckCircle size={20} />, color: "border-green-500" },
// // //     { label: "Units Needed (Eligible)", value: "26", icon: <Droplet size={20} />, color: "border-red-600" }
// // //   ];

// // //   // 🔹 Fetch requests using service
// // //   useEffect(() => {
// // //     const fetchRequests = async () => {
// // //       const data = await getAllRequests();
// // //       setRequests(data);
// // //     };
// // //     fetchRequests();
// // //   }, []);

// // //   // 📲 Generate OTP (Auto)
// // //   const generateOtp = () => {
// // //     const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
// // //     setGeneratedOtp(newOtp);
// // //     setOtpCreatedAt(Date.now());

// // //     console.log('Hospital OTP (demo):', newOtp);
// // //     alert(`Hospital OTP (demo): ${newOtp}`);
// // //   };

// // //   // 📲 Handle Donate Now
// // //   const handleDonateNow = (requestId: string, phone: string) => {
// // //     if (!phone || phone.length < 10) {
// // //       alert('Enter valid mobile number');
// // //       return;
// // //     }

// // //     generateOtp();
// // //     setShowVerifyFlow(requestId);
// // //     setOtp(['', '', '', '', '', '']);
// // //     setVerified(false);
// // //   };

// // //   // ✅ Verify OTP
// // //   const verifyOtp = async (requestId: string) => {
// // //     if (!otpCreatedAt) {
// // //       alert('OTP not generated');
// // //       return;
// // //     }

// // //     const enteredOtp = otp.join('');

// // //     // expiry check (2 min)
// // //     if (Date.now() - otpCreatedAt > 2 * 60 * 1000) {
// // //       alert('OTP expired');
// // //       return;
// // //     }

// // //     if (enteredOtp === generatedOtp) {
// // //       setVerified(true);
// // //       await markRequestCompleted(requestId);
// // //       alert('Donation Verified ✅');
// // //     } else {
// // //       alert('Invalid OTP ❌');
// // //     }
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-zinc-50">
// // //       {/* HEADER */}
// // //       <div className="bg-red-700 text-white px-8 py-10">
// // //         <div className="max-w-7xl mx-auto flex items-center justify-between">
// // //           <div className="flex items-center gap-4">
// // //             <div className="bg-white p-2 rounded-lg">
// // //               <Heart className="text-red-700 fill-red-700" size={24} />
// // //             </div>
// // //             <div>
// // //               <h1 className="text-2xl font-black italic uppercase">SAVIOUR</h1>
// // //               <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">
// // //                 User Command Dashboard
// // //               </p>
// // //             </div>
// // //           </div>
// // //           <span className="bg-white text-red-700 px-4 py-2 rounded-full text-[10px] font-black uppercase">
// // //             Active Session
// // //           </span>
// // //         </div>
// // //       </div>

// // //       <div className="max-w-7xl mx-auto px-6 py-10">

// // //         {/* STATS */}
// // //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
// // //           {stats.map((stat, idx) => (
// // //             <div key={idx} className={`bg-white rounded-xl p-8 border-l-4 shadow-sm ${stat.color}`}>
// // //               <div className="flex justify-between mb-4">
// // //                 <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
// // //                   {stat.label}
// // //                 </span>
// // //                 <div className="text-zinc-300">{stat.icon}</div>
// // //               </div>
// // //               <div className="text-4xl font-black">{stat.value}</div>
// // //             </div>
// // //           ))}
// // //         </div>

// // //         {/* REQUESTS */}
// // //         <div className="bg-white rounded-3xl shadow-xl border border-zinc-100">
// // //           <div className="p-8 space-y-6">
// // //             {requests.map(req => (
// // //               <div key={req.id} className="border border-zinc-100 rounded-2xl overflow-hidden">
// // //                 <div className="p-6 flex flex-col md:flex-row justify-between gap-6">
// // //                   <div>
// // //                     <div className="flex gap-3 mb-2">
// // //                       <h4 className="text-lg font-black italic uppercase">{req.patient}</h4>
// // //                       <span className="bg-red-50 text-red-600 px-3 py-1 rounded text-[9px] font-black uppercase">
// // //                         {req.emergency}
// // //                       </span>
// // //                     </div>
// // //                     <div className="flex gap-6 text-zinc-500 text-[11px] font-bold uppercase">
// // //                       <span className="flex gap-2">
// // //                         <MapPin size={14} className="text-red-600" />
// // //                         {req.hospital} • {req.city}
// // //                       </span>
// // //                       <span className="flex gap-2">
// // //                         <Droplet size={14} className="text-red-600" />
// // //                         Blood Group: {req.group}
// // //                       </span>
// // //                     </div>
// // //                   </div>

// // //                   <div className="flex gap-4">
// // //                     <Heart size={20} className="text-zinc-300" />
// // //                     <ChevronDown size={20} className="text-zinc-300" />
// // //                     <button
// // //                       onClick={() => handleDonateNow(req.id, req.contact)}
// // //                       className="px-10 py-3 bg-red-600 text-white rounded-lg font-black text-[10px]"
// // //                     >
// // //                       Donate Now
// // //                     </button>
// // //                   </div>
// // //                 </div>

// // //                 {showVerifyFlow === req.id && (
// // //                   <div className="bg-zinc-50 p-8 border-t">
// // //                     {!verified ? (
// // //                       <>
// // //                         <div className="flex gap-3 mb-6 bg-yellow-50 p-4 rounded-xl">
// // //                           <AlertCircle size={20} className="text-yellow-600" />
// // //                           <p className="text-xs font-black uppercase">
// // //                             Enter OTP received at hospital
// // //                           </p>
// // //                         </div>

// // //                         <div className="flex gap-3 justify-center mb-6">
// // //                           {otp.map((digit, idx) => (
// // //                             <input
// // //                               key={idx}
// // //                               type="text"
// // //                               maxLength={1}
// // //                               value={digit}
// // //                               onChange={(e) => {
// // //                                 const val = e.target.value.replace(/\D/, '');
// // //                                 const newOtp = [...otp];
// // //                                 newOtp[idx] = val;
// // //                                 setOtp(newOtp);

// // //                                 // auto focus next
// // //                                 if (val && idx < 5) {
// // //                                   document.getElementById(`otp-${idx + 1}`)?.focus();
// // //                                 }
// // //                               }}
// // //                               id={`otp-${idx}`}
// // //                               className="w-12 h-14 text-center text-xl font-black border-2 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
// // //                             />
// // //                           ))}
// // //                         </div>

// // //                         <div className="flex gap-4 justify-center">
// // //                           <button
// // //                             onClick={() => verifyOtp(req.id)}
// // //                             className="bg-black text-white px-8 py-3 rounded-lg font-black text-[10px] uppercase tracking-widest"
// // //                           >
// // //                             VERIFY OTP
// // //                           </button>
// // //                           <button
// // //                             onClick={() => {
// // //                               setOtp(['', '', '', '', '', '']);
// // //                               setShowVerifyFlow(null);
// // //                             }}
// // //                             className="border-2 border-zinc-300 px-8 py-3 rounded-lg font-black text-[10px] uppercase tracking-widest text-zinc-600 hover:bg-zinc-100"
// // //                           >
// // //                             CANCEL
// // //                           </button>
// // //                         </div>
// // //                       </>
// // //                     ) : (
// // //                       <div className="text-center">
// // //                         <div className="bg-green-50 p-6 rounded-xl border border-green-200">
// // //                           <p className="text-green-700 font-black text-lg uppercase tracking-widest">
// // //                             Donation Completed Successfully ✅
// // //                           </p>
// // //                         </div>
// // //                       </div>
// // //                     )}
// // //                   </div>
// // //                 )}
// // //               </div>
// // //             ))}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default DashboardPage;

// import React, { useEffect, useState } from "react";
// import BecomeDonorCard from "../components/BecomeDonorCard";
// import DonorRequestDashboard from "../components/DonorRequestDashboard";
// import { getUserProfile } from "../src/services/userService";

// const DashboardPage: React.FC = () => {
//   const [loading, setLoading] = useState(true);
//   const [isDonor, setIsDonor] = useState(false);

//   useEffect(() => {
//     const fetchUser = async () => {
//       const user = await getUserProfile(); // from Firestore
//       setIsDonor(user?.isDonor === true);
//       setLoading(false);
//     };
//     fetchUser();
//   }, []);

//   if (loading) return <p>Loading...</p>;

//   return (
//     <>
//       {!isDonor ? (
//         <BecomeDonorCard />
//       ) : (
//         <DonorRequestDashboard />
//       )}
//     </>
//   );
// };

// export default DashboardPage;

import React, { useEffect, useState } from "react";
import { getAllRequests, markRequestCompleted } from "../src/services/requestService";

import {
  Heart,
  CheckCircle,
  Droplet,
  AlertCircle,
  Clock,
  MapPin,
  ChevronDown
} from "lucide-react";

type OtpState = {
  [requestId: string]: {
    otp: string[];
    generatedOtp: string;
    createdAt: number;
    verified: boolean;
  };
};

const DashboardPage: React.FC = () => {
  const [showVerifyFlow, setShowVerifyFlow] = useState<string | null>(null);
  const [requests, setRequests] = useState<any[]>([]);
  const [otpState, setOtpState] = useState<OtpState>({});

  const stats = [
    { label: "Active Requests", value: "10", icon: <AlertCircle size={20} />, color: "border-blue-500" },
    { label: "Eligible for me", value: "4", icon: <Clock size={20} />, color: "border-yellow-600" },
    { label: "My Completed Donations", value: "0", icon: <CheckCircle size={20} />, color: "border-green-500" },
    { label: "Units Needed (Eligible)", value: "26", icon: <Droplet size={20} />, color: "border-red-600" }
  ];

  /* 🔹 Fetch Requests */
  useEffect(() => {
    const fetchRequests = async () => {
      const data = await getAllRequests();
      setRequests(data);
    };
    fetchRequests();
  }, []);

  /* 🔐 Generate OTP PER REQUEST */
  const generateOtp = (requestId: string) => {
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();

    setOtpState(prev => ({
      ...prev,
      [requestId]: {
        otp: ['', '', '', '', '', ''],
        generatedOtp: newOtp,
        createdAt: Date.now(),
        verified: false
      }
    }));

    console.log("Hospital OTP (demo):", newOtp);
    alert(`Hospital OTP (demo): ${newOtp}`);
  };

  /* ❤️ Donate */
  const handleDonateNow = (requestId: string, phone: string) => {
    if (!phone || phone.length < 10) {
      alert("Enter valid mobile number");
      return;
    }

    if (!otpState[requestId]) {
      generateOtp(requestId); // ✅ generate ONCE
    }

    setShowVerifyFlow(requestId);
  };

  /* ✅ Verify OTP */
  const verifyOtp = async (requestId: string) => {
    const state = otpState[requestId];
    if (!state) return;

    if (Date.now() - state.createdAt > 2 * 60 * 1000) {
      alert("OTP expired");
      return;
    }

    if (state.otp.join("") === state.generatedOtp) {
      setOtpState(prev => ({
        ...prev,
        [requestId]: { ...prev[requestId], verified: true }
      }));
      await markRequestCompleted(requestId);
    } else {
      alert("Invalid OTP");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* HEADER */}
      <div className="bg-red-700 text-white px-8 py-10">
        <div className="max-w-7xl mx-auto flex justify-between">
          <div className="flex gap-4">
            <div className="bg-white p-2 rounded-lg">
              <Heart className="text-red-700 fill-red-700" />
            </div>
            <div>
              <h1 className="text-2xl font-black italic uppercase">SAVIOUR</h1>
              <p className="text-[10px] uppercase font-bold tracking-widest opacity-70">
                User Command Dashboard
              </p>
            </div>
          </div>
          <span className="bg-white text-red-700 px-4 py-2 rounded-full text-[10px] font-black uppercase">
            Active Session
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((s, i) => (
            <div key={i} className={`bg-white p-8 rounded-xl border-l-4 shadow-sm ${s.color}`}>
              <div className="flex justify-between mb-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                  {s.label}
                </span>
                {s.icon}
              </div>
              <div className="text-4xl font-black">{s.value}</div>
            </div>
          ))}
        </div>

        {/* REQUESTS */}
        <div className="bg-white rounded-3xl shadow-xl border">
          <div className="p-8 space-y-6">
            {requests.map(req => (
              <div key={req.id} className="border border-zinc-100 rounded-xl overflow-hidden">
                <div className="p-6 hover:bg-zinc-50 transition-all">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h4 className="font-black italic uppercase text-sm">
                          {req.patient}
                        </h4>
                        <span className="bg-red-50 text-red-600 px-2 py-0.5 rounded text-[9px] font-black uppercase">
                          {req.emergency}
                        </span>
                      </div>

                      <div className="flex gap-6 text-[10px] font-bold uppercase text-zinc-500">
                        <span className="flex items-center gap-1">
                          <MapPin size={12} className="text-red-600" />
                          {req.hospital} • {req.city}
                        </span>
                        <span className="flex items-center gap-1">
                          <Droplet size={12} className="text-red-600" />
                          Blood Group: {req.group}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDonateNow(req.id, req.contact)}
                      className="bg-red-600 text-white px-8 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest shadow"
                    >
                      Donate Now
                    </button>
                  </div>
                </div>

                {showVerifyFlow === req.id && (
                  <div className="border-t bg-zinc-50 p-8">
                    {/* TOP HEADER */}
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <h4 className="text-lg font-black italic uppercase">
                          {req.patient}
                        </h4>
                        <div className="flex gap-4 text-[11px] font-bold uppercase text-zinc-500 mt-1">
                          <span className="flex items-center gap-1">
                            <MapPin size={14} className="text-red-600" />
                            {req.hospital} • {req.city}
                          </span>
                          <span className="flex items-center gap-1">
                            <Droplet size={14} className="text-red-600" />
                            Blood Group: {req.group}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => setShowVerifyFlow(null)}
                        className="bg-zinc-900 text-white px-6 py-2 rounded-lg text-[10px] font-black uppercase"
                      >
                        Cancel
                      </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                      {/* LEFT OTP */}
                      <div className="space-y-6">
                        <div className="flex gap-3 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                          <AlertCircle size={20} className="text-yellow-600 mt-0.5" />
                          <div className="text-[11px]">
                            <p className="font-black uppercase text-yellow-800 mb-1">
                              Action Required: Verify Donation
                            </p>
                            <p className="font-bold text-yellow-700 leading-relaxed">
                              To complete the donation, please enter the 6-digit OTP provided by the requester at the hospital venue.
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-3 mb-6">
                          {otpState[req.id]?.otp.map((d, i) => (
                            <input
                              key={i}
                              maxLength={1}
                              value={d}
                              onChange={e => {
                                const val = e.target.value.replace(/\D/, '');
                                setOtpState(prev => {
                                  const copy = [...prev[req.id].otp];
                                  copy[i] = val;
                                  return {
                                    ...prev,
                                    [req.id]: { ...prev[req.id], otp: copy }
                                  };
                                });
                              }}
                              className="w-14 h-14 rounded-xl border border-zinc-200 text-center text-xl font-black focus:ring-2 focus:ring-black focus:border-black outline-none bg-white shadow-sm"
                            />
                          ))}
                        </div>

                        <div className="flex gap-4">
                          <button
                            onClick={() => verifyOtp(req.id)}
                            className="bg-black text-white px-10 py-3 rounded-lg font-black text-[10px] uppercase tracking-widest w-52"
                          >
                            Verify OTP
                          </button>

                          <button
                            onClick={() => setShowVerifyFlow(null)}
                            className="border border-zinc-300 px-10 py-3 rounded-lg font-black text-[10px] uppercase tracking-widest text-zinc-500 hover:bg-zinc-100"
                          >
                            Cancel
                          </button>
                        </div>

                        {otpState[req.id]?.verified && (
                          <p className="text-green-600 font-black uppercase">
                            Donation Verified Successfully
                          </p>
                        )}
                      </div>

                      {/* RIGHT DETAILS */}
                      <div className="bg-white border border-zinc-200 rounded-xl p-8 shadow-sm">
                        <div className="grid grid-cols-2 gap-y-6 gap-x-8">
                          <div>
                            <p className="text-[9px] font-black uppercase tracking-widest text-zinc-400">
                              Attender Name
                            </p>
                            <p className="font-bold text-zinc-800">
                              {req.attender || "Vinith"}
                            </p>
                          </div>

                          <div>
                            <p className="text-[9px] font-black uppercase tracking-widest text-zinc-400">
                              Contact
                            </p>
                            <p className="font-bold text-zinc-800">
                              {req.contact}
                            </p>
                          </div>

                          <div>
                            <p className="text-[9px] font-black uppercase tracking-widest text-zinc-400">
                              Units Needed
                            </p>
                            <p className="font-black text-red-600">
                              {req.units}
                            </p>
                          </div>

                          <div>
                            <p className="text-[9px] font-black uppercase tracking-widest text-zinc-400">
                              Units Pending
                            </p>
                            <p className="font-black">
                              {otpState[req.id]?.verified ? 0 : req.units}
                            </p>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;