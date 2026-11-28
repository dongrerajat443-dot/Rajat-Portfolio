    // Q1: Decrease is clamped to zero, so the negative style is unreachable.
      // Q1: Decrease is clamped to zero, so the negative style is unreachable.
    let counter = 0;
    const counterValue = document.querySelector("#counterValue");

    function renderCounter() {
      counterValue.textContent = counter;
      counterValue.className =
        `counter ${counter > 0 ? "positive" : counter < 0 ? "negative" : "zero"}`;
      document.querySelector("#metricCounter").textContent = counter;
    }

    document.querySelector("#increaseButton").addEventListener("click", () => {
      counter++;
      renderCounter();
    });

    document.querySelector("#decreaseButton").addEventListener("click", () => {
      counter = Math.max(0, counter - 1);
      renderCounter();
    });

    document.querySelector("#resetButton").addEventListener("click", () => {
      counter = 0;
      renderCounter();
    });

      // Q2: Move the box with arrow keys, clamped to the play area's dimensions.
    const gameArea = document.querySelector("#gameArea");
    const gameBox = document.querySelector("#gameBox");
    let boxX = 0;
    let boxY = 0;

    document.addEventListener("keydown", (event) => {
      const step = 12;
      const maxX = Math.max(0, gameArea.clientWidth - gameBox.offsetWidth);
      const maxY = Math.max(0, gameArea.clientHeight - gameBox.offsetHeight);

      if (event.key === "ArrowUp") {
        event.preventDefault();
        boxY = Math.max(0, boxY - step);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        boxY = Math.min(maxY, boxY + step);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        boxX = Math.max(0, boxX - step);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        boxX = Math.min(maxX, boxX + step);
      }

      gameBox.style.left = `${boxX}px`;
      gameBox.style.top = `${boxY}px`;
      document.querySelector("#gamePosition").textContent = `Position: ${boxX}, ${boxY}`;
    });

    window.addEventListener("resize", () => {
      boxX = Math.min(boxX, Math.max(0, gameArea.clientWidth - gameBox.offsetWidth));
      boxY = Math.min(boxY, Math.max(0, gameArea.clientHeight - gameBox.offsetHeight));
      gameBox.style.left = `${boxX}px`;
      gameBox.style.top = `${boxY}px`;
      document.querySelector("#gamePosition").textContent = `Position: ${boxX}, ${boxY}`;
    });

    // Q3: Delay the single-click result so a double click can cancel it.
      let singleClickTimer;
      const clickResult = document.querySelector("#clickResult");
      const clickButton = document.querySelector("#clickDetectButton");

      clickButton.addEventListener("click", () => {
      clearTimeout(singleClickTimer);
      singleClickTimer = setTimeout(() => {
        clickResult.textContent = "Single Click";
      }, 280);
    });

    clickButton.addEventListener("dblclick", () => {
      clearTimeout(singleClickTimer);
      clickResult.textContent = "Double Click";
    });

      // Q4: All four character types plus 8 characters is Strong.
    const strengthPassword = document.querySelector("#strengthPassword");
    const strengthResult = document.querySelector("#strengthResult");

    strengthPassword.addEventListener("input", () => {
      const value = strengthPassword.value;
      const rules = {
        upper: /[A-Z]/.test(value),
        lower: /[a-z]/.test(value),
        number: /[0-9]/.test(value),
        special: /[^A-Za-z0-9]/.test(value),
        length: value.length >= 8
      };

      document.querySelectorAll("#strengthChecks li").forEach((item) => {
        item.classList.toggle("met", rules[item.dataset.rule]);
      });

      const variety = ["upper", "lower", "number", "special"]
        .filter((rule) => rules[rule]).length;

      const level = value.length === 0 || variety <= 1
        ? "Weak"
        : variety === 4 && rules.length
          ? "Strong"
          : "Medium";

      strengthResult.textContent = level;
      strengthResult.className = `strength ${level.toLowerCase()}`;
    });


    // Q5: Validate all fields on submit and show field-level errors.
