import FullList from "../model/FullList";
import ListItem from "../model/ListItem";

export default class ListTemplate {

    static instance: ListTemplate = new ListTemplate()

    private _listItemsElement: HTMLUListElement

    private constructor() {
        this._listItemsElement = document.getElementById("listItems") as HTMLUListElement
    }

    render(fullList: FullList): void {
        this.clear()

        fullList.list.forEach(item => {
            this.renderItem(item)
        })
    }

    clear(): void {
        this._listItemsElement.innerHTML = ''
    }

    private renderItem(item: ListItem): void {
        const listItem = document.createElement("li")
        listItem.className = "item"

        const checkbox = document.createElement("input")
        checkbox.type = "checkbox"
        checkbox.id = item.id
        checkbox.checked = item.checked
        checkbox.addEventListener("change", (): void => {
            item.checked = checkbox.checked
            FullList.instance.save()
        })

        const label = document.createElement("label")
        label.htmlFor = item.id
        label.textContent = item.item

        const deleteButton = document.createElement("button")
        deleteButton.className = "button"
        deleteButton.textContent = "X"
        deleteButton.title = "Delete item"
        deleteButton.setAttribute("aria-label", `Delete ${item.item}`)
        deleteButton.addEventListener("click", (): void => {
            FullList.instance.removeItem(item.id)
            this.render(FullList.instance)
        })

        listItem.append(checkbox, label, deleteButton)
        this._listItemsElement.appendChild(listItem)
    }
}
