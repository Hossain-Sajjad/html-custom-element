const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' }
]

class User extends HTMLElement {
  constructor() {
    super()
    // this.attachShadow({ mode: 'open' })
  }

  connectedCallback() {
    const userId = this.getAttribute('data-id')
    const user = users.find(u => u.id == userId)

    if (user) {
      this.innerHTML = `<p>User Name: ${user.name}</p>`
    } else {
      this.innerHTML = `<p>User not found</p>`
    }
  }
}

customElements.define('user-element', User)
