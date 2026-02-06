// Main widget UI and Behavior
import { Product } from "@/server/lib/memory";
import "@/widget/style.css"

const body = document.body;

const initWidget = () => {
    const container = initWidgetContainer();
    const form = initWidgetForm();
    container.appendChild(form);
}

const initWidgetContainer = () => {
    const container: HTMLDivElement = document.createElement("div");
    container.id = "price-notifier-widget-container";
    body.appendChild(container);
    return container;
}


const initWidgetForm = () => {
    const form: HTMLFormElement = document.createElement("form");
    form.id = "price-notifier-form";

    const emailInput: HTMLInputElement = document.createElement("input");
    emailInput.type = "email";
    emailInput.name = "email";
    emailInput.placeholder = "Enter your email";

    const helper = document.createElement("div");
    helper.id = "price-notifier-helper";
    helper.hidden = true;

    const submitButton: HTMLButtonElement = document.createElement("button");
    submitButton.type = "submit";
    submitButton.textContent = "Notify Me";

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = emailInput.value;
        if (!email) {
            helper.textContent = "Please enter a valid email.";
            helper.hidden = false;
            return;
        }
        helper.hidden = true;

        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";

        const response = await sendProductData(email, {
            name: "Sample Product",
            price: "$99.99",
            url: window.location.href
        });
        handleResponse(response, helper);


    })

    form.appendChild(emailInput);
    form.appendChild(helper);
    form.appendChild(submitButton);
    return form;
}

type Error = string

const sendProductData = async (email: string, product: Product): Promise<{ ok: boolean, error?: Error }> => {
    try {
        const req = await fetch("http://localhost:3000/subscribe-price-drop", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email,
                product
            })
        });

        const response = await req.json();
        return response;
    } catch (error) {
        return { ok: false, error: "network_error" };
    }
}

const handleResponse = (response: { ok: boolean, error?: Error }, helper: HTMLDivElement) => {
    helper.hidden = false;
    if (response.ok)
        helper.textContent = "You will be notified when the price drops!";
    else
        helper.textContent = `Error: ${response.error}`;

}


initWidget();