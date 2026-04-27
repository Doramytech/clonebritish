function toggleMenu(){
    const menu = document.getElementById("mobileMenu");
    const icon = document.getElementById("menuIcon");

    menu.classList.toggle("active")
    if(menu.classList.contains("active")){
        icon.classList.remove("ri-menu-fill");
        icon.classList.add("ri-close-line");
    }
    else {
        icon.classList.remove("ri-close-line");
        icon.classList.add("ri-menu-fill");
    }
}