var fullName = document.getElementById("fullName")
var phoneNumber = document.getElementById("phoneNumber")
var emailAddress = document.getElementById("emailAddress")
var address = document.getElementById("address")
var group = document.getElementById("group")
var notes = document.getElementById("notes")
var isFavorite = document.getElementById("isFavorite")
var isEmergency = document.getElementById("isEmergency")
var changePhotoBtn = document.getElementById("changePhotoBtn")
var addContactModal = document.getElementById("addContactModal")
var addContactModalLabel = document.getElementById("addContactModalLabel")
var saveContactBtn = document.getElementById("saveContactBtn")
var updateContactBtn = document.getElementById("updateContactBtn")
var totalContacts = document.getElementById("totalContacts")
var favoritesCount = document.getElementById("favoritesCount")
var emergencyCount = document.getElementById("emergencyCount")
var contactsCount = document.getElementById("contactsCount")
var favoritesList = document.getElementById("favoritesList")
var emergencyList = document.getElementById("emergencyList")
var savedContact = []
var updateIndex;


if (localStorage.getItem("contactArray") != null) {
    savedContact = JSON.parse(localStorage.getItem("contactArray"))
    displayContact(savedContact)
}

//*C: create , add
function addContact() {
    if (validateForm()) {
        var contact = {
            name: fullName.value,
            number: phoneNumber.value,
            email: emailAddress.value,
            address: address.value,
            group: group.value,
            notes: notes.value,
            favorite: isFavorite.checked,
            emergency: isEmergency.checked,
        }

        savedContact.push(contact)

        localStorage.setItem("contactArray", JSON.stringify(savedContact))

        clearForm()

        displayContact(savedContact)

        bootstrap.Modal.getOrCreateInstance(addContactModal).hide()

        Swal.fire({
            icon: "success",
            title: "Added!",
            text: "Contact added successfully.",
            timer: 1500,
            showConfirmButton: false
        })
    } else {
        Swal.fire({
            icon: "error",
            title: "Invalid data",
            text: "Please check the highlighted fields and try again."
        })
    }
}

function clearForm() {
    fullName.value = ""
    phoneNumber.value = ""
    emailAddress.value = ""
    address.value = ""
    group.value = ""
    notes.value = ""
    isFavorite.checked = false
    isEmergency.checked = false
}

//*R: retrive , display
function displayContact(array) {

    var cartona = ""

    for (var i = 0; i < array.length; i++) {

        var realIndex = savedContact.indexOf(array[i])

        cartona +=
            `
                <div class="col-md-6">

                <div class="contact-card">
                    <div class="contact-header">
                    <div class="contact-avatar bg-primary ${array[i].favorite ? "favorite" : ""} ${array[i].emergency ? "emergency" : ""}">
                    ${array[i].name[0]}
                    </div>
                        <div class="contact-info">
                        <h4>${array[i].name}</h4>
                        </div>
                    </div>
                    <div class="contact-details">
                        <div class="contact-detail phone">
                        <i class="fas fa-phone"></i>
                        <span>${array[i].number}</span>
                    </div>
                    <div class="contact-detail email">
                        <i class="fas fa-envelope"></i>
                        <span>${array[i].email}</span>
                    </div>
                    <div class="contact-detail address">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${array[i].address}</span>
                    </div>
                    </div>
                    <div class="contact-tags">
                    ${array[i].group ? `<span class="tag family">${array[i].group}</span>` : ""}
                    ${array[i].emergency ? ` <span class="tag emergency"><i class="fas fa-heartbeat"></i> Emergency </span>` : ""}
                    </div>
                    <div class="contact-actions">
                        <a href="tel:${array[i].number}" class="text-decoration-none contact-action call" title="Call">
                            <i class="fas fa-phone"></i>
                        </a>
                        <a href="mailto:${array[i].email}" class="text-decoration-none contact-action email" title="Email">
                            <i class="fas fa-envelope"></i>
                        </a>
                        <button onclick="toggleFavorite(${realIndex})" class="contact-action favorite ${array[i].favorite ? "active" : ""} " title="Favorite">
                        <i class="${array[i].favorite ? "fas" : "far"} fa-star"></i>
                        </button>
                        <button onclick="toggleEmergency(${realIndex})" class="contact-action emergency ${array[i].emergency ? "active" : ""} " title="Emergency">
                        <i class="${array[i].emergency ? "fas" : "far"} fa-heart"></i>
                        </button>
                        <button onclick="getContactToUpdate(${realIndex})" class="contact-action" title="Edit">
                        <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="deleteContact(${realIndex})" class="contact-action delete" title="Delete">
                        <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>

                </div>
            `
    }

    if (array.length == 0) {
        cartona = `<p class="alert alert-danger text-center">No contacts found</p>`
    }
    
    document.getElementById("rowData").innerHTML = cartona

    updateCounters()
    displaySidebar()
}

function updateCounters() {
    var favCounter = 0
    var emgCounter = 0

    for (var i = 0; i < savedContact.length; i++) {
        if (savedContact[i].favorite) {
            favCounter++
        }
        if (savedContact[i].emergency) {
            emgCounter++
        }
    }

    totalContacts.innerHTML = savedContact.length
    contactsCount.innerHTML = savedContact.length
    favoritesCount.innerHTML = favCounter
    emergencyCount.innerHTML = emgCounter
}

