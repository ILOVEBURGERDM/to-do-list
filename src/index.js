class Item {
  // CHANGED: gets an id so edits can find the right item
  constructor(
    title,
    date,
    description = "",
    category = "",
    id = crypto.randomUUID(),
  ) {
    this.id = id;
    this.title = title;
    this.date = date;
    this.description = description;
    this.category = category;
  }
}

class LibraryUI {
  constructor() {
    /*INPUTS*/
    this.inputTitle = document.querySelector("#add-form #input-title");
    this.inputDescription = document.querySelector(
      "#add-form #input-description",
    );
    this.inputCategory = document.querySelector("#add-form #input-category");
    this.inputDate = document.querySelector("#add-form #input-date");

    /*ELEMENTS*/
    this.container = document.querySelector(".tasks");
    this.addBtn = document.querySelector(".addbtn");
    this.dialog = document.querySelector("#add-form");
    this.form = document.querySelector("#add-form form");
    this.cancelBtn = document.querySelector("#add-form #cancel");

    /*DATA*/
    this.items = [];
  }

  // NEW: write the array to the browser
  save() {
    localStorage.setItem("tasks", JSON.stringify(this.items));
  }

  // NEW: read the array back and rebuild the rows
  load() {
    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem("tasks")) || [];
    } catch (e) {
      saved = []; // broken data: start fresh instead of crashing
    }

    saved.forEach((data) => {
      const item = new Item(
        data.title,
        data.date,
        data.description,
        data.category,
        data.id,
      );
      this.items.push(item);
      this.addBtn.before(this.createItem(item)); // render only, no save
    });
  }

  bindEvents() {
    this.addBtn.addEventListener("click", () => this.dialog.showModal());
    this.cancelBtn.addEventListener("click", () => this.closeDialog());
    this.form.addEventListener("submit", (event) => this.submitItem(event));

    this.container.addEventListener("click", (event) => {
      if (!event.target.closest(".delete")) return;

      const task = event.target.closest(".task");
      if (!confirm("Delete this task?")) return;
      this.deleteItem(task.dataset.id);
    });
  }

  deleteItem(id) {
    this.items = this.items.filter((i) => i.id !== id); // remove from the array
    this.container.querySelector(`[data-id="${id}"]`).remove(); // remove from the page
    this.save(); // update localStorage
  }

  closeDialog() {
    this.form.reset();
    this.dialog.close();
  }

  submitItem(event) {
    event.preventDefault();
    if (!this.form.reportValidity()) return;

    const item = new Item(
      this.inputTitle.value,
      this.inputDate.value,
      this.inputDescription.value,
      this.inputCategory.value,
    );

    this.addItem(item);
    this.closeDialog();
  }

  addItem(taskItem) {
    this.items.push(taskItem);
    // insert before the "Add New Task" button so it stays at the bottom
    this.addBtn.before(this.createItem(taskItem));
    this.save(); // NEW
  }

  createItem(taskItem) {
    /*FORMATTING*/
    const task = document.createElement("div");
    task.classList.add("task");
    task.dataset.id = taskItem.id; // NEW: links the row to its item

    const left = document.createElement("div");
    left.classList.add("task-left");

    const right = document.createElement("div");
    right.classList.add("task-right");

    /*TASK LEFT*/
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("tick");

    const title = document.createElement("p");
    title.classList.add("task-description");
    title.textContent = taskItem.title;

    /*TASK RIGHT*/
    const category = document.createElement("p");
    category.classList.add("task-category");
    category.textContent = taskItem.category;

    const date = document.createElement("p");
    date.classList.add("task-date");
    date.dataset.iso = taskItem.date; // NEW: keeps the real YYYY-MM-DD
    if (taskItem.date) {
      const [y, m, d] = taskItem.date.split("-");
      date.textContent = `${d}-${m}-${y}`;
    } else {
      date.textContent = "";
    }

    const edit = document.createElement("img");
    edit.src = "svg/pencil.svg";
    edit.alt = "Edit task";
    edit.classList.add("svg", "edit");

    const del = document.createElement("img");
    del.src = "svg/delete.svg";
    del.alt = "Delete task";
    del.classList.add("svg", "delete");

    /*PLACING ITEMS*/
    left.append(checkbox, title);
    right.append(category, date, edit, del);
    task.append(left, right);
    return task;
  }
}

