
var saveBtn=document.getElementById("saveBtn");
var contactsContainer =document.getElementById("contactsContainer");
var currentIndex = -1;
var updateMode = false;

contacts=[];

if (localStorage.getItem("contacts") != null) {
    contacts = JSON.parse(localStorage.getItem("contacts"));
    displayContact();
    displayFavorites();
    displayEmergency()
    updateFavoriteCount();
    updateEmergencyCount();
    totalCount()
    document.getElementById("contactCount").textContent = contacts.length;
}

fullName.addEventListener("input", validateName);
phone.addEventListener("input", validatePhone);


saveBtn.addEventListener("click",function(){
  if (!validateName() || !validatePhone()) {
        return;
    }
    var contact={
        fullName:document.getElementById("fullName").value,
        phone:document.getElementById("phone").value,
        email:document.getElementById("email").value,
        address:document.getElementById("address").value,
        group:document.getElementById("group").value,
        notes:document.getElementById("notes").value,
        favorite:document.getElementById("favorite").checked,
        emergency:document.getElementById("emergency").checked,
        photo: photo.files.length > 0 ? URL.createObjectURL(photo.files[0]) : "images/default-user.png"
    }

  if (updateMode) {

    contacts[currentIndex] = contact;

    updateMode = false;
    currentIndex = -1;

    saveBtn.innerHTML = "Save Contact";

}
else{

    contacts.push(contact);

}
   localStorage.setItem("contacts",JSON.stringify(contacts));
   Swal.fire({
    icon: "success",
    title: "Contact Added!",
    text: "The contact has been added successfully.",
    confirmButtonColor: "#6A31FB"
});
   document.getElementById("contactCount").textContent = contacts.length;
   displayContact();
   displayFavorites();
   displayEmergency()
   updateFavoriteCount();
    updateEmergencyCount();
       totalCount()
       clearInputs()
       var modal = bootstrap.Modal.getInstance(document.getElementById("addContactModal"));
        modal.hide();
});

function displayContact() {
   
     if (contacts.length === 0) {
        contactsContainer.innerHTML = `
            <div class="text-center mt-5">
                <div class="stars gray">
                    <i class="fa-solid fa-address-book"></i>
                </div>

                <h4>No contacts found</h4>
                <p>Click "Add Contact" to get started.</p>
            </div>
        `;
        return;
    }

    var cartona = '<div class="row">';

    var cartona = '<div class="row">';
    for (var i = 0; i < contacts.length; i++) {

        cartona += `
       <div class="col-12 col-lg-6 mt-3">
            <div class="card mb-4">
            <div class="p-4">
            <div class="d-flex gap-2">
            <div class="profile-avatar ">
      ${contacts[i].fullName.charAt(0).toUpperCase()}
      </div>
      <h4>${contacts[i].fullName}</h4>
            </div>

            <p><i class="fa-solid fa-phone"></i> ${contacts[i].phone}</p>

            <p><i class="fa-solid fa-envelope"></i> ${contacts[i].email}</p>

            <p><i class="fa-solid fa-location-dot"></i> ${contacts[i].address}</p>

            </div>
                <div class="end-box d-flex justify-content-between">
               <div class="inline-flex gap-2">
    <i class="action-icon phone-icon fa-solid fa-phone ${contacts[i].phone ? 'text-warning' : 'text-secondary'}"
       onclick="togglephone(${i})"></i>

    <i class="action-icon mail-icon fa-solid fa-envelope ${contacts[i].email ? 'text-warning' : 'text-secondary'}"
       onclick="togglemail(${i})"></i>
</div>

<div class="d-flex gap-2 justify-content-end">
    <i class="action-icon star-icon fa-solid fa-star ${contacts[i].favorite ? 'text-warning' : ''}"
       onclick="toggleFavorite(${i})"></i>

    ${
        contacts[i].emergency
        ? `<i class="action-icon heart-icon fa-solid fa-heart-pulse text-danger"
             onclick="toggleEmergency(${i})"></i>`
        : `<i class="action-icon heart-icon fa-regular fa-heart"
             onclick="toggleEmergency(${i})"></i>`
    }

    <i class="action-icon edit-icon fa-solid fa-pen"
       onclick="editContact(${i})"></i>

    <i class="action-icon delete-icon fa-solid fa-trash"
       onclick="toggleDelete(${i})"></i>
</div>
                 </div>
            </div>
        </div>
        `;
    }

    cartona += '</div>';
    contactsContainer.innerHTML = cartona;
    // search();
}
function clearInputs(){
    saveBtn.innerHTML = "Save Contact";
   updateMode = false;
   currentIndex = -1;
 fullName.value="";
 phone.value="";
 email.value="";
 group.value="";
 notes.value="";
 favorite.checked="";
 emergency.checked="";

 }
