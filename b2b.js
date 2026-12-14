function initB2B() {
  var form = document.getElementById("b2b-form");
  var success = document.getElementById("b2b-success");
  var status = document.getElementById("b2b-status");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearFormErrors(form);
    var house = document.getElementById("house");
    var name = document.getElementById("contact-name");
    var email = document.getElementById("contact-email");
    var message = document.getElementById("message");
    var interest = form.querySelector('input[name="interest"]:checked');
    var firstInterest = form.querySelector('input[name="interest"]');

    setFieldError(house, house.value.trim().length >= 2 ? "" : "Add the brand or house name.");
    setFieldError(name, name.value.trim().length >= 2 ? "" : "Add a contact name.");
    setFieldError(email, isEmail(email.value) ? "" : "Enter a valid email.");
    setFieldError(firstInterest, interest ? "" : "Choose consulting, the retail platform, or both.");
    setFieldError(message, message.value.trim().length >= 10 ? "" : "Write a short note, at least a sentence.");

    if (!focusFirstInvalid(form)) {
      status.textContent = "Check the highlighted fields.";
      return;
    }

    var interestLabel = { consulting: "consulting", retail: "the retail platform", both: "consulting and the retail platform" };
    form.hidden = true;
    success.hidden = false;
    document.getElementById("b2b-success-copy").textContent =
      house.value.trim() + " — " + interestLabel[interest.value] + ". The inquiry is noted on this device. Nothing was sent.";
    success.focus();
  });

  document.getElementById("b2b-reset").addEventListener("click", function () {
    form.reset();
    clearFormErrors(form);
    status.textContent = "";
    success.hidden = true;
    form.hidden = false;
    document.getElementById("house").focus();
  });
}

initB2B();
