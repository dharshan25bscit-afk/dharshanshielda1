const forgotForm = document.getElementById("forgot-form");
const identifierInput = document.getElementById("reset-identifier");
const resetFields = document.getElementById("reset-fields");
const newPasswordInput = document.getElementById("new-password");
const confirmNewInput = document.getElementById("confirm-new-password");
const errorEl = document.getElementById("forgot-error");
const successEl = document.getElementById("forgot-success");
const submitBtn = document.getElementById("forgot-submit");

let step = 1;

function showError(msg, focusEl) {
  errorEl.textContent = msg;
  errorEl.classList.remove("hidden");
  if (focusEl) focusEl.focus();
}

forgotForm.addEventListener("submit", (e) => {
  e.preventDefault();
  errorEl.classList.add("hidden");
  errorEl.textContent = "";

  const identifier = identifierInput.value.trim();

  if (step === 1) {
    if (!identifier) {
      return showError("Please enter your username or email.", identifierInput);
    }

    step = 2;
    identifierInput.readOnly = true;
    resetFields.classList.remove("hidden");
    submitBtn.textContent = "Update Password";
    newPasswordInput.focus();
    return;
  }

  const newPw = newPasswordInput.value;
  const confirmPw = confirmNewInput.value;

  if (newPw.length < 6) {
    return showError("New password must be at least 6 characters.", newPasswordInput);
  }
  if (newPw !== confirmPw) {
    return showError("Passwords do not match.", confirmNewInput);
  }

  successEl.textContent = "Password updated! Redirecting to Sign In...";
  successEl.classList.remove("hidden");
  submitBtn.disabled = true;

  setTimeout(() => {
    window.location.href = "login.html";
  }, 1200);
});
