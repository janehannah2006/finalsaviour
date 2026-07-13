
// // import React, { useState } from 'react';
// // import { Search } from 'lucide-react';

// // interface AdminRequestsProps {
// //   onAction: (type: 'emergency' | 'detail' | 'donor', item: any) => void;
// // }

// // const AdminRequests: React.FC<AdminRequestsProps> = ({ onAction }) => {
// //   const [requestFilter, setRequestFilter] = useState<'Current' | 'Ongoing' | 'Completed' | 'Rejected' | 'All'>('Current');

// //   const mockRequests = [
// //     { 
// //       id: 'REQ-101', patientName: 'J Murali', bloodGroup: 'B-', hospital: 'Erode Medical Centre, Erode', 
// //       status: 'Current', attenderName: 'Kamal', attenderMobile: '9523842352', city: 'Erode',
// //       country: 'India', gender: 'male', patientAge: '40', reason: 'Emergency Surgery', unitsNeeded: '2',
// //       verified: 'received', emergencyLevel: null
// //     },
// //     { 
// //       id: 'REQ-102', patientName: 'bibdi', bloodGroup: '', hospital: 'DFDFD', 
// //       status: 'Current', attenderName: 'DFDFDG', attenderMobile: '9876543210', city: 'Dharmapuri',
// //       country: 'India', gender: 'female', patientAge: '18', reason: 'DHAHAA ADADASD', unitsNeeded: '10',
// //       verified: 'received', emergencyLevel: null
// //     }
// //   ];

// //   const filteredRequests = mockRequests.filter(req => 
// //     requestFilter === 'All' ? true : req.status === requestFilter
// //   );

// //   return (
// //     <div className="space-y-8 animate-in fade-in duration-500">
// //       <div className="flex gap-2">
// //         {['Current', 'Ongoing', 'Completed', 'Rejected', 'All'].map(filter => (
// //           <button 
// //             key={filter} 
// //             onClick={() => setRequestFilter(filter as any)}
// //             className={`px-6 py-2 rounded-lg font-black text-[10px] uppercase tracking-widest transition-all ${
// //               requestFilter === filter ? 'bg-red-800 text-white shadow-lg' : 'bg-zinc-200 text-zinc-500 hover:bg-zinc-300'
// //             }`}
// //           >
// //             {filter}
// //           </button>
// //         ))}
// //       </div>

// //       <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
// //         <table className="w-full text-left">
// //           <thead>
// //             <tr className="bg-zinc-50/50 border-b border-zinc-200">
// //               <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400">Patient Name</th>
// //               <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400">Blood Group</th>
// //               <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400">Hospital</th>
// //               <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-center">Actions</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {filteredRequests.map(req => (
// //               <tr key={req.id} className="border-b border-zinc-100 hover:bg-zinc-50/50 transition-colors">
// //                 <td className="px-8 py-6 font-bold text-sm text-zinc-700">{req.patientName}</td>
// //                 <td className="px-8 py-6 font-black text-sm text-red-600">{req.bloodGroup || '-'}</td>
// //                 <td className="px-8 py-6 text-zinc-500 text-[11px] font-bold uppercase">{req.hospital}</td>
// //                 <td className="px-8 py-6">
// //                   <div className="flex items-center justify-center gap-1">
// //                      <button onClick={() => onAction('emergency', req)} className="bg-[#28A745] text-white px-4 py-1.5 rounded text-[9px] font-black uppercase">Accept</button>
// //                      <button className="bg-[#DC3545] text-white px-4 py-1.5 rounded text-[9px] font-black uppercase">Reject</button>
// //                      <button onClick={() => onAction('detail', req)} className="bg-[#007BFF] text-white px-4 py-1.5 rounded text-[9px] font-black uppercase">More</button>
// //                   </div>
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // };

// // export default AdminRequests;


// import React, { useEffect, useState } from 'react';
// import { Search } from 'lucide-react';