document.querySelector("#registrationForm").addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.querySelector("#regName").value.trim();
      const email = document.querySelector("#regEmail").value.trim();
      const password = document.querySelector("#regPassword").value;
      const confirm = document.querySelector("#regConfirm").value;

      const errors = {
        name: name ? "" : "Please enter your name.",
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
          ? ""
          : "Enter a valid email address.",
        password: password.length >= 8
          ? ""
          : "Password must be at least 8 characters.",
        confirm: confirm && confirm === password
          ? ""
          : "Passwords must match."
      };

      document.querySelector("#nameError").textContent = errors.name;
      document.querySelector("#emailError").textContent = errors.email;
      document.querySelector("#passwordError").textContent = errors.password;
      document.querySelector("#confirmError").textContent = errors.confirm;

      const valid = Object.values(errors).every((message) => message === "");
      document.querySelector("#formResult").textContent = valid
        ? "Registration form validated successfully."
        : "";
    });

 // Q6: Log capture and bubbling order to the console and page.
 const eventOrder =document.querySelector("#eventOrder");
 const nestedNodes =[
  ["Grandparent", document.querySelector("#grandparent")],
  ["Parent", document.querySelector("#parent")],
  ["Child", document.querySelector("#child")],
 ];
 
 let eventLines=[];

 function recordPhase(name, phase){
  const line =`${phase}:${name}`;
  console.log(line);
  eventLines.push(line);
  eventOrder.innerHTML = "";

  eventLines.slice(-12).forEach((entry) => {
    const li = document.createElement("li");
    li.textContent = entry;
    eventOrder.append(li);
  });
 }

 nestedNodes.forEach(([name, node]) => {
  node.addEventListener("click", () => recordPhase(name, "Capturing"), true);

  node.addEventListener("click",() => recordPhase(name,"Bubbling"));
 });

    // Q7: One delegated click listener on the UL handles complete/delete actions.
    const todoForm = document.querySelector("#todoForm");
    const todoInput = document.querySelector("#todoInput");
    const taskList = document.querySelector("#taskList");
    let taskNumber = 0;

    todoForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const taskText = todoInput.value.trim();
      if (!taskText) return;

      const li = document.createElement("li");
      const text = document.createElement("span");
      text.className = "task-text";
      text.textContent = taskText;

      const complete = document.createElement("button");
      complete.type = "button";
      complete.className = "secondary";
      complete.dataset.action = "complete";
      complete.textContent = "Complete";

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "danger";
      remove.dataset.action = "delete";
      remove.textContent = "Delete";

      li.dataset.taskId = String(++taskNumber);
      li.append(text, complete, remove);
      taskList.append(li);
      todoInput.value = "";
      todoInput.focus();
      updateTaskMetrics();
    });

    taskList.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button || !taskList.contains(button)) return;

      const task = button.closest("li");

      if (button.dataset.action === "delete") {
        task.remove();
      }

      if (button.dataset.action === "complete") {
        const completed = task.classList.toggle("completed");
        button.textContent = completed ? "Undo" : "Complete";
        button.setAttribute("aria-pressed", String(completed));
      }

      updateTaskMetrics();
    });

    function updateTaskMetrics() {
      document.querySelector("#metricTasks").textContent =
        taskList.querySelectorAll("li").length;
      document.querySelector("#metricCompleted").textContent =
        taskList.querySelectorAll("li.completed").length;
    }

    // Q8: Prevent browser defaults for Ctrl+S and Ctrl+D.
    const shortcutInput = document.querySelector("#shortcutInput");
    const shortcutStatus = document.querySelector("#shortcutStatus");

    function toggleDarkMode() {
      document.body.classList.toggle("dark-mode");
      shortcutStatus.textContent =
        `Dark mode ${document.body.classList.contains("dark-mode") ? "on" : "off"}.`;
    }

    document.querySelector("#darkModeButton")
      .addEventListener("click", toggleDarkMode);

    document.addEventListener("keydown", (event) => {
      if (event.ctrlKey && event.key.toLowerCase() === "s") {
        event.preventDefault();
        shortcutStatus.textContent = "Saved Successfully";
      } else if (event.ctrlKey && event.key.toLowerCase() === "d") {
        event.preventDefault();
        toggleDarkMode();
      } else if (event.key === "Escape" && document.activeElement === shortcutInput) {
        shortcutInput.value = "";
        shortcutStatus.textContent = "Input cleared.";
      }
    });

    // Q9: Preview images with Previous/Next navigation and Escape to close.
    const galleryImages = [...document.querySelectorAll("#gallery img")];
    const galleryDialog = document.querySelector("#galleryDialog");
    const previewImage = document.querySelector("#previewImage");
    const previewCaption = document.querySelector("#previewCaption");
    let currentImage = 0;

    function showImage(index) {
      currentImage = (index + galleryImages.length) % galleryImages.length;
      const source = galleryImages[currentImage];
      previewImage.src = source.src.replace(/w=500/, "w=1400");
      previewImage.alt = source.alt;
      previewCaption.textContent =
        `${source.alt} (${currentImage + 1} of ${galleryImages.length})`;
    }

    document.querySelector("#gallery").addEventListener("click", (event) => {
      const item = event.target.closest(".gallery-item");
      if (!item) return;
      showImage(Number(item.dataset.index));
      galleryDialog.showModal();
    });

    document.querySelector("#previousImage")
      .addEventListener("click", () => showImage(currentImage - 1));

    document.querySelector("#nextImage")
      .addEventListener("click", () => showImage(currentImage + 1));

    document.querySelector("#closeGallery")
      .addEventListener("click", () => galleryDialog.close());

    galleryDialog.addEventListener("click", (event) => {
      if (event.target === galleryDialog) galleryDialog.close();
    });

    document.addEventListener("keydown", (event) => {
      if (galleryDialog.open && event.key === "Escape") galleryDialog.close();
      if (galleryDialog.open && event.key === "ArrowLeft") showImage(currentImage - 1);
      if (galleryDialog.open && event.key === "ArrowRight") showImage(currentImage + 1);
    });

    // Q10: Drag boxes between zones and update the counts.
    const dragBoard = document.querySelector("#dragBoard");
    let draggedBoxId = null;

    dragBoard.addEventListener("dragstart", (event) => {
      const box = event.target.closest(".drag-box");
      if (!box) return;

      draggedBoxId = box.id;
      box.classList.add("dragging");
      event.dataTransfer.setData("text/plain", box.id);
      event.dataTransfer.effectAllowed = "move";
    });

    dragBoard.addEventListener("dragend", (event) => {
      const box = event.target.closest(".drag-box");
      if (box) box.classList.remove("dragging");
      draggedBoxId = null;
      updateCounts();
    });

    document.querySelectorAll(".drop-zone").forEach((zone) => {
      zone.addEventListener("dragover", (event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        zone.classList.add("over");
      });

      zone.addEventListener("dragleave", (event) => {
        if (!zone.contains(event.relatedTarget)) zone.classList.remove("over");
      });

      zone.addEventListener("drop", (event) => {
        event.preventDefault();
        zone.classList.remove("over");

        const id = event.dataTransfer.getData("text/plain") || draggedBoxId;
        const box = id && document.getElementById(id);
        const destination = zone.querySelector(".drag-boxes");

        if (box && destination) destination.append(box);
        updateCounts();
      });
    });

    function updateCounts() {
      let zoneBCount = 0;

      ["A", "B"].forEach((zoneName) => {
        const zone = document.querySelector(`[data-zone="${zoneName}"]`);
        const count = zone.querySelectorAll(".drag-box").length;

        document.querySelector(`#count${zoneName}`).textContent =
          `${count} ${count === 1 ? "box" : "boxes"}`;

        if (zoneName === "B") zoneBCount = count;
      });

      document.querySelector("#metricMoved").textContent = `${zoneBCount} / 5`;
    }

    updateCounts();

  