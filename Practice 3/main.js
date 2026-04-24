function veiwProductCategory() {
    let catEntry= document.getElementById("veiwEntry").value;
   
    switch (catEntry) {
        case "C":
            document.getElementById("veiwCat").innerHTML="Category: Clothing";
            break;

        case "E":
            document.getElementById("veiwCat").innerHTML="Category: Electronics";
            break;

        case "B":
            document.getElementById("veiwCat").innerHTML="Category: Books";
            break;

        default:
            window.alert("Invalid Section Number");
    }



}