function toggleDelete(index) {

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to undo this action!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#dc3545",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Delete",
        cancelButtonText: "Cancel"
    }).then((result) => {

        if (result.isConfirmed) {

            contacts.splice(index, 1);

            localStorage.setItem("contacts", JSON.stringify(contacts));

            displayContact();
            displayFavorites();
            displayEmergency();
            updateFavoriteCount();
            updateEmergencyCount();
            totalCount();

            document.getElementById("contactCount").textContent = contacts.length;

            Swal.fire({
                icon: "success",
                title: "Deleted!",
                text: "Contact has been deleted.",
                confirmButtonColor: "#6A31FB"
            });

        }

    });

}
function toggleFavorite(index) {
    contacts[index].favorite =!contacts[index].favorite;
    localStorage.setItem("contacts", JSON.stringify(contacts));
    displayContact();
    displayFavorites();
    updateFavoriteCount();
}
function toggleEmergency(index){
    contacts[index].emergency=!contacts[index].emergency;
     localStorage.setItem("contacts", JSON.stringify(contacts));
    displayContact();
    displayEmergency();
   updateEmergencyCount()
   document.getElementById("contactCount").textContent = contacts.length;
}
function updateFavoriteCount() {
    var count = 0;
    for (var i = 0; i < contacts.length; i++) {
        if (contacts[i].favorite) {
            count++;
        }
    }
    document.getElementById("favCount").innerHTML = count;
}
function updateEmergencyCount() {
    var count = 0;
    for (var i = 0; i < contacts.length; i++) {
        if (contacts[i].emergency) {
            count++;
        }
    }
    document.getElementById("emergencyCount").innerHTML = count;
}
function totalCount(){
    var count=0;
    for(var i=0; i<contacts.length;i++){
         count++;
    }
     document.getElementById("total").innerHTML = count;
}
function displayFavorites() {
    let cartona = "";
    for (let i = 0; i < contacts.length; i++) {
        if (contacts[i].favorite) {
            cartona += `
          <div class="card card2 p-1">
            <div class="d-flex  justify-content-start gap-4 align-items-center">
                     <div class="profile-avatar">
                 ${contacts[i].fullName.charAt(0).toUpperCase()}
               </div>

            <div class="pe-5">
            <h6>${contacts[i].fullName}</h6>
            <p>${contacts[i].phone}</p>
            </div>
               <i class="fa-solid fa-phone action-icon phone-icon ${contacts[i].phone ? 'text-success' : 'text-secondary'}"></i>
            </div>
            </div>
            `;
        }
    }

    if (cartona === "") {
        cartona = "<h4 class='text-center p-5'>No favorites yet</h4>";
    }

    document.getElementById("favoritesContainer").innerHTML = cartona;
}
function displayEmergency() {
    let cartona = "";
    for (let i = 0; i < contacts.length; i++) {
        if (contacts[i].emergency) {
            cartona += `
            <div class="card card2 p-1">
            <div class="d-flex  justify-content-start gap-4 align-items-center">
                     <div class="profile-avatar">
                 ${contacts[i].fullName.charAt(0).toUpperCase()}
               </div>

            <div class="pe-5">
            <h6>${contacts[i].fullName}</h6>
            <p>${contacts[i].phone}</p>
            </div>
               <i class="fa-solid fa-phone action-icon phone-icon ${contacts[i].phone ? 'text-success' : 'text-secondary'}"></i>
            </div>
            </div>
            `;
        }
    }

    if (cartona === "") {
        cartona = "<h4 class='text-center p-5'>No Emergency yet</h4>";
    }

    document.getElementById("EmergencyContainer").innerHTML = cartona;
}

