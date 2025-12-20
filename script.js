let currentLocation = "";

function getLocation() {
  navigator.geolocation.getCurrentPosition(
    pos => {
      currentLocation =
        pos.coords.latitude.toFixed(4) +
        ", " +
        pos.coords.longitude.toFixed(4);

      document.getElementById("location").innerText =
        "■ Location: " + currentLocation;
    },
    () => {
      alert("Location permission denied");
    }
  );
}

function submitReport() {
  let severity = document.getElementById("severity").value;
  let photoInput = document.getElementById("photo");
  let authorityBox = document.getElementById("authority");

  // Show authority dashboard
  authorityBox.style.display = "block";

  // Show uploaded image
  if (photoInput.files.length > 0) {
    let reader = new FileReader();
    reader.onload = function(e) {
      document.getElementById("authImage").src = e.target.result;
    };
    reader.readAsDataURL(photoInput.files[0]);
  }

  document.getElementById("authLocation").innerText =
    "■ Location: " + (currentLocation || "Not captured");

  document.getElementById("authSeverity").innerText =
    "■ Severity: " + severity;
}

function resolve() {
  document.getElementById("authSeverity").innerText =
    "■ Status: Cleaned Successfully";
}
