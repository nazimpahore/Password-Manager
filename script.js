const form = document.getElementById("passwordForm");
const websiteInput = document.getElementById("website");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const passwordsList = document.getElementById("passwordsList")
let passwords = [];
form.addEventListener('submit', function(e){
 e.preventDefault();
  const website = websiteInput.value;
  const username = usernameInput.value;
  const password = passwordInput.value;
const newPassword = {
    id: Date.now(),
    website: website,
    username: username,
    password: password
};
passwords.push(newPassword);
form.reset();
showPasswords();
});
function showPasswords(){
passwordsList.innerHTML = '';
if(passwords.length === 0) {
    passwordsList.innerHTML = '<p class = "empty">No passwords saved yet! </p>';
}
passwords.forEach(function(item){
const card = document.createElement("div");
card.className = "password-card";
card.innerHTML = `
<h3>${item.website}</h3>
<p><strong>Username:</strong> ${item.username}</p>
<p><strong>Password:</strong> ${item.password}</p>
<button onclick = "deletePassword(${item.id})">Delete</button>
`;
passwordsList.appendChild(card);
});
}
function deletePassword(id){
passwords = passwords.filter(function(item) {
return item.id !==id;
});
showPasswords();
}