function search() {
    var term = document.getElementById("searchInput").value.toLowerCase();

    var cartona = '<div class="row">';

    for (let i = 0; i < contacts.length; i++) {

        if (contacts[i].fullName.toLowerCase().includes(term)) {
            cartona += `
            <div class="col-md-6 mt-3">
                <div class="card">
                    <div class="p-4">
                        <h4>${contacts[i].fullName}</h4>

                        <p><i class="fa-solid fa-phone"></i> ${contacts[i].phone}</p>

                        <p><i class="fa-solid fa-envelope"></i> ${contacts[i].email}</p>

                        <p><i class="fa-solid fa-location-dot"></i> ${contacts[i].address}</p>
                    </div>

                    <div class="end-box d-flex justify-content-between">
                        <div class="d-flex gap-2">
                            <i class="fa-solid fa-phone ${contacts[i].phone ? 'text-warning' : 'text-secondary'}"
                               onclick="togglephone(${i})" style="cursor:pointer;"></i>

                            <i class="fa-solid fa-envelope ${contacts[i].email ? 'text-warning' : 'text-secondary'}"
                               onclick="togglemail(${i})" style="cursor:pointer;"></i>
                        </div>

                        <div class="d-flex gap-2 justify-content-end">
                            <i class="fa-solid fa-star ${contacts[i].favorite ? 'text-warning' : ''}"
                               onclick="toggleFavorite(${i})" style="cursor:pointer;"></i>

                            ${
                                contacts[i].emergency
                                ? `<i class="fa-solid fa-heart-pulse text-danger"
                                      onclick="toggleEmergency(${i})"
                                      style="cursor:pointer;"></i>`
                                : `<i class="fa-regular fa-heart"
                                      onclick="toggleEmergency(${i})"
                                      style="cursor:pointer;"></i>`
                            }

                            <i class="fa-solid fa-pen"
                               onclick="editContact(${i})""
                               style="cursor:pointer;"></i>

                            <i class="fa-solid fa-trash"
                               onclick="toggleDelete(${i})"
                               style="cursor:pointer;"></i>
                        </div>
                    </div>
                </div>
            </div>
            `;
        }
    }

    cartona += '</div>';

    contactsContainer.innerHTML = cartona;
}

function validateName() {
    var regex = /^[A-Za-z ]{3,}$/;
    if (regex.test(fullName.value)) {
        fullName.classList.remove("is-invalid");
        fullName.classList.add("is-valid");
        return true;
    } else {
        fullName.classList.remove("is-valid");
        fullName.classList.add("is-invalid");
        return false;
    }
}
function validatePhone() {
    var regex = /^01[0125][0-9]{8}$/;

    if (regex.test(phone.value)) {
        phone.classList.remove("is-invalid");
        phone.classList.add("is-valid");
        return true;
    } else {
        phone.classList.remove("is-valid");
        phone.classList.add("is-invalid");
        return false;
    }
}

function editContact(index) {

    currentIndex = index;
    updateMode = true;

    fullName.value = contacts[index].fullName;
    phone.value = contacts[index].phone;
    email.value = contacts[index].email;
    address.value = contacts[index].address;
    group.value = contacts[index].group;
    notes.value = contacts[index].notes;
    favorite.checked = contacts[index].favorite;
    emergency.checked = contacts[index].emergency;

    saveBtn.innerHTML = "Update Contact";
    var modal = new bootstrap.Modal(document.getElementById("addContactModal"));
    modal.show();
if (updateMode) {

    contacts[currentIndex] = contact;

    updateMode = false;
    currentIndex = -1;

    saveBtn.innerHTML = "Save Contact";

    Swal.fire({
        icon: "success",
        title: "Contact Updated!",
        text: "The contact has been updated successfully.",
        confirmButtonColor: "#6A31FB"
    });

} else {

    contacts.push(contact);

    Swal.fire({
        icon: "success",
        title: "Contact Added!",
        text: "The contact has been added successfully.",
        confirmButtonColor: "#6A31FB"
    });

}
}