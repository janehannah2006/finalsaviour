import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { getAuth } from "firebase/auth";

export const getUserProfile = async () => {
  const auth = getAuth();
  const user = auth.currentUser;
  
  if (!user) return null;
  
  const userDoc = await getDoc(doc(db, "users", user.uid));
  return userDoc.exists() ? userDoc.data() : null;
};

export const updateUserProfile = async (data: any) => {
  const auth = getAuth();
  const user = auth.currentUser;
  
  if (!user) throw new Error("No authenticated user");
  
  await updateDoc(doc(db, "users", user.uid), data);
};