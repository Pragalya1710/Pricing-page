const monthlyBtn = document.getElementById("monthly");
const yearlyBtn = document.getElementById("yearly");

const amounts = document.querySelectorAll(".amount");
const periods = document.querySelectorAll(".period");

const message = document.getElementById("message");

let billingCycle = "monthly";

function updatePrices(cycle) {
    billingCycle = cycle;

    amounts.forEach((amount) => {
        amount.textContent = amount.dataset[cycle];
    });

    periods.forEach((period) => {
        period.textContent =
            cycle === "monthly" ? "/month" : "/year";
    });

    monthlyBtn.classList.toggle(
        "active", cycle === "monthly"
    );

    yearlyBtn.classList.toggle(
        "active", cycle === "yearly"
    );

    monthlyBtn.setAttribute(
        "aria-pressed", cycle === "monthly"
    );

    yearlyBtn.setAttribute(
        "aria-pressed", cycle === "yearly"
    );

    message.textContent = "";
}

monthlyBtn.addEventListener("click", () => {
    updatePrices("monthly");
});

yearlyBtn.addEventListener("click", () => {
    updatePrices("yearly");
});

// Handle plan selection
document.querySelectorAll(".select-btn")
    .forEach((button) => {

        button.addEventListener("click", () => {
            const plan = button.closest(".card")
                .querySelector("h2").textContent;

            message.textContent =
                `${plan} plan selected (${billingCycle}).`;
        });

    });