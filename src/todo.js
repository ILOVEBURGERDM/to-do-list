/*ADDING NEW TASK*/
class Item {
  constructor(title, date, description = "", category = "") {
    this.title = title;
    this.date = date;
    this.description = description;
    this.category = category;
  }
}

class LibraryUI {
  constructor() {
    /*INPUTS*/
    this.inputTitle = document.querySelector("#input-title");
    this.inputDescription = document.querySelector("#input-description");
    this.inputCategory = document.querySelector("#input-category");
    this.inputDate = document.querySelector("#input-date");

    /*ELEMENTS*/
    this.container = document.querySelector(".tasks");
    this.addBtn = document.querySelector(".addbtn");
    this.dialog = document.querySelector("#form-dialog");
    this.form = document.querySelector("#form-dialog form");
    this.cancelBtn = document.querySelector("#cancel");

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
    title.classList.add("task-name");
    title.textContent = taskItem.title;

    /*TASK RIGHT*/
    const date = document.createElement("p");
    date.classList.add("task-date");
    date.textContent = taskItem.date;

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
    right.append(date, edit, del);
    task.append(left, right);
    return task;
  }
}

/*START THE APP*/
const ui = new LibraryUI();
export { Item, LibraryUI };
