// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, push, onValue, remove, update } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCgLAs-YUpWF1YnBkCaWQ6CNjIoo38KvQI",
  authDomain: "lwsystemen.firebaseapp.com",
  databaseURL: "https://lwsystemen-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "lwsystemen",
  storageBucket: "lwsystemen.firebasestorage.app",
  messagingSenderId: "147714882526",
  appId: "1:147714882526:web:bff743d26ad18357c97b4f"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export const planningRef = ref(db, "dialysePlanning");
export const sessiesRef = ref(db, "dialyseSessies");

export const DROOGGEWICHT = 109;
export const EXTRA_BUFFER = 0.3;

export function berekenUfAdvies(voorgewicht, drooggewicht = DROOGGEWICHT) {
  const wg = Number(String(voorgewicht).replace(",", "."));
  const dw = Number(String(drooggewicht).replace(",", "."));
  if (!wg || !dw) return null;
  const uf = Number((wg - dw + EXTRA_BUFFER).toFixed(2));

  let kleur = "#107c10"; // Metro Groen (< 4.0)
  let status = "Normaal (< 4,0 L)";
  if (uf >= 4.5) {
    kleur = "#d13438"; // Metro Rood (>= 4.5)
    status = "Hoog (>= 4,5 L)";
  } else if (uf >= 4.0) {
    kleur = "#ff8c00"; // Metro Oranje (>= 4.0)
    status = "Aandacht (>= 4,0 L)";
  }

  return { uf, kleur, status };
}

export { db, ref, push, onValue, remove, update };
