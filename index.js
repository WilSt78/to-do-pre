
let items = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

const itemsNamesElements = listElement.getElementsByClassName(
	"to-do__item-text"
);
<<<<<<< HEAD

const loadTasks = () => {
	const tasks = localStorage.getItem('tasks');
=======
>>>>>>> fbdf52e5c38ea4d05192b6d8009fb19e0d3dc905

const loadTasks = () => {
	const tasks = localStorage.getItem("tasks");

	if (tasks === null) {
		return items;
	}

	try {
		const parsedTasks = JSON.parse(tasks);

		if (
			!Array.isArray(parsedTasks) ||
			!parsedTasks.every(
				(item) => typeof item === "string" && item.trim() !== ""
			)
		) {
			return items;
		}

		return parsedTasks;
	} catch (error) {
		return items;
	}
};

const getTasksFromDOM = () => {
	const tasks = [];

	for (const itemElement of itemsNamesElements) {
		tasks.push(itemElement.textContent);
	}

	return tasks;
};

const saveTasks = (tasks) => {
	localStorage.setItem("tasks", JSON.stringify(tasks));
};

const createItem = (item) => {
	const template = document.getElementById("to-do__item-template");
	const clone = template.content.querySelector(".to-do__item").cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
	const editButton = clone.querySelector(".to-do__item-button_type_edit");

	textElement.textContent = item;

	let previousText = item;

	deleteButton.addEventListener("click", () => {
		clone.remove();
		items = getTasksFromDOM();
		saveTasks(items);
	});

	duplicateButton.addEventListener("click", () => {
		const itemName = textElement.textContent;
		const newItem = createItem(itemName);

		listElement.prepend(newItem);
		items = getTasksFromDOM();
		saveTasks(items);
	});

	editButton.addEventListener("click", () => {
		previousText = textElement.textContent;
		textElement.setAttribute("contenteditable", "true");
		textElement.focus();
	});

	textElement.addEventListener("blur", () => {
		textElement.setAttribute("contenteditable", "false");

		const newText = textElement.textContent.trim();

		if (!newText) {
			textElement.textContent = previousText;
		} else {
			textElement.textContent = newText;
		}

		items = getTasksFromDOM();
		saveTasks(items);
	});

	return clone;
};

<<<<<<< HEAD
const getTasksFromDOM = () => {
	const tasks = [];

	for (const itemElement of itemsNamesElements) {
		tasks.push(itemElement.textContent);
	}

	return tasks;
};

const saveTasks = (tasks) => {
	localStorage.setItem('tasks', JSON.stringify(tasks));
};

=======
>>>>>>> fbdf52e5c38ea4d05192b6d8009fb19e0d3dc905
items = loadTasks();

items.forEach((item) => {
	const listItem = createItem(item);
	listElement.append(listItem);
});

formElement.addEventListener("submit", (e) => {
	e.preventDefault();

	const item = inputElement.value.trim();

	if (!item) {
		return;
	}

	const listItem = createItem(item);
	listElement.prepend(listItem);
	items = getTasksFromDOM();
	saveTasks(items);
<<<<<<< HEAD
=======

>>>>>>> fbdf52e5c38ea4d05192b6d8009fb19e0d3dc905
	inputElement.value = "";
});