// interface AdminRequestsProps {
//   onAction: (type: 'emergency' | 'detail' | 'donor', item: any) => void;
// }

// type Status = 'CURRENT' | 'ONGOING' | 'COMPLETED' | 'REJECTED';

// interface BloodRequest {
//   id: number;
//   patientName: string;
//   bloodGroup: string;
//   hospital: string;
//   status: Status;
//   emergencyLevel?: string | null;
// }

// const AdminRequests: React.FC<AdminRequestsProps> = ({ onAction }) => {
//   const [requests, setRequests] = useState<BloodRequest[]>([]);
//   const [requestFilter, setRequestFilter] =
//     useState<'CURRENT' | 'ONGOING' | 'COMPLETED' | 'REJECTED' | 'ALL'>('CURRENT');

//   // 🔹 FETCH DATA FROM BACKEND
//   useEffect(() => {
//     fetchRequests();
//   }, []);

//   const fetchRequests = async () => {
//     const res = await fetch('http://localhost:8080/api/admin/requests');
//     const data = await res.json();
//     setRequests(data);
//   };

//   // 🔹 ACCEPT
//   const handleAccept = async (id: number) => {
//     await fetch(`http://localhost:8080/api/admin/requests/${id}/accept`, {
//       method: 'PUT',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ emergencyLevel: 'HIGH' })
//     });
//     fetchRequests();
//   };

//   // 🔹 REJECT
//   const handleReject = async (id: number) => {
//     await fetch(`http://localhost:8080/api/admin/requests/${id}/reject`, {
//       method: 'PUT'
//     });
//     fetchRequests();
//   };

//   const filteredRequests = requests.filter(req =>
//     requestFilter === 'ALL' ? true : req.status === requestFilter
//   );

//   return (
//     <div className="space-y-8 animate-in fade-in duration-500">
//       <div className="flex gap-2">
//         {['CURRENT', 'ONGOING', 'COMPLETED', 'REJECTED', 'ALL'].map(filter => (
//           <button
//             key={filter}
//             onClick={() => setRequestFilter(filter as any)}
//             className={`px-6 py-2 rounded-lg font-black text-[10px] uppercase tracking-widest transition-all ${
//               requestFilter === filter
//                 ? 'bg-red-800 text-white shadow-lg'
//                 : 'bg-zinc-200 text-zinc-500 hover:bg-zinc-300'
//             }`}
//           >
//             {filter}
//           </button>
//         ))}
//       </div>

//       <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
//         <table className="w-full text-left">
//           <thead>
//             <tr className="bg-zinc-50/50 border-b border-zinc-200">
//               <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400">
//                 Patient Name
//               </th>
//               <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400">
//                 Blood Group
//               </th>
//               <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400">
//                 Hospital
//               </th>
//               <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-center">
//                 Actions
//               </th>
//             </tr>
//           </thead>

//           <tbody>
//             {filteredRequests.map(req => (
//               <tr
//                 key={req.id}
//                 className="border-b border-zinc-100 hover:bg-zinc-50/50 transition-colors"
//               >
//                 <td className="px-8 py-6 font-bold text-sm text-zinc-700">
//                   {req.patientName}
//                 </td>
//                 <td className="px-8 py-6 font-black text-sm text-red-600">
//                   {req.bloodGroup || '-'}
//                 </td>
//                 <td className="px-8 py-6 text-zinc-500 text-[11px] font-bold uppercase">
//                   {req.hospital}
//                 </td>
//                 <td className="px-8 py-6">
//                   <div className="flex items-center justify-center gap-1">
//                     <button
//                       onClick={() => handleAccept(req.id)}
//                       className="bg-[#28A745] text-white px-4 py-1.5 rounded text-[9px] font-black uppercase"
//                     >
//                       Accept
//                     </button>
//                     <button
//                       onClick={() => handleReject(req.id)}
//                       className="bg-[#DC3545] text-white px-4 py-1.5 rounded text-[9px] font-black uppercase"
//                     >
//                       Reject
//                     </button>
//                     <button
//                       onClick={() => onAction('detail', req)}
//                       className="bg-[#007BFF] text-white px-4 py-1.5 rounded text-[9px] font-black uppercase"
//                     >
//                       More
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default AdminRequests;
import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db } from '../src/firebase/firebase';


