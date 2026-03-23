/**    DOM VARIABLES  */
const form = document.querySelector("form");
const namE = document.querySelector("#name");
const phone = document.querySelector("#phone");
const password = document.querySelector("#password");
const confirm = document.querySelector("#confirm");
const registerBtn = document.querySelector("#register_btn");

/**    LOGICAL VARIABLES  */
let userObj = {
  name: "",
  phone: 0,
  password: "",
  confirm: "",
};

let userData = localStorage.getItem("userData");
let data = userData ? JSON.parse(userData) : null;
/**    HANDLER FUNCTION  */
function handleRegisterBtn() {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    userObj = {
      name: namE.value,
      phone: phone.value,
      password: password.value,
      confirm: confirm.value,
    };
    form.reset();
    if (userObj.password !== userObj.confirm) {
      alert("Parollar mos kelmadi!");
      return;
    } else {
      if (data && data.phone === userObj.phone && data.password === userObj.password) {
        alert("Bunday foydalanuvchi mavjud 🥶🥶🥶🥶");
      } else {
        let objJson = JSON.stringify(userObj);
        localStorage.setItem("userData", objJson);
        alert("Ro’yxatdan o’tish muvaffaqiyatli amalga oshirildi!");
        window.location.href = "./login.html";
      }
    }
  });
}
/**    LOGICAL FUNCTION  */
function init() {
  handleRegisterBtn();
}

init();