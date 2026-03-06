const url = "https://api.green-api.com";

function getSetting() {
const idInstance = document.getElementById("idInstance").value
const apiToken = document.getElementById("apiToken").value

fetch(`${url}/waInstance${idInstance}/getSettings/${apiToken}`)
    .then(res => res.json())
    .then(data => {
        document.getElementById("response").value =
            JSON.stringify(data, null, 2)
    })
}


function getStateInstance() {

const idInstance = document.getElementById("idInstance").value
const apiToken = document.getElementById("apiToken").value

fetch(`${url}/waInstance${idInstance}/getStateInstance/${apiToken}`)
    .then(res => res.json())
    .then(data => {
        document.getElementById("response").value =
            JSON.stringify(data, null, 2)
    })
}



function sendMessage() {
const idInstance = document.getElementById("idInstance").value
const apiToken = document.getElementById("apiToken").value
const phone = document.getElementById("phone").value
const message = document.getElementById("message").value

fetch(`${url}/waInstance${idInstance}/sendMessage/${apiToken}`, {
    method: "POST",
    body: JSON.stringify({
        chatId: phone + "@c.us",
        message: message
    })
})
    .then(res => res.json())
    .then(data => {
        document.getElementById("response").value =
            JSON.stringify(data, null, 2)
    })
}



function sendFileByUrl() {
const idInstance = document.getElementById("idInstance").value
const apiToken = document.getElementById("apiToken").value
const phone = document.getElementById("phone").value
const fileUrl = document.getElementById("fileUrl").value

fetch(`${url}/waInstance${idInstance}/sendFileByUrl/${apiToken}`, {
    method: "POST",
    body: JSON.stringify({
        chatId: phone + "@c.us",
        urlFile: fileUrl,
        fileName: "file"
    })
})
    .then(res => res.json())
    .then(data => {
        document.getElementById("response").value =
            JSON.stringify(data, null, 2)
    })
}