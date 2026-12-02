class EditUi {
  constructor() {
    /*ELEMENTS*/

    this.dialog = document.querySelector("#edit-form");
    this.form = document.querySelector("#edit-form form");
    this.submitBtn = document.querySelector("#edit-form #add-button");
    this.editBtn = document.querySelectorAll(".edit");

    /*FORM ELEMENTS*/
    this.inputTitle = document.querySelector("#edit-form #input-title");
    this.inputDate = document.querySelector("#edit-form #input-date");
    this.inputCategory = document.querySelector("#edit-form #input-category");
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

      this.inputCategory.value =
        this.task.querySelector(".task-category").textContent;

      this.dialog.showModal();
    });
  }

  setupSubmit() {
    this.form.addEventListener("submit", (event) => {
      event.preventDefault();

      // title
      this.task.querySelector(".task-name, .task-description").textContent =
        this.inputTitle.value;

      // date: input gives "2026-12-01", the row displays "01-12-2026"
      const dateEl = this.task.querySelector(".task-date");
      dateEl.dataset.iso = this.inputDate.value; // keep the real YYYY-MM-DD

      if (this.inputDate.value) {
        const [year, month, day] = this.inputDate.value.split("-");
        dateEl.textContent = `${day}-${month}-${year}`;
      } else {
        dateEl.textContent = "";
      }

      this.task.querySelector(".task-category").textContent =
        this.inputCategory.value;

      this.dialog.close();
    });
  }

  cancelForm() {
    const editDialog = document.querySelector("#edit-form");

    document.querySelector("#edit-cancel").addEventListener("click", () => {
      this.dialog.close();
    });
  }
}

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
    this.inputTitle = document.querySelector("#add-form #input-title");
    this.inputDescription = document.querySelector(
      "#add-form #input-description",
    );
    this.inputCategory = document.querySelector("#add-form #input-category");
    this.inputDate = document.querySelector("#add-form #input-date");
    this.inputCategory = document.querySelector("#add-form #input-category");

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
    const category = document.createElement("p");
    category.classList.add("task-category");
    category.textContent = taskItem.category;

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
    right.append(category, date, edit, del);
    task.append(left, right);
    return task;
  }
}

const ui = new LibraryUI();
ui.bindEvents();
const editUi = new EditUi();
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
      // 1. reset every category
      this.categories.forEach((c) => {
        c.style.backgroundColor = "white";
      });
      // 2. color the clicked one
      cat.style.backgroundColor = "grey";

      //change the title
      const newTitle = cat.querySelector("p");
      const mainTitle = document.querySelector("#body-title");
      mainTitle.textContent = newTitle.textContent;
    });
  }

  selectAll() {}
}

const categorySwitch = new CategorySwitch();
categorySwitch.binding();

/*filter out categories
      const allTasks = document.querySelectorAll(".task");
      allTasks.forEach((a) => {
        if (
          a.querySelector(".task-category").textContent !== newTitle.textContent
        ) {
          a.remove();
        }
      });
*/
