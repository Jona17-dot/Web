// ----------------------------
// JonaEditz Website Script.js
// MOBILE DEBUG VERSION
// ----------------------------

// Initialize EmailJS
if(typeof emailjs === "undefined") alert("EmailJS library not loaded!");
else emailjs.init('PjiMUo5FuTfMKPU8W'); // Your Public Key

// MENU TOGGLE
function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.style.display = (menu.style.display === "flex") ? "none" : "flex";
}

// PAGE SWITCH
function showPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  document.getElementById("menu").style.display = "none";
}

// ORDER FORM
let step = 0;
const steps = [
  `<h3>What would you like to design?</h3>
   <select id="service">
     <option value="">Select</option>
     <option>Flyer</option>
     <option>Logo</option>
     <option>Poster</option>
     <option>Banner</option>
   </select>
   <button onclick="next()">Next</button>`,

  `<h3>Describe your design</h3>
   <textarea id="desc"></textarea>
   <button onclick="next()">Next</button>`,

  `<h3>Desired colors</h3>
   <input id="color" type="text" placeholder="e.g. Red, Blue">
   <button onclick="next()">Next</button>`,

  `<h3>Target Market (Optional)</h3>
   <input id="market" type="text" placeholder="Optional">
   <button onclick="skip()">Skip</button>
   <button onclick="next()">Next</button>`,

  `<h3>Have you designed with us before?</h3>
   <input id="experience" type="text">
   <button onclick="next()">Next</button>`,

  `<h3>Phone Number</h3>
   <input id="phone" type="number" placeholder="+256...">
   <button onclick="submitForm()">Submit</button>`
];

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("formBox").innerHTML = steps[0];
});

function next() {
  if (!validate()) return;
  step++;
  document.getElementById("formBox").innerHTML = steps[step];
}

function skip() {
  step++;
  document.getElementById("formBox").innerHTML = steps[step];
}

function validate() {
  const inputs = document.querySelectorAll("#formBox input, #formBox textarea, #formBox select");
  for (let input of inputs) {
    if (input.value.trim() === "" && input.tagName !== "SELECT") {
      alert("Please fill this field first: " + input.id);
      return false;
    }
    if (input.tagName === "SELECT" && input.value === "") {
      alert("Please select an option for: " + input.id);
      return false;
    }
  }
  return true;
}

// ----------------------------
// MOBILE DEBUG: SUBMIT FORM
// ----------------------------
function submitForm() {
  alert("Submit clicked"); // confirms button works

  if (!validate()) {
    alert("Validation failed");
    return;
  }
  alert("Validation passed");

  // Collect order data
  const orderData = {
    user_id: "Reseller123",
    service: document.getElementById('service').value,
    description: document.getElementById('desc').value,
    color: document.getElementById('color').value,
    market: document.getElementById('market').value,
    experience: document.getElementById('experience').value,
    phone: document.getElementById('phone').value
  };

  alert("Order Data Collected: " + JSON.stringify(orderData));

  if(typeof emailjs === "undefined") {
    alert("EmailJS not loaded. Check your <script> tag in HTML.");
    return;
  }

  // Send via EmailJS
  emailjs.send('service_a969he7', 'template_vb9l3f8', orderData)
    .then(response => {
      alert("Email sent! Status: " + response.status);
      document.getElementById("formBox").innerHTML =
        "<h2 style='color:#ff004c;'>✅ Order received</h2><p style='color:white;'>We will contact you within 24 hours.</p>";
    })
    .catch(error => {
      alert("FAILED: " + JSON.stringify(error));
    });
}

// ----------------------------
// SCROLL ANIMATIONS (unchanged)
// ----------------------------
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add("show");
      }, index * 150);
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".card, .hero, .grid .card, .contact-item").forEach(el => {
  el.classList.add("fade-up");
  observer.observe(el);
});

document.querySelectorAll("#menu li").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const targetId = link.getAttribute("onclick").match(/'(\w+)'/)[1];
    document.getElementById(targetId).scrollIntoView({ behavior: "smooth" });
  });
});