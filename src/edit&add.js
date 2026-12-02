export class EditUi {
  constructor() {
    /*ELEMENTS*/

    this.dialog = document.querySelector("#edit-form");
    this.form = document.querySelector("#edit-form form");
    this.submitBtn = document.querySelector("#edit-form #add-button");
    this.editBtn = document.querySelectorAll(".edit");

    /*FORM ELEMENTS*/
    this.inputTitle = document.querySelector("#edit-form #input-title");
    this.inputDate = document.querySelector("#edit-form #input-date");
  }

  binding() {
    this.textRemain();
    this.setupSubmit(); // attach the submit listener once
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

      const [day, month, year] = this.task
        .querySelector(".task-date")
        .textContent.split("-");
      this.inputDate.value = `${year}-${month}-${day}`;

      this.dialog.showModal();
    });
  }

  setupSubmit() {
    const editDialog = document.querySelector("#edit-form");
    const editForm = document.querySelector("#edit-form form");

    editForm.addEventListener("submit", (event) => {
      event.preventDefault();
      this.task.querySelector(".task-description").textContent =
        this.inputTitle.value; // or "balls" to test
      editDialog.close();
    });
  }

  cancelForm() {
    const editDialog = document.querySelector("#edit-form");

    document.querySelector("#edit-cancel").addEventListener("click", () => {
      this.dialog.close();
    });
  }
}

export class LibraryUI {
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

  bindEvents() {
    this.addBtn.addEventListener("click", () => this.dialog.showModal());
    this.cancelBtn.addEventListener("click", () => this.closeDialog());
    this.form.addEventListener("submit", (event) => this.submitItem(event));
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
  }

  createItem(taskItem) {
    /*FORMATTING*/
    const task = document.createElement("div");
    task.classList.add("task");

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
    const date = document.createElement("p");
    date.classList.add("task-date");
    date.textContent = taskItem.date;
    const [y, m, d] = taskItem.date.split("-");
    date.textContent = taskItem.date ? `${d}-${m}-${y}` : "";

    const edit = document.createElement("img");
    edit.src = "svg/pencil.svg";
    edit.alt = "Edit task";
    edit.classList.add("svg");
    edit.classList.add("edit");

    const del = document.createElement("img");
    del.src = "svg/delete.svg";
    del.alt = "Delete task";
    del.classList.add("svg", "delete");

    /*PLACING ITEMS*/
    left.append(checkbox, title);
    right.append(date, edit, del);
    task.append(left, right);
    return task;
  }
}
