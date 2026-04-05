const sendBtn = document.getElementById("sendBtn");
const typeSelection = document.getElementById("typeSelection");
const inputText = document.getElementById("inputText");
const inputAmount = document.getElementById("inputAmount");
const output = document.querySelector(".output");
const copyToClip = document.getElementById("copy-toClip");
const selectAll = document.getElementById("selectAll");

sendBtn.addEventListener("click", () => {
    const typeSelectionValue = typeSelection.value.trim();
    const inputTextValue = inputText.value.trim();
    const inputAmountValue = Number(inputAmount.value.trim());

    if (!typeSelectionValue) return;
    if (!inputTextValue) return;
    if (Number.isNaN(inputAmountValue)) return;
    if (inputAmountValue <= 0) return;

    output.textContent = "";

    if (typeSelectionValue === "lineBreak") {
        output.textContent = repeatLineBreakText(
            inputTextValue,
            inputAmountValue
        );
    } else if (typeSelectionValue === "Space") {
        output.textContent = repeatLineSpaceText(
            inputTextValue,
            inputAmountValue
        );
    } else {
        alert("Uknown type selection");
    }
});

function repeatLineBreakText(text, n) {
    return (text + "\n").repeat(n);
}

function repeatLineSpaceText(text, n) {
    return (text + " ").repeat(n);
}

copyToClip.addEventListener("click", () => {
    const text = window.getSelection().toString();

    if (!text) {
        alert("No text selected!");
        return;
    }

    navigator.clipboard.writeText(text).then(() => {
        copyToClip.textContent = "Copied ✔";
        setTimeout(() => {
            copyToClip.textContent = "Copy";
        }, 2000);
    });
});

selectAll.addEventListener("click", () => {
    if (!output) return;
    if (output.textContent === "") return;

    output.select();
});