interface AdminRequestsProps {
  onAction: (type: 'emergency' | 'detail' | 'donor', item: any) => void;
}

type UIStatus = 'CURRENT' | 'ONGOING' | 'COMPLETED' | 'REJECTED' | 'ALL';

interface BloodRequest {
  id: string;
  patient: string;
  group: string;
  hospital: string;
  status: 'PENDING' | 'APPROVED' | 'COMPLETED' | 'REJECTED';
}

const AdminRequests: React.FC<AdminRequestsProps> = ({ onAction }) => {
  console.log("🔥 ADMIN REQUESTS FILE LOADED");
  
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [requestFilter, setRequestFilter] = useState<UIStatus>('CURRENT');

  // 🔹 FETCH FROM FIRESTORE
  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    console.log("🔥 FETCHING FROM FIRESTORE");
    const snapshot = await getDocs(collection(db, 'requests'));
    console.log("🔥 SNAPSHOT SIZE:", snapshot.size);
    const data = snapshot.docs.map(docSnap => ({
      id: docSnap.id,
      ...(docSnap.data() as any)
    }));
    console.log("🔥 DATA:", data);
    setRequests(data);
  };

  // 🔹 ACCEPT → APPROVED
  const handleAccept = async (id: string) => {
    await updateDoc(doc(db, 'requests', id), {
      status: 'APPROVED'
    });
    fetchRequests();
  };

  // 🔹 REJECT → REJECTED
  const handleReject = async (id: string) => {
    await updateDoc(doc(db, 'requests', id), {
      status: 'REJECTED'
    });
    fetchRequests();
  };

  // 🔹 FILTER LOGIC (UI STATUS → FIRESTORE STATUS)
  const filteredRequests = requests.filter(req => {
    if (requestFilter === 'ALL') return true;
    if (requestFilter === 'CURRENT') return req.status === 'PENDING';
    if (requestFilter === 'ONGOING') return req.status === 'APPROVED';
    return req.status === requestFilter;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex gap-2">
        {['CURRENT', 'ONGOING', 'COMPLETED', 'REJECTED', 'ALL'].map(filter => (
          <button
            key={filter}
            onClick={() => setRequestFilter(filter as UIStatus)}
            className={`px-6 py-2 rounded-lg font-black text-[10px] uppercase tracking-widest transition-all ${
              requestFilter === filter
                ? 'bg-red-800 text-white shadow-lg'
                : 'bg-zinc-200 text-zinc-500 hover:bg-zinc-300'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-zinc-50/50 border-b border-zinc-200">
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400">
                Patient Name
              </th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400">
                Blood Group
              </th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400">
                Hospital
              </th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-center">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredRequests.map(req => (
              <tr
                key={req.id}
                className="border-b border-zinc-100 hover:bg-zinc-50/50 transition-colors"
              >
                <td className="px-8 py-6 font-bold text-sm text-zinc-700">
                  {req.patient}
                </td>
                <td className="px-8 py-6 font-black text-sm text-red-600">
                  {req.group || '-'}
                </td>
                <td className="px-8 py-6 text-zinc-500 text-[11px] font-bold uppercase">
                  {req.hospital}
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center justify-center gap-1">
                    <button
                      onClick={() => handleAccept(req.id)}
                      className="bg-[#28A745] text-white px-4 py-1.5 rounded text-[9px] font-black uppercase"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => handleReject(req.id)}
                      className="bg-[#DC3545] text-white px-4 py-1.5 rounded text-[9px] font-black uppercase"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => onAction('detail', req)}
                      className="bg-[#007BFF] text-white px-4 py-1.5 rounded text-[9px] font-black uppercase"
                    >
                      More
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminRequests;
