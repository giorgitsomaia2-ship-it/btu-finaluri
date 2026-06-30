document.addEventListener("DOMContentLoaded", () => {
    
    // 1. ბურგერ მენიუს ფუნქციონალი
    const burgerBtn = document.getElementById("burgerBtn");
    const navMenu = document.getElementById("navMenu");

    burgerBtn.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });

    // 2. API-დან ინფორმაციის წამოღება (GET Method - async/await)
    const blogContainer = document.getElementById("blogContainer");

    async function fetchBlogs() {
        try {
            // ვიყენებთ ლექტორის მიერ მოცემულ ერთ-ერთ API-ს (JSONPlaceholder) სამი პოსტის წამოსაღებად
            const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");
            
            if (!response.ok) {
                throw new Error("მონაცემების წამოღება ჩავარდა");
            }
            
            const posts = await response.json();
            blogContainer.innerHTML = ""; // ვასუფთავებთ "იტვირთება..." ტექსტს

            posts.forEach(post => {
                const card = document.createElement("div");
                card.classList.add("card");
                card.innerHTML = `
                    <h3>${post.title.substring(0, 20)}...</h3>
                    <p>${post.body.substring(0, 100)}...</p>
                `;
                blogContainer.appendChild(card);
            });
        } catch (error) {
            console.error(error);
            blogContainer.innerHTML = "<p>შეცდომა მონაცემების ჩატვირთვისას.</p>";
        }
    }

    fetchBlogs();

    // 3. LocalStorage ქუქიების შეტყობინებისთვის
    const cookieBanner = document.getElementById("cookieBanner");
    const acceptCookiesBtn = document.getElementById("acceptCookies");

    // ვამოწმებთ, აქვს თუ არა მომხმარებელს უკვე დაჭერილი ღილაკზე ხელი
    if (!localStorage.getItem("cookiesAccepted")) {
        cookieBanner.classList.remove("hidden");
    }

    acceptCookiesBtn.addEventListener("click", () => {
        localStorage.setItem("cookiesAccepted", "true"); // ვინახავთ მონაცემს ბრაუზერში
        cookieBanner.classList.add("hidden"); // ვმალავთ ბანერს
    });

    // 4. Scroll to Top (დამატებითი ფუნქციონალი)
    const scrollToTopBtn = document.getElementById("scrollToTop");

    scrollToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});