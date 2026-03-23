const form = document.querySelector("form");
const phone = document.querySelector("#phone");
const password = document.querySelector("#password");
const loginBtn = document.querySelector("#login_bnt");

let userData = localStorage.getItem("userData");
let data = JSON.parse(userData);
console.log(data);

function handleLogin() {
	form.addEventListener("submit", (e) => {
		e.preventDefault();
		console.log(phone.value, password.value);
		if (data.password === password.value && phone.value === data.phone) {
			window.location.href = "./login.html";
		} else {
			form.reset();
			alert("Login yoki Parol Xato ❌❌❌❌❌");
		}
	});
}
function init() {
	handleLogin();
}
init();