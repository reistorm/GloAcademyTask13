//localStorage['name'] = 'Alex'
// console.log(localStorage.name);

// localStorage.setItem('name', 'Erik')
// localStorage.removeItem('name')
// console.log(localStorage.getItem('name'));
// localStorage.clear(); // чистит всё

const input = document.getElementById('input')
const btnSave = document.getElementById('btn_save')
const btnRemove = document.getElementById('btn_remove')
const text = document.getElementById('text')

const showText = function () {
    // localStorage хранит пока не удалим
    // в свою очередь sessionStorage хранит только сессию
    text.textContent = localStorage.getItem('text')
}


btnSave.addEventListener('click', function () {
    localStorage.setItem('text', input.value)
    showText();
})

btnRemove.addEventListener('click', () => {
    localStorage.clear()
    sessionStorage.clear();
    showText();
})

showText();

// cookie - 4Kbt не хранить аккаунты и пароли, возможно корзину
// localStorage - 10Mbt
// sessionStorage - 5Mbt