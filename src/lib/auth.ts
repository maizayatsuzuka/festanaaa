import { auth, db, googleProvider } from "@/lib/firebase";
import { signInWithPopup } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

export async function signInOrganizer() {
  const res = await signInWithPopup(auth, googleProvider);
  const u = res.user;

  const ref = doc(db, "organizers", u.uid);
  const snap = await getDoc(ref);

  // cria se não existir (ou atualiza campos úteis)
  await setDoc(
    ref,
    {
      role: "organizer",
      name: u.displayName ?? "",
      email: u.email ?? "",
      photoURL: u.photoURL ?? "",
      updatedAt: serverTimestamp(),
      ...(snap.exists() ? {} : { createdAt: serverTimestamp() }),
    },
    { merge: true }
  );

  return u;
}
