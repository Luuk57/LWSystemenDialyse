// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, push, onValue, remove } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAMKGa3eAuRdYUZT3HBsfINif22XERpc0E",
  authDomain: "lwsysteen.firebaseapp.com",
  databaseURL: "https://lwsysteen-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "lwsysteen",
  storageBucket: "lwsysteen.firebasestorage.app",
  messagingSenderId: "46144099117",
  appId: "1:46144099117:web:265eb7f9b1d3881530b9a4"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const dialyseRef = ref(db, "dialyse");

// Standaardinstellingen voor dialyse
export const DROOGGEWICHT = 109;
export const EXTRA_BUFFER = 0.3;

export function berekenUfAdvies(voorgewicht, drooggewicht = DROOGGEWICHT) {
  const wg = Number(voorgewicht);
  const dw = Number(drooggewicht);
  if (!wg || !dw) return null;
  const uf = Number((wg - dw + EXTRA_BUFFER).toFixed(2));

  let kleur = "#22c55e"; // groen (< 4.0)
  let status = "Normaal (< 4,0 L)";
  if (uf >= 4.5) {
    kleur = "#ef4444"; // rood (>= 4.5)
    status = "Hoog (>= 4,5 L)";
  } else if (uf >= 4.0) {
    kleur = "#f59e0b"; // oranje (>= 4.0)
    status = "Aandacht (>= 4,0 L)";
  }

  return { uf, kleur, status };
}

export { db, dialyseRef, ref, push, onValue, remove };
