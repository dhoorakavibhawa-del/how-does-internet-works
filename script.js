
const sendButton = document.getElementById("send-btn");
const statusText = document.getElementById("simulation-status");

const packet1 = document.getElementById("packet");
const packet2 = document.getElementById("packet2");

function wait(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
}

async function sendPacket() {
    sendButton.disabled = true;
    sendButton.textContent = "Sending...";

    packet1.classList.remove("active");
    packet2.classList.remove("active");

    statusText.textContent = "Preparing your data request...";

    await wait(500);

    statusText.textContent = "Step 1: Your device is sending data to the router.";

    packet1.classList.add("active");

    await wait(1400);

    packet1.classList.remove("active");

    statusText.textContent = "Step 2: The router is forwarding your data to the server.";

    packet2.classList.add("active");

    await wait(1400);

    packet2.classList.remove("active");

    statusText.textContent = "Step 3: The server received your request!";

    await wait(1200);

    statusText.textContent = "✓ Success! Your data request reached the server.";

    sendButton.textContent = "Send Again ↻";
    sendButton.disabled = false;
}

sendButton.addEventListener("click", sendPacket);