class EditUi {
  // CHANGED: receives ui so it can update the array and save
  constructor(ui) {
    this.ui = ui;
    this.task = null;

    /*ELEMENTS*/
    this.dialog = document.querySelector("#edit-form");
    this.form = document.querySelector("#edit-form form");

    /*FORM ELEMENTS*/
    this.inputTitle = document.querySelector("#edit-form #input-title");
    this.inputDate = document.querySelector("#edit-form #input-date");
    this.inputCategory = document.querySelector("#edit-form #input-category");
  }

  binding() {
    this.textRemain();
    this.setupSubmit();
    this.cancelForm();
  }

  textRemain() {
    document.querySelector(".tasks").addEventListener("click", (event) => {
      const btn = event.target.closest(".edit");
      if (!btn) return;

      this.task = btn.closest(".task");
      this.inputTitle.value = this.task.querySelector(
        ".task-name, .task-description",
      ).textContent;

      // CHANGED: read the stored YYYY-MM-DD instead of parsing display text
      this.inputDate.value =
        this.task.querySelector(".task-date").dataset.iso || "";

      this.inputCategory.value =
        this.task.querySelector(".task-category").textContent;

      this.dialog.showModal();
    });
  }

  setupSubmit() {
    this.form.addEventListener("submit", (event) => {
      event.preventDefault();

      // update what's on screen
      this.task.querySelector(".task-name, .task-description").textContent =
        this.inputTitle.value;

      const dateEl = this.task.querySelector(".task-date");
      dateEl.dataset.iso = this.inputDate.value;
      if (this.inputDate.value) {
        const [year, month, day] = this.inputDate.value.split("-");
        dateEl.textContent = `${day}-${month}-${year}`;
      } else {
        dateEl.textContent = "";
      }

      this.task.querySelector(".task-category").textContent =
        this.inputCategory.value;

      // NEW: update the stored item and save
      const item = this.ui.items.find((i) => i.id === this.task.dataset.id);
      if (item) {
        item.title = this.inputTitle.value;
        item.date = this.inputDate.value;
        item.category = this.inputCategory.value;
        this.ui.save();
      }

      this.dialog.close();
    });
  }

  cancelForm() {
    document.querySelector("#edit-cancel").addEventListener("click", () => {
      this.dialog.close();
    });
  }
}

const ui = new LibraryUI();
ui.load(); // NEW: rebuild saved tasks first
ui.bindEvents();
const editUi = new EditUi(ui); // CHANGED: pass ui in
editUi.binding();

/*CATEGORY CHANGE*/
const defaultCat = document.querySelector("#all");
function grey() {
  defaultCat.style.backgroundColor = "grey";
}
grey();

class CategorySwitch {
  constructor() {
    this.all = document.querySelector("#all");
    this.work = document.querySelector("#work");
    this.personal = document.querySelector("#personal");
    this.school = document.querySelector("#school");
    this.longterm = document.querySelector("#long-term");
    this.categories = [
      this.all,
      this.work,
      this.personal,
      this.school,
      this.longterm,
    ];
  }

  binding() {
    this.categories.forEach((cat) => this.selectColour(cat));
  }

  selectColour(cat) {
    cat.addEventListener("click", () => {
      this.categories.forEach((c) => {
        c.style.backgroundColor = "white";
      });
      cat.style.backgroundColor = "grey";

      const newTitle = cat.querySelector("p");
      document.querySelector("#body-title").textContent = newTitle.textContent;

      this.filterTasks(cat, newTitle.textContent);
    });
  }

  filterTasks(cat, categoryName) {
    const allTasks = document.querySelectorAll(".task");

    allTasks.forEach((task) => {
      if (cat === this.all) {
        task.hidden = false;
        return;
      }

      const el = task.querySelector(".task-category");
      const taskCat = el ? el.textContent.trim().toLowerCase() : "";
      task.hidden = taskCat !== categoryName.trim().toLowerCase();
    });
  }
}

const categorySwitch = new CategorySwitch();
categorySwitch.binding();
