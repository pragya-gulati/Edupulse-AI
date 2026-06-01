function showPage(pageId){

    let pages = document.querySelectorAll(".page");

    pages.forEach(page=>{
        page.classList.add("hidden");
    });

    document.getElementById(pageId).classList.remove("hidden");

    let menu = document.querySelectorAll("li");

    menu.forEach(item=>{
        item.classList.remove("active");
    });

    event.target.classList.add("active");
}