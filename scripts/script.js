const googleAppsSvg = document.getElementById("googleAppsSvg")
const googleApps = document.getElementById("googleApps")
const uploadContainer = document.getElementById("uploadContainer")
const uploadIcon = document.getElementById("uploadIcon")

googleAppsSvg.addEventListener("click", () => {
    if (googleApps.style.display === "none") {
        googleApps.style.display = "block";
    } else {
        googleApps.style.display = "none";
    }
})

uploadIcon.addEventListener("click",()=>{
    uploadContainer.classList.toggle("uploadDisplay")
})