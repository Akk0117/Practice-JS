const Users = [
    { id:"1", name: "Akbar",     age: 28, city: "Bishkek", isAdmin: true },
    {  id:"2", name: "Maria",     age: 24, city: "Bishkek", isAdmin: false },
    {  id:"3", name: "Sultan",    age: 31, city: "Bishkek", isAdmin: true },
    {  id:"4", name: "Aizhan",    age: 16, city: "Bishkek", isAdmin: false },
    {  id:"5", name: "Erlan",     age: 35, city: "Bishkek", isAdmin: false },
    {  id:"6", name: "Dinara",    age: 27, city: "Bishkek", isAdmin: false },
    {  id:"7", name: "Maxim",     age: 29, city: "Bishkek", isAdmin: false },
    {  id:"8", name: "Sezim",     age: 15, city: "Bishkek", isAdmin: false },
    {  id:"9", name: "Nursultan", age: 33, city: "Bishkek", isAdmin: false },
    {  id:"10", name: "Anna",      age: 17, city: "Bishkek", isAdmin: false }
];

function renderUsers(users) {
    const tbody = document.getElementById("TBODY");

    tbody.innerHTML = "";

    users.forEach(user => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.age}</td>
            <td>${user.city}</td>
            <td>${user.isAdmin}</td>
        `;

        tbody.appendChild(tr);
    });
}
const showUsersBtn = document.getElementById("PrintUs");

showUsersBtn.addEventListener("click", function () {
    renderUsers();
});

let Modal = document.getElementById("modal")
let Savebtn = document.getElementById("ShowModal")
let closeModal = document.getElementById("closeModal")
let showmodal = document.getElementById('showmodal')

showmodal.addEventListener('click', function(){
    Modal.classList.add('showmodal');
});

closeModal.addEventListener('click', function(){
    Modal.classList.remove("showmodal")
})

const name = document.getElementById("name")
const age = document.getElementById("age")
const city = document.getElementById("city")

const isAdmin = document.getElementById("isAdmin");


let savebtn = document.getElementById("savebtn")

savebtn.addEventListener('click', function(){

    const newUser = {
    id: Users.length + 1,
    name: name.value,
    age: age.value,
    city: city.value,
    isAdmin: isAdmin.checked
};

    Users.push(newUser)

    renderUsers()
});

let deleteUsr = document.getElementById('deletemodal')
let modal2 = document.getElementById('modal2')

deleteUsr.addEventListener('click', function(){
    modal2.classList.toggle('showmodal');
});

let delBtn = document.getElementById('delBtn')
let inpId = document.getElementById("inpId")

delBtn.addEventListener("click", function(){
    const id = Number(inpId.value);
    Users.splice(id, 1);
    renderUsers()
});

let findbtn = document.getElementById('findbtn')
let inpId2 = document.getElementById("inpId2")

findbtn.addEventListener("click", function () {

    const id = Number(inpId2.value);

    const user = Users.find((user, index) => index + 1 === id);

    if (user) {
        renderUsers([user]);
    } else {
        alert("Пользователь не найден");
    }

});

let ageBtn = document.getElementById("ageBtn");

ageBtn.addEventListener("click", function () {
    const adults = Users.filter(user => user.age >= 18);

    renderUsers(adults);
});