document.addEventListener("DOMContentLoaded", () => {
    const faqData = [
        {
            question: "Do you offer a warranty on laptops and electronics?", answer: "Yes,all laptops, tablets, and cameras come with a standard manufacturer warranty rangingfrom 1 to 3 years, depending on the brand.Accessories and headphones may havelimited warranties."
        },
        {
            question: "Can I return or exchange a product if I'm not satisfied?", answer: "Absolutely! We offer a 7-day return policy for most products. The item must beunused and in its original packaging.Some items like earphones may be non-returnable for hygiene reasons."
        },

        {
            question: "Are all products 100% original and brand new ?", answer: "Yes, weonly sell brand- new and original products from verified brands and suppliers.We donot deal in refurbished or counterfeit electronics."
        },
        {
            question: "Do you provide EMI or installment options for laptops andcameras?", answer: "Yes, we offer easy EMI plans on major credit and debit cardsduring checkout.You can choose the best option that suits your budget."
        },
        {
            question: "Can I get technical support or help after purchase?", answer: "Yes,we have a customer support team to assist with basic setup or troubleshooting.Foradvanced issues, we can connect you with authorized service centers."
        }
    ];
    const faqContainer = document.getElementById("faq-container");
    faqData.forEach((item) => {
        const faqItem = document.createElement("div");
        faqItem.classList.add("faq-item");
        const question = document.createElement("div");
        question.classList.add("faq-question");
        question.textContent = item.question;
        const answer = document.createElement("div");
        answer.classList.add("faq-answer");
        answer.textContent = item.answer;
        question.addEventListener("click", () => {
            answer.style.display = answer.style.display === "block" ? "none" : "block";
        });
        faqItem.appendChild(question);
        faqItem.appendChild(answer);
        faqContainer.appendChild(faqItem);
    });
    document.getElementById("closePopup").addEventListener("click", () => {
        document.getElementById("notification").style.display = "none";
    });
});