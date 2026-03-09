document.getElementById("contactForm").addEventListener("submit",function(e){

e.preventDefault();

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const subject = document.getElementById("subject").value;
const detail = document.getElementById("detail").value;

if(name==="" || email==="" || subject==="" || detail===""){
alert("กรุณากรอกข้อมูลให้ครบ");
return;
}

const contactModal = bootstrap.Modal.getInstance(document.getElementById("contactModal"));
contactModal.hide();

const successModal = new bootstrap.Modal(document.getElementById("successModal"));
successModal.show();

document.getElementById("contactForm").reset();

});