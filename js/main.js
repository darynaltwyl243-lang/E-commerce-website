const filterButtons = document.querySelectorAll("[data-filter]");
const products = document.querySelectorAll(".collection-list > div");

filterButtons.forEach(button => {
    button.addEventListener("click" , function() {
        const filter = this.getAttribute("data-filter");

        products.forEach(product => {
            if(filter === "all" || product.classList.contains(filter)){
                product.style.display="";
            } else {
                product.style.display="none";

            }
        });

        filterButtons.forEach(btn => {
            btn.classList.remove("active-btn");
        });
        
        this.classList.add("active-btn");
    });
});

