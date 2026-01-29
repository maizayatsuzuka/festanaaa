import { storage } from "@/lib/firebase";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

export async function uploadEventCover(opts: {
  uid: string;
  eventId: string;
  file: File;
  onProgress?: (pct: number) => void;
}) {
  const { uid, eventId, file, onProgress } = opts;

  const safeName = file.name.replace(/[^\w.\-]+/g, "_");
  const path = `event-covers/${uid}/${eventId}/${Date.now()}_${safeName}`;

  const storageRef = ref(storage, path);
  const task = uploadBytesResumable(storageRef, file, {
    contentType: file.type || "image/jpeg",
  });

  const downloadUrl = await new Promise<string>((resolve, reject) => {
    task.on(
      "state_changed",
      (snap) => {
        const pct = Math.round((snap.bytesTransferred / snap.totalBytes) * 100);
        onProgress?.(pct);
      },
      reject,
      async () => resolve(await getDownloadURL(task.snapshot.ref))
    );
  });

  return { downloadUrl, path };
}
