
document.addEventListener("DOMContentLoaded", function () {

    const checkboxes = document.querySelectorAll(
        "#adventureChecklist input[type='checkbox']"
    );

    const progressFill = document.getElementById("progressFill");
    const progressText = document.getElementById("progressText");
    const resetButton = document.getElementById("resetChecklist");
    const message = document.getElementById("checklistMessage");

    const storageKey = "treksphereAdventureChecklist";

    // Load previously saved checklist progress
    const savedItems = JSON.parse(
        localStorage.getItem(storageKey) || "{}"
    );

    checkboxes.forEach(function (checkbox) {
        checkbox.checked = savedItems[checkbox.id] === true;
    });

    function updateProgress() {
        const total = checkboxes.length;
        const completed = document.querySelectorAll(
            "#adventureChecklist input[type='checkbox']:checked"
        ).length;

        const percentage = total === 0
            ? 0
            : Math.round((completed / total) * 100);

        progressFill.style.width = percentage + "%";
        progressText.textContent =
            completed + " / " + total + " completed (" + percentage + "%)";

        checkboxes.forEach(function (checkbox) {
            checkbox.closest(".checklist-item")
                .classList.toggle("completed", checkbox.checked);
        });

        if (total > 0 && completed === total) {
            message.textContent =
                "Amazing! Your adventure checklist is complete!";
        } else {
            message.textContent = "";
        }

        const currentItems = {};

        checkboxes.forEach(function (checkbox) {
            currentItems[checkbox.id] = checkbox.checked;
        });

        localStorage.setItem(storageKey, JSON.stringify(currentItems));
    }

    checkboxes.forEach(function (checkbox) {
        checkbox.addEventListener("change", updateProgress);
    });

    resetButton.addEventListener("click", function () {
        checkboxes.forEach(function (checkbox) {
            checkbox.checked = false;
        });

        updateProgress();
        message.textContent = "Your checklist has been reset.";
    });

    updateProgress();

});
