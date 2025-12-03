console.log("Bookmark Manager Loaded");

var siteName = document.getElementById("siteName");
var siteURL = document.getElementById("siteURL");
var bookmarks = [];

if (localStorage.getItem("bookmarks")) {
  bookmarks = JSON.parse(localStorage.getItem("bookmarks"));
  displayBookmarks();
}

function addBookmark() {
  if (!validateForm()) return;

  var bookmark = {
    name: siteName.value,
    url: siteURL.value
  };

  bookmarks.push(bookmark);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();
  clearForm();
}

function displayBookmarks() {
  var list = "";
  for (var i = 0; i < bookmarks.length; i++) {
    list += `
      <tr>
        <td>${i + 1}</td>
        <td>${bookmarks[i].name}</td>
        <td><a href="${bookmarks[i].url}" target="_blank" class="btn btn-success btn-sm">Visit</a></td>
        <td><button onclick="deleteBookmark(${i})" class="btn btn-danger btn-sm">Delete</button></td>
      </tr>
    `;
  }
  document.getElementById("bookmarksList").innerHTML = list;
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();
}

// function validateForm() {
//   var regex = /^https?:\/\/.+/;
//   if (!regex.test(siteURL.value)) {
//     alert("Please enter a valid URL (starting with http:// or https://)");
//     return false;
//   }
//   return true;
// }
function validateInputs() {
  var nameRegex = /^[A-Za-z0-9 ]{3,}$/;
  var urlRegex = /^https?:\/\/.+/;

  // site name
  if (nameRegex.test(siteName.value)) {
    siteName.classList.add("is-valid");
    siteName.classList.remove("is-invalid");
  } else {
    siteName.classList.add("is-invalid");
    siteName.classList.remove("is-valid");
  }

  // site URL
  if (urlRegex.test(siteURL.value)) {
    siteURL.classList.add("is-valid");
    siteURL.classList.remove("is-invalid");
  } else {
    siteURL.classList.add("is-invalid");
    siteURL.classList.remove("is-valid");
  }
}
function validateForm() {
  var nameRegex = /^[A-Za-z0-9 ]{3,}$/;
  var urlRegex = /^https?:\/\/.+/;

  if (!nameRegex.test(siteName.value)) {
    alert("Please enter a valid site name (at least 3 characters)");
    return false;
  }

  if (!urlRegex.test(siteURL.value)) {
    alert("Please enter a valid URL (starting with http:// or https://)");
    return false;
  }

  return true;
}


function clearForm() {
  siteName.value = "";
  siteURL.value = "";
}
