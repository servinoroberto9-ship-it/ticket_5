document
    .getElementById("shippingForm")
    .addEventListener("submit", function (e) {

        e.preventDefault();

        let weight =
            Number(document.getElementById("weight").value);

        let destination =
            document.getElementById("destination").value;

        let isUrgent =
            document.getElementById("isUrgent").checked;

        let shippingType = "Standard";

        let extraCost = false;

        if (weight > 10) {

            extraCost = true;

        }

        if (destination === "international") {

            shippingType = "International";

        }

        if (isUrgent) {

            shippingType = "Priority";

        }

        document.getElementById("shippingType")
            .textContent =
            "Shipping Type: " + shippingType;

        document.getElementById("extraCost")
            .textContent =
            "Extra Cost: " +
            (extraCost ? "Yes" : "No");

    });