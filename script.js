
function validateForm() {

  // CLEAR ERRORS
  document.getElementById("nameError").innerHTML = "";
  document.getElementById("birthError").innerHTML = "";
  document.getElementById("sexError").innerHTML = "";
  document.getElementById("emailError").innerHTML = "";
  document.getElementById("userError").innerHTML = "";
  document.getElementById("passError").innerHTML = "";
  document.getElementById("confirmError").innerHTML = "";
  document.getElementById("animalError").innerHTML = "";
  document.getElementById("helpError").innerHTML = "";
  document.getElementById("joinError").innerHTML = "";
  document.getElementById("successMsg").innerHTML = "";

  let isValid = true;

  // NAME
  let name = document.getElementById("name").value;
  if (name.length < 2) {
    document.getElementById("nameError").innerHTML = "Enter valid name";
    isValid = false;
  }

  // BIRTHDATE
  let birth = document.getElementById("birth").value;
  if (birth === "") {
    document.getElementById("birthError").innerHTML = "Required";
    isValid = false;
  }

  // SEX
  let sex = document.getElementsByName("sex");
  let chosen = false;
  for (let i = 0; i < sex.length; i++) {
    if (sex[i].checked) chosen = true;
  }
  if (!chosen) {
    document.getElementById("sexError").innerHTML = "Select one";
    isValid = false;
  }

  // EMAIL
  let email = document.getElementById("email").value;
  if (!email.includes("@") || !email.includes(".")) {
    document.getElementById("emailError").innerHTML = "Invalid email";
    isValid = false;
  }

  // USERNAME
  let user = document.getElementById("username").value;
  if (user.length < 8) {
    document.getElementById("userError").innerHTML = "Min 8 chars";
    isValid = false;
  }

  // PASSWORD
  let pass = document.getElementById("pass").value;
  if (pass.length < 10) {
    document.getElementById("passError").innerHTML = "Min 10 chars";
    isValid = false;
  }

  // CONFIRM
  let confirm = document.getElementById("confirm").value;
  if (pass !== confirm) {
    document.getElementById("confirmError").innerHTML = "Not match";
    isValid = false;
  }

  // DROPDOWN
  let animal = document.getElementById("animal").value;
  if (animal === "") {
    document.getElementById("animalError").innerHTML = "Choose one";
    isValid = false;
  }

  // CHECKBOX
  let help = document.getElementsByName("help");
  let checked = false;
  for (let i = 0; i < help.length; i++) {
    if (help[i].checked) checked = true;
  }
  if (!checked) {
    document.getElementById("helpError").innerHTML = "Pick one";
    isValid = false;
  }

  // RADIO
  let join = document.getElementsByName("join");
  let picked = false;
  for (let i = 0; i < join.length; i++) {
    if (join[i].checked) picked = true;
  }
  if (!picked) {
    document.getElementById("joinError").innerHTML = "Select one";
    isValid = false;
  }

  // SUCCESS
  if (isValid) {
    document.getElementById("successMsg").innerHTML =
      "🎉 Welcome to Wild&Green! You joined the mission.";
  }

  return false; // VERY IMPORTANT (prevents reload)
}
