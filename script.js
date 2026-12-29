const name = document.getElementById('username');
const email = document.getElementById('mail');
const phoneNum = document.getElementById('phone');
const loiTen = document.getElementById('errorName');
const loiMail= document.getElementById('errorMail');
const loiPhone = document.getElementById('errorPhone');
const btn = document.getElementById('check');

const regexName = /^[a-zA-Z ]+$/;
const regexMail =/^.+@gmail\.com$/;
const regexPhoneNum = /^[0-9]{10}$/;

function vadition(event){
    event.preventDefault();
    const Name = name.value.trim();
    const Email = email.value.trim();
    const PhoneNum = phoneNum.value.trim();

    if (!regexName.test(Name)){
        loiTen.innerText = 'Không hợp lệ, vui lòng nhập lại!';
        loiTen.style.color = 'red';
        return;
    }
    if (!regexMail.test(email.value.trim(Email))){
        loiMail.innerText = 'Không hợp lệ, vui lòng nhập lại!';
        loiMail.style.color = 'red';
        return;
    }
    if (!regexPhoneNum.test(phoneNum.value.trim(PhoneNum))){
        loiPhone.innerText = 'Không hợp lệ, vui lòng nhập lại!';
        loiPhone.style.color = 'red';
        return;
    }
    const userInfo = {
        ten: Name,
        email: Email,
        sdt: PhoneNum
    }
    localStorage.setItem('user', JSON.stringify(userInfo));
    const data = localStorage.getItem('user');
    if(data != null){
        const userInfor = JSON.parse(data);
        console.log(userInfor.ten);
        console.log(userInfor.email);
        console.log(userInfor.sdt);
        alert('Lưu thành công người dùng '+ userInfor.ten);
    }
    
}
btn.addEventListener('click', vadition);



const slides = document.querySelectorAll('.slide');
const tien = document.getElementById('Next');
const lui = document.getElementById('Prev');

function showSlide(index, huong){
    for(let i = 0; i < slides.length; i++){
        slides[i].classList.remove('active', 'bentrai', 'benphai');
    }
    const curentslide = slides[index];
    curentslide.classList.add('active');

    if(huong === 'phai'){
        curentslide.classList.add('benphai');
    }
    else if(huong === 'trai') {
        curentslide.classList.add('bentrai');
    }

}

let currentindex = 0;
function nextSlide(){
    currentindex++;
    if(currentindex >= slides.length){
        currentindex = 0;
    }
    showSlide(currentindex, 'phai');
}
function prevSlide(){
    currentindex--;
    if (currentindex < 0) {
        currentindex = slides.length - 1;
    }
    showSlide(currentindex, 'trai');
}
tien.addEventListener('click', nextSlide);
lui.addEventListener('click', prevSlide);

const hamberger = document.getElementById('khung');
const nav2 = document.getElementById('title1');
function thanhNav(){
    if (nav2.style.display === 'flex') {
        nav2.style.display = 'none';
    } 
    else {
        nav2.style.display = 'flex';
    }
}
hamberger.addEventListener('click', thanhNav);