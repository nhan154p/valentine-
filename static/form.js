const form = document.getElementById("giftForm");
const messageInput = document.getElementById("message");
const charCount = document.getElementById("charCount");

messageInput.addEventListener("input", function() {
    charCount.textContent = `${this.value.length}/150`;
});

form.addEventListener("submit", async function(e) {
    e.preventDefault();
    
    const fromName = document.getElementById("fromName").value;
    const toName = document.getElementById("toName").value;
    const message = messageInput.value;
    
    try {
        const response = await fetch("/.netlify/functions/api", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                from: fromName,
                to: toName,
                message: message,
                action: "create-gift"
            })
        });
        
        const data = await response.json();
        window.location.href = `/share/${data.gift_id}`;
    } catch (error) {
        alert("Có lỗi xảy ra, vui lòng thử lại!");
    }
});
