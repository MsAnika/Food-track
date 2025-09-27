
// Firebase setup (replace with your Firebase config!)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT.firebaseio.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "SENDER_ID",
  appId: "APP_ID"
};

const app = firebase.initializeApp(firebaseConfig);
const db = firebase.database(app);

// Add or update item
function addOrUpdateItem() {
  const name = document.getElementById('itemName').value.trim();
  const ordered = document.getElementById('orderedQty').value;
  const left = document.getElementById('leftQty').value;
  const date = document.getElementById('orderDate').value;

  if (!name) return alert("Enter item name!");

  const item = {
    name,
    ordered,
    left,
    date,
    timestamp: new Date().toLocaleString()
  };

  db.ref("items/" + name).set(item);

  document.getElementById('lastUpdated').innerText =
    "Last updated: " + item.timestamp;

  document.getElementById('itemName').value = "";
  document.getElementById('orderedQty').value = "";
  document.getElementById('leftQty').value = "";
  document.getElementById('orderDate').value = "";
}

// Delete item
function deleteItem(name) {
  if (confirm(`Delete ${name}?`)) {
    db.ref("items/" + name).remove();
  }
}

// Listen for changes in database (real-time sync)
db.ref("items").on("value", snapshot => {
  const itemsList = document.getElementById('itemsList');
  itemsList.innerHTML = "";
  snapshot.forEach(child => {
    const item = child.val();
    const li = document.createElement("li");
    li.innerHTML = `
      <span>
        <strong>${item.name}</strong> 
        | Ordered: ${item.ordered} 
        | Left: ${item.left} 
        | Date: ${item.date}
      </span>
      <button onclick="deleteItem('${item.name}')">Delete</button>
    `;
    itemsList.appendChild(li);
  });
});

// Live Clock
function updateClock() {
  document.getElementById("clock").innerText =
    new Date().toLocaleString();
}
setInterval(updateClock, 1000);
updateClock();