function displaySidebar() {
    var favCartona = ""
    var emgCartona = ""

    for (var i = 0; i < savedContact.length; i++) {

        var card = `
        <div class="sidebar-contact-card">
            <div class="sidebar-contact-avatar" style="background: #3b82f6">
                ${savedContact[i].name[0].toUpperCase()}
            </div>
            <div class="sidebar-contact-info">
                <h5>${savedContact[i].name}</h5>
                <p>${savedContact[i].number}</p>
            </div>
            <a href="tel:${savedContact[i].number}" class="sidebar-call-btn favorites-call text-decoration-none">
                <i class="fas fa-phone"></i>
            </a>
        </div>`

        if (savedContact[i].favorite) {
            favCartona += card
        }

        if (savedContact[i].emergency) {
            emgCartona += card
        }
    }

    favoritesList.innerHTML = favCartona
    emergencyList.innerHTML = emgCartona
}

function toggleFavorite(index) {
    savedContact[index].favorite = !savedContact[index].favorite;

    localStorage.setItem("contactArray", JSON.stringify(savedContact));

    displayContact(savedContact);
}

function toggleEmergency(index) {
    savedContact[index].emergency = !savedContact[index].emergency;

    localStorage.setItem("contactArray", JSON.stringify(savedContact));

    displayContact(savedContact);
}

//*D: delete
function deleteContact(index) {
    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to undo this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#F10031",
        confirmButtonText: "Yes, delete it!"
    }).then(function (result) {
        if (result.isConfirmed) {
            savedContact.splice(index, 1)
            localStorage.setItem("contactArray", JSON.stringify(savedContact))
            displayContact(savedContact)

            Swal.fire({
                title: "Deleted!",
                icon: "success",
                timer: 1500,
                showConfirmButton: false
            })
        }
    })
}

//*U: update
function getContactToUpdate(index) {
    updateIndex = index

    bootstrap.Modal.getOrCreateInstance(addContactModal).show()

    updateContactBtn.classList.remove("d-none")
    saveContactBtn.classList.add("d-none")

    addContactModalLabel.innerHTML = "Edit Contact"

    fullName.value = savedContact[index].name
    phoneNumber.value = savedContact[index].number
    emailAddress.value = savedContact[index].email
    address.value = savedContact[index].address
    group.value = savedContact[index].group
    notes.value = savedContact[index].notes
    isFavorite.checked = savedContact[index].favorite
    isEmergency.checked = savedContact[index].emergency

}

function updateContact() {
    if (validateForm()) {
        savedContact[updateIndex].name = fullName.value
        savedContact[updateIndex].number = phoneNumber.value
        savedContact[updateIndex].email = emailAddress.value
        savedContact[updateIndex].address = address.value
        savedContact[updateIndex].group = group.value
        savedContact[updateIndex].notes = notes.value
        savedContact[updateIndex].favorite = isFavorite.checked
        savedContact[updateIndex].emergency = isEmergency.checked

        localStorage.setItem("contactArray", JSON.stringify(savedContact))

        displayContact(savedContact)

        bootstrap.Modal.getOrCreateInstance(addContactModal).hide()

        Swal.fire({
            icon: "success",
            title: "Updated!",
            text: "Contact updated successfully.",
            timer: 1500,
            showConfirmButton: false
        })
    }
}

//*S: search
function searchContact() {
    var searchInputValue = document.getElementById("searchInput").value
    var searchArray = []

    for (var i = 0; i < savedContact.length; i++) {
        if (
            savedContact[i].name.trim().toLowerCase().includes(searchInputValue.trim().toLowerCase()) ||
            savedContact[i].number.includes(searchInputValue) ||
            savedContact[i].email.trim().toLowerCase().includes(searchInputValue.trim().toLowerCase())
        ) {
            searchArray.push(savedContact[i])
        }
    }
    displayContact(searchArray)
}

//*validation
function validateInput(input, msg) {
    var msg = document.getElementById(msg)
    var regexes = {
        fullName: /^[A-Za-z\u0600-\u06FF ]{2,50}$/,
        phoneNumber: /^(?:\+20|0020|0)?1[0125]\d{8}$/,
        emailAddress: /^$|^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
    }

    if (regexes[input.id].test(input.value.trim())) {
        msg.classList.add("d-none")
        return true
    } else {
        msg.classList.remove("d-none")
        return false
    }
}

function validateForm() {
    if (validateInput(fullName, 'nameMsg') &&
        validateInput(phoneNumber, 'numMsg') &&
        validateInput(emailAddress, 'emailMsg')) {
        return true
    }
}

addContactModal.addEventListener("hidden.bs.modal", function () {
    clearForm()

    document.getElementById("nameMsg").classList.add("d-none")
    document.getElementById("numMsg").classList.add("d-none")
    document.getElementById("emailMsg").classList.add("d-none")

    updateContactBtn.classList.add("d-none")
    saveContactBtn.classList.remove("d-none")
    addContactModalLabel.innerHTML = "Add New Contact"
